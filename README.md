# Camvia pre-launch website — Optimized edition

A responsive, bilingual English/French static website for Camvia, using the supplied logo and a blue/green visual identity.

## Included
- Responsive desktop and mobile layouts, including a collapsible mobile menu.
- English/French language toggle.
- Accessible skip link, navigation labels, and reduced-motion support.
- SEO title and description plus social sharing metadata.
- Service overview, company introduction, app-testing announcement, partnership section and contact placeholder.
- No build tools or paid dependencies required.

## Before publishing
1. Replace the contact placeholder with Camvia's real, monitored email address and official phone number.
2. Add verified social media links once the accounts are created.
3. Confirm the wording and service availability statements reflect Camvia's actual offering.
4. Add a Google Play link only after the Android app is publicly released.
5. If you later add a contact form, connect it to a real form backend; this static site does not currently submit enquiries.
6. Add the final public domain to social metadata when one is chosen.

## Publish free using GitHub + Cloudflare Pages
1. Upload the contents of this folder to the root of a GitHub repository. `index.html` must be at the repository root.
2. In Cloudflare, open Workers & Pages, create a Pages project and connect the GitHub repository.
3. For this plain static site, choose no build command and use `/` as the build output directory.
4. Deploy. Cloudflare will provide a `*.pages.dev` address, subject to availability.

## Important scope note
This is an informational pre-launch website. It does not currently process ticket bookings, payments, hotel reservations, parcel orders, user accounts, or customer enquiries. Do not present those functions as live until they are implemented and tested.
