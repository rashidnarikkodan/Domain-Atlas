const DNS_ENDPOINT = 'https://dns.google/resolve';
const RDAP_BOOTSTRAP_URL = 'https://data.iana.org/rdap/dns.json';
const IPWHO_ENDPOINT = 'https://api.ipwho.org/ip';

const DNS_TYPES = ['A', 'AAAA', 'CNAME', 'MX', 'NS', 'TXT'];
const DNS_STATUS = {
  0: 'No error',
  1: 'Format error',
  2: 'Server failure',
  3: 'Domain does not exist',
  4: 'Not implemented',
  5: 'Query refused',
};

function withTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  return fetch(url, { ...options, signal: controller.signal }).finally(() => {
    clearTimeout(timer);
  });
}

async function fetchJson(url, options) {
  const response = await withTimeout(url, options);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

function normalizeDomain(input) {
  const value = input.trim().toLowerCase();

  if (!value) {
    throw new Error('Enter a domain name.');
  }

  const candidate = value.includes('://') ? value : `https://${value}`;
  let hostname;

  try {
    hostname = new URL(candidate).hostname;
  } catch {
    throw new Error('Enter a valid domain name such as example.com.');
  }

  const clean = hostname.replace(/\.$/, '').toLowerCase();

  if (!clean.includes('.') || clean.length > 253) {
    throw new Error('Enter a valid domain name such as example.com.');
  }

  if (!/^[a-z0-9.-]+$/i.test(clean)) {
    throw new Error('This app currently supports ASCII domain names only.');
  }

  if (clean.split('.').some((label) => !label || label.length > 63 || label.startsWith('-') || label.endsWith('-'))) {
    throw new Error('Enter a valid domain name such as example.com.');
  }

  return clean;
}

function createDnsQueryUrl(name, type) {
  const params = new URLSearchParams({
    name,
    type,
    do: 'true',
    cd: 'false',
    edns_client_subnet: '0.0.0.0/0',
  });

  return `${DNS_ENDPOINT}?${params.toString()}`;
}

function parseDnsAnswers(type, answers = []) {
  return answers
    .filter((answer) => answer.type === type)
    .map((answer) => ({
      value: answer.data,
      ttl: answer.TTL,
    }));
}

async function fetchDnsBundle(domain) {
  const responses = await Promise.all(
    DNS_TYPES.map(async (type) => {
      const result = await fetchJson(createDnsQueryUrl(domain, type));
      return [type, result];
    })
  );

  const recordsByType = Object.fromEntries(responses);
  const primaryResponse = recordsByType.A || recordsByType.AAAA || recordsByType.NS;
  const statusCode = primaryResponse?.Status ?? 2;

  if (statusCode === 3) {
    throw new Error('The domain does not exist in DNS.');
  }

  if (statusCode !== 0 && !recordsByType.NS?.Answer?.length) {
    throw new Error(DNS_STATUS[statusCode] || 'DNS lookup failed.');
  }

  const mainTxtRecords = parseDnsAnswers(16, recordsByType.TXT?.Answer);
  const dmarcResponse = await fetchJson(createDnsQueryUrl(`_dmarc.${domain}`, 'TXT')).catch(() => null);
  const dmarcRecords = parseDnsAnswers(16, dmarcResponse?.Answer);

  const a = parseDnsAnswers(1, recordsByType.A?.Answer);
  const aaaa = parseDnsAnswers(28, recordsByType.AAAA?.Answer);
  const cname = parseDnsAnswers(5, recordsByType.CNAME?.Answer);
  const mx = parseDnsAnswers(15, recordsByType.MX?.Answer);
  const ns = parseDnsAnswers(2, recordsByType.NS?.Answer);
  const txt = mainTxtRecords;

  return {
    statusCode,
    statusLabel: DNS_STATUS[statusCode] || 'Unknown',
    dnssecValidated: Boolean(
      Object.values(recordsByType).some((result) => result?.AD) || dmarcResponse?.AD
    ),
    records: { a, aaaa, cname, mx, ns, txt, dmarc: dmarcRecords },
    mailSecurity: {
      spf: mainTxtRecords.find((record) => record.value.toLowerCase().startsWith('v=spf1')) || null,
      dmarc: dmarcRecords.find((record) => record.value.toLowerCase().startsWith('v=dmarc1')) || null,
    },
  };
}

function findRdapBaseUrl(bootstrap, domain) {
  const labels = domain.split('.');
  const tld = labels[labels.length - 1];
  const services = bootstrap?.services || [];

  for (const service of services) {
    const [tlds, urls] = service;

    if (tlds?.includes(tld)) {
      return urls?.[0] || null;
    }
  }

  return null;
}

function readRdapEvent(events = [], type) {
  return events.find((event) => event.eventAction === type)?.eventDate || null;
}

function extractRegistrarName(entities = []) {
  const registrarEntity = entities.find((entity) => entity.roles?.includes('registrar'));

  if (!registrarEntity?.vcardArray?.[1]) {
    return null;
  }

  const fullName = registrarEntity.vcardArray[1].find((field) => field[0] === 'fn');
  const organization = registrarEntity.vcardArray[1].find((field) => field[0] === 'org');

  return fullName?.[3] || organization?.[3] || registrarEntity.handle || null;
}

async function fetchRegistration(domain) {
  const bootstrap = await fetchJson(RDAP_BOOTSTRAP_URL);
  const baseUrl = findRdapBaseUrl(bootstrap, domain);

  if (!baseUrl) {
    return null;
  }

  const normalizedBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const response = await fetchJson(`${normalizedBaseUrl}domain/${domain}`);

  return {
    handle: response.handle || null,
    registrar: extractRegistrarName(response.entities),
    nameservers: (response.nameservers || []).map((item) => item?.ldhName).filter(Boolean),
    status: response.status || [],
    creationDate: readRdapEvent(response.events, 'registration'),
    updatedDate: readRdapEvent(response.events, 'last changed'),
    expiryDate: readRdapEvent(response.events, 'expiration'),
    dnssecSigned: response.secureDNS?.delegationSigned ?? null,
    raw: response,
  };
}

async function fetchIpProfile(ip) {
  if (!ip) {
    return null;
  }

  const params = new URLSearchParams({
    get: 'ip,continent,country,country_code,region,city,postal,capital,latitude,longitude,timezone,connection,flag',
  });

  const response = await fetchJson(`${IPWHO_ENDPOINT}/${ip}?${params.toString()}`);
  const payload = response.data || response;

  if (response.success === false || !payload) {
    return null;
  }

  return {
    ip: payload.ip || ip,
    continent: payload.continent || null,
    country: payload.country || null,
    countryCode: payload.country_code || null,
    region: payload.region || null,
    city: payload.city || null,
    postalCode: payload.postal || null,
    capital: payload.capital || null,
    latitude: payload.latitude ?? null,
    longitude: payload.longitude ?? null,
    timezone: payload.timezone?.time_zone || payload.time_zone || null,
    timezoneName: payload.timezone?.id || payload.timezone?.time_zone || null,
    timezoneAbbr: payload.timezone?.abbr || null,
    utcOffset: payload.timezone?.utc || null,
    currentTime: payload.timezone?.current_time || null,
    flag: payload.flag?.emoji || payload.flag || null,
    asn: payload.connection?.asn || payload.asn?.number || null,
    organization: payload.connection?.org || payload.connection?.isp || payload.asn?.org || null,
    isp: payload.connection?.isp || null,
    organizationDomain: payload.connection?.domain || null,
    route: payload.connection?.route || null,
    connectionType: payload.connection?.type || null,
  };
}

function buildSummary(domain, dns, registration, network) {
  const primaryAddress = dns.records.a[0]?.value || dns.records.aaaa[0]?.value || null;

  return {
    domain,
    lookedUpAt: new Date().toISOString(),
    status: dns.statusLabel,
    primaryAddress,
    dnssecValidated: dns.dnssecValidated,
    registrar: registration?.registrar || null,
    nameserverCount: registration?.nameservers?.length || dns.records.ns.length,
    hasSpf: Boolean(dns.mailSecurity.spf),
    hasDmarc: Boolean(dns.mailSecurity.dmarc),
    location: [network?.city, network?.region, network?.country].filter(Boolean).join(', ') || null,
  };
}

export async function fetchDomainInfo(input) {
  const domain = normalizeDomain(input);
  const dns = await fetchDnsBundle(domain);
  const primaryAddress = dns.records.a[0]?.value || dns.records.aaaa[0]?.value || null;

  const [registrationResult, networkResult] = await Promise.allSettled([
    fetchRegistration(domain),
    fetchIpProfile(primaryAddress),
  ]);

  const registration = registrationResult.status === 'fulfilled' ? registrationResult.value : null;
  const network = networkResult.status === 'fulfilled' ? networkResult.value : null;

  return {
    summary: buildSummary(domain, dns, registration, network),
    dns,
    registration,
    network,
    raw: {
      dns,
      registration,
      network,
    },
  };
}
