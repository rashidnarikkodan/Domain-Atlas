# Domain Atlas

Domain Atlas is a React + Vite dashboard for live domain inspection. It only surfaces data that can be fetched and verified at request time instead of showing guessed hosting, performance, or framework details.

## What it shows

- DNS records from Google Public DNS over HTTPS
- RDAP registration data discovered through the IANA bootstrap registry
- IP, ASN, and approximate location data for the selected primary address
- Mail trust signals based on SPF and DMARC records

## Data sources

- Google Public DNS JSON DoH: https://developers.google.com/speed/public-dns/docs/doh/json
- IANA RDAP bootstrap registry: https://data.iana.org/rdap/dns.json
- ICANN RDAP overview: https://www.icann.org/rdap/
- IPWho API docs: https://ipwho.org/documentation/

## Why the app changed

The previous version shipped with:

- hard-coded mock DNS, WHOIS, performance, hosting, and "tech stack" data
- leftover Vite template naming
- fictional "Antigravity" branding and system text
- unverifiable security and uptime claims

Those were removed. The UI now focuses on current, relevant, browser-fetchable data.

## Run locally

```bash
pnpm dev
```

## Build

```bash
pnpm build
```
# Domain-Atlas
