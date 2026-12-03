# Jasper Labs Canada

A standalone, buildless landing page for Jasper Labs Canada. Source and deployable assets are in `dist/`.

## Brief

- Audience: founders of newly established everyday Canadian businesses.
- Main action: request a free introductory call.
- Design: trusted advisor with independent studio character; existing Jasper logo and blue palette.
- No client names, testimonials, invented metrics, or unverified specialist claims.
- Founder background and imagery reused from the existing Jasper Labs website.
- Security and post-quantum cryptography remain exploratory topics, not advertised specialisms.

## Contact

Uses the existing Jasper Labs public EmailJS configuration and `contact@jasperlabs.in` recipient from the existing repository's main branch. Keep the current address until a Canadian mailbox is confirmed. Contact requests are not calendar bookings. Verify live delivery from the published origin and any EmailJS origin allowlist before public launch. No real test email was sent during this build.

## Local preview

Run `python3 -m http.server 3190 --directory dist`.

## Validation

- JavaScript syntax check passed.
- Browser: required fields, service tabs (including keyboard controls), FAQ disclosures, images and navigation checked.
- Desktop and 390px mobile layout have no horizontal overflow; mobile form fields fit.
- Isolated mocked contact checks passed for success payload, provider rejection, network error, timeout, whitespace-only name, and duplicate submission protection.

This is a separate Site. The existing Indian site and GitHub repository were not changed. The custom jasperlabs.ca domain is not configured by this project.
