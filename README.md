# gcp-apigeex

Repository for Google Cloud Apigee X proxy bundle and policy examples.

## Overview

This project contains a small Apigee X API proxy design with
- IP access control
- rate limiting (Spike Arrest)
- quota management
- JavaScript policy logic

It is intended as a demo/template for deploying a simple policy-forward Apigee proxy.

## Repository structure

- `apiproxy/`
  - `api-proxy-ratelimit-and-ac-demo.xml`: example proxy bundle root file
  - `policies/`
    - `AccessControl-IP-Based-Restriction-Policy.xml`: IP allow/block policy
    - `JavaScript-Set-Weight.xml`: JavaScript policy wrapper
    - `Quota-RateLimit-Per-Client.xml`: quota policy per client
    - `SpikeArrest-Throttling-RateLimit-Control-Policy.xml`: spike arrest policy
  - `proxies/`
    - `demo-endpoint.xml`: proxy endpoint flow definition
  - `targets/`
    - `demo-endpoint.xml`: target endpoint flow definition
  - `resources/jsc/`
    - `set-weight.js`: JavaScript code for weight injection

## Goals

- Demonstrate a secure, quota-managed Apigee API proxy.
- Provide a starting point for GCP Apigee X proof-of-concept deployments.
- Show policy composition and reusable structure.

## How to use

1. Zip the `apiproxy` folder (e.g., `zip -r gcp-apigeex.zip apiproxy`).
2. Deploy via Apigee UI or CLI:
   - `apigeecli apis create --name gcp-apigeex --proxyBundle gcp-apigeex.zip --env <env>`
   - or upload in Apigee X administration portal.
3. Test the proxy endpoint:
   - `curl "https://<org>-<env>.apigee.net/demo-endpoint"`
4. Verify policy behavior:
   - IP access control returns `403`/`200` as configured
   - quota and spike arrest enforce call limits
   - `set-weight.js` header injection works as expected

## Notes

- Customize IP list, quota thresholds, and target URL in the policy XML files.
- Add API key or OAuth to the request flow for production readiness.
- Include environment-specific values through Apigee KeyValueMap or `env` variables.

## Contributing

1. Fork the repository.
2. Update proxy/policy definitions.
3. Validate deployment in a test Apigee environment.
4. Submit a pull request with description and test steps.
