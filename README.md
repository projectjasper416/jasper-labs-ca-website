# Jasper Labs Canada

A standalone, buildless landing page for Jasper Labs Canada. Source and deployable assets are in `dist/`.

## Brief

- Audience: founders of newly established everyday Canadian businesses.
- Main action: request a free introductory call.
- Design: trusted advisor with independent studio character; existing Jasper logo and blue palette.
- Selected-client logos are included following the owner’s explicit confirmation. No invented testimonials, metrics, project details, or specialist credentials.
- Homepage bio removed at the owner’s request. The original portrait asset remains available but is not displayed.
- Post-quantum security, payment systems, and practical AI appear in an editorial “On our radar” section with external primary-source reading links. They are not presented as certified specialisms.
- Canada–India presence section links to the existing Indian business site and identifies the owner-confirmed offshore operations.

## Contact

Uses the existing Jasper Labs public EmailJS configuration and `contact@jasperlabs.in` recipient from the existing repository's main branch. The current address is retained only as the delivery recipient; it is no longer displayed on the page. Keep this routing until a replacement mailbox is confirmed. Contact requests are not calendar bookings. Verify live delivery from the published origin and any EmailJS origin allowlist before public launch. No real test email was sent during this build.

## Local preview

Run `python3 -m http.server 3190 --directory dist`.

## Validation

- JavaScript syntax check passed.
- Browser: required fields, service tabs (including keyboard controls), FAQ disclosures, images and navigation checked.
- Desktop and 390px mobile layout have no horizontal overflow; mobile form fields fit.
- Isolated mocked contact checks passed for success payload, provider rejection, network error, timeout, whitespace-only name, and duplicate submission protection.

This is a separate Site. The existing Indian site and GitHub repository were not changed. The custom jasperlabs.ca domain is not configured by this project.
