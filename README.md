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

This is a separate Canadian Site, synchronized with the jasper-labs-ca-website GitHub repository. The existing Indian site is unchanged. The custom jasperlabs.ca domain is not configured by this project.

## Privacy and AI assistants update — December 5, 2026

- `dist/privacy.html` is linked from the contact form and footer. It identifies 11292056 Canada Inc., the founder-managed Zoho inbox, EmailJS delivery and potential cross-border processing, and vinaykolla@jasperlabs.ca for privacy requests.
- Enquiries do not subscribe visitors to marketing; no marketing checkbox was added.
- The owner agreed to delete unsuccessful enquiries from active records 12 months after the last meaningful contact, unless legally required longer. This requires a regular manual inbox review; the website does not automate mailbox deletion. Provider backups and logs follow provider retention processes.
- Revisit the policy if hosting, email routing, inbox access, tracking, AI processing, or marketing practices change. The privacy contact is not a replacement delivery recipient.
- The homepage now describes focused AI assistants for enquiries, follow-ups, and admin, with human approvals and a free intro call.
- Verified desktop and 390px mobile layouts, privacy navigation and anchors, image loading, and absence of browser errors. Contact JavaScript remains unchanged from the latest main; no live email was sent for this content update.

## Toronto imagery — December 6, 2026

Added locally served, lazy-loaded Toronto photographs: a faint architectural background behind the contact section. The skyline was removed from the Canada–India section following review. Source links and photographer credits are recorded in `dist/assets/toronto/SOURCES.md` and the Image credits page. Desktop and 390px mobile crops and text readability were checked; the form JavaScript and routing are unchanged.
