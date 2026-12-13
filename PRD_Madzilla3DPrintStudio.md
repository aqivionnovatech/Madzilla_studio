# PRD — Madzilla3DPrintStudio Website
**Document type:** Product Requirements Document  
**Version:** 1.0  
**Date:** 2026-12-11  
**Project:** Website redesign and improvement  
**Current website:** https://madzillastudio.netlify.app/  
**Business:** Madzilla3DPrintStudio — 3D Print Filament & Resin Bali  
**Deployment target:** Netlify

---

## 0. Instructions for the AI Agent

This document is the source of truth for the requested website redesign.

Before changing code:
1. Inspect the existing repository, framework, package manager, scripts, routes, components, assets, and deployment configuration.
2. Run the existing project if possible and inspect the current implementation.
3. Preserve the existing stack and working functionality unless a change is necessary.
4. Identify missing assets and information. Do not invent business facts.
5. Create a short implementation plan, then implement the requirements below.
6. Do not stop after producing mockups or recommendations. Make changes in the existing project.
7. Run available checks (build, lint, tests) and fix issues introduced by your changes.
8. Summarize changed files, completed requirements, checks run, and any owner-provided information still needed.

Important constraints:
- Do not replace the project with an unrelated starter template.
- Do not delete existing features without explaining why.
- Do not fabricate prices, machine models, material brands, print dimensions, technical tolerances, delivery promises, business history, customer counts, or service guarantees.
- Do not present stock imagery or generated imagery as actual Madzilla3DPrintStudio work.
- If real portfolio photos are unavailable, use clearly replaceable placeholders and document where the owner should add real photos.
- Do not invent Instagram or Google review URLs. Use a clearly marked configuration placeholder until the owner provides the correct URL.
- Keep secrets and private credentials out of frontend code and source control.

---

## 1. Product Overview

### 1.1 Product name
Madzilla3DPrintStudio Official Website.

### 1.2 Product description
A responsive business website for a 3D printing service in Denpasar, Bali, Indonesia. The website introduces the business, explains its filament and resin printing services, showcases work, builds trust through customer reviews, and directs prospective customers to contact the business through WhatsApp.

### 1.3 Problem statement
Prospective customers need a clear way to understand the business, see examples of 3D printing work, learn how the consultation and ordering process works, and contact the studio. The website should make this information easy to find and present the business as credible and professional.

### 1.4 Product vision
Create a premium, modern, trustworthy digital presence that turns relevant website visitors into consultation enquiries.

---

## 2. Business Information (Verified from owner-provided content)

Use the following information consistently:

| Field | Value |
|---|---|
| Business name | Madzilla3DPrintStudio |
| Business descriptor | D Print Filament & Resin Bali |
| Business category | 3D printing service |
| Google rating | 5.0 |
| Google review count | 63 |
| Street address | Jl. Pondok Jl. Purnawira V No.6, Padangsambian Klod, Kec. Denpasar Barat, Kota Denpasar, Bali 80117 |
| Phone | 0838-3235-3360 |
| WhatsApp international number | 6283832353360 |
| Location reference | 85QM+6H Padangsambian Klod, Denpasar City, Bali |
| Website | https://madzillastudio.netlify.app/ |
| Instagram | Official profile URL not yet confirmed |
| Business hours | A Google Maps excerpt showed closing at 10:00 PM and opening at 9:00 AM Saturday; full weekly schedule is not confirmed. Do not publish a complete schedule until verified. |

### 2.1 Customer feedback themes
The owner-provided Google Maps content indicates these recurring strengths:
- Fast response and friendly service.
- Quick turnaround / fast workmanship.
- Neat print quality and satisfying finish.
- Fair or affordable pricing.
- Assistance with consultation and, in at least one reported project, design through final printing.

Use these as customer-feedback themes. Do not convert them into unsupported guarantees.

### 2.2 Review evidence supplied
The owner supplied these review excerpts. Preserve wording when quoting:
- “Pengerjaan nya cepat dan rapi”
- “Great service, quick turnaround and fair pricing.”
- “Fast respond, good quality,cheap price”
- A customer described friendly service, fast response, consultation, design assistance, and printing through the final design for a competition product.
- Another customer described friendly and helpful staff, clean details, and a satisfying finish.

Do not invent reviewer names, dates, profile photos, or review links. If displaying a shortened excerpt, do not change its meaning.

---

## 3. Goals and Non-Goals

### 3.1 Goals
1. Clearly communicate that the business offers 3D printing services in Bali.
2. Explain filament and resin printing categories without unsupported technical claims.
3. Showcase real completed work when owner-provided assets are available.
4. Build trust using the supplied Google rating and genuine review excerpts.
5. Make WhatsApp contact easy and prominent.
6. Make the website responsive, accessible, fast, and search-engine friendly.
7. Keep the site maintainable and deployable on Netlify.

### 3.2 Non-goals for version 1
Do not build these unless explicitly requested later:
- Customer accounts, login, or registration.
- Online payment or checkout.
- Shopping cart or e-commerce catalogue.
- Order tracking dashboard.
- Automated quote/pricing calculator.
- Admin CMS or database-backed management dashboard.
- Online 3D model viewer or file upload portal.
- Automated production scheduling.

---

## 4. Target Users

| User segment | Main need |
|---|---|
| Students and educators | Ask about printing models, prototypes, and project requirements |
| Product designers and makers | Turn a design or prototype into a physical object |
| Small businesses / UMKM | Explore custom printed product possibilities |
| Creative communities and hobbyists | Ask about custom objects, miniatures, and creative projects |
| General public | Understand the service and contact the studio |

These are intended audience segments, not verified customer demographics.

---

## 5. User Journey

Primary journey:

1. Visitor lands on the homepage.
2. Visitor understands the business and its location.
3. Visitor explores services and portfolio.
4. Visitor reviews customer feedback and the ordering process.
5. Visitor clicks the WhatsApp CTA.
6. WhatsApp opens with a prefilled enquiry message.
7. Visitor and business continue consultation directly.

Secondary journey:
- Visitor finds the site through a search engine.
- Visitor checks address and map.
- Visitor contacts the studio.

---

## 6. Information Architecture

Build a single-page website unless the existing project structure strongly supports a multi-page approach. Navigation should link to the relevant sections.

Recommended section order:
1. Header / Navigation
2. Hero
3. About
4. Services
5. Why Choose Us
6. Portfolio / Our Works
7. How It Works
8. Testimonials
9. FAQ
10. Contact
11. Footer

Recommended navigation labels:
- Home
- About
- Services
- Portfolio
- Reviews
- Contact

---

## 7. Functional Requirements

### FR-01 — Header and navigation
**Priority:** Must have

Requirements:
- Display the business name or existing logo.
- Provide navigation links to the main page sections.
- Use a sticky or fixed header only if it does not obstruct content.
- Provide an accessible mobile navigation menu.
- Indicate the current section where practical.
- Ensure keyboard access and visible focus states.

Acceptance criteria:
- Every navigation link reaches the correct section.
- Mobile menu opens and closes reliably.
- No menu item is hidden behind the header after navigation.

### FR-02 — Hero section
**Priority:** Must have

Suggested content:
- Eyebrow: “3D PRINTING SERVICE · BALI”
- Heading: “Turn Your Ideas Into Reality”
- Supporting copy: “Wujudkan ide dan desain Anda menjadi produk nyata melalui layanan 3D Printing Filament & Resin di Bali.”
- Primary CTA: “Konsultasi via WhatsApp”
- Secondary CTA: “Lihat Portfolio”

Requirements:
- Visually communicate 3D printing.
- Use an authentic owner-supplied image if available.
- If not available, use a replaceable illustrative image and do not imply it is a photo of the studio or its work.
- CTA must be visible on desktop and mobile.

Acceptance criteria:
- Visitor can identify the business category and location immediately.
- Primary CTA opens the correct WhatsApp number with a prefilled message.
- Secondary CTA navigates to the portfolio section.

### FR-03 — About section
**Priority:** Must have

Suggested copy:
“Madzilla3DPrintStudio merupakan penyedia jasa 3D Printing Filament & Resin di Bali yang membantu mewujudkan berbagai ide menjadi produk nyata. Kami mengutamakan kualitas hasil cetakan, pelayanan yang responsif, serta pengerjaan yang rapi untuk membantu memenuhi kebutuhan pelanggan.”

Requirements:
- Introduce the business and its service focus.
- Display the supplied 5.0 rating and 63 Google reviews as owner-provided business information.
- Do not invent founding date, team size, number of completed projects, or years of experience.

Acceptance criteria:
- About copy is readable and accurate.
- Rating and review count are displayed without unsupported additional claims.

### FR-04 — Services section
**Priority:** Must have

Show these service categories, but only describe them at a level supported by available information:
1. Filament 3D Printing.
2. Resin 3D Printing.
3. Custom 3D Printing (present as an enquiry category; confirm exact availability with owner).
4. Consultation (supported by customer review evidence).
5. Design / 3D modeling assistance (do not promise as a standard service until owner confirms availability).

Each service card should contain:
- Service title.
- Brief plain-language description.
- Relevant image or icon.
- WhatsApp enquiry CTA.

Do not invent:
- Printer brands or models.
- Available filament/resin materials.
- Maximum print size.
- Layer height, accuracy, or tolerances.
- Exact production time.
- Fixed pricing or price ranges.

Acceptance criteria:
- Filament and Resin are clearly distinguished as the two core service categories.
- Each CTA works.
- Unconfirmed capabilities are labelled as “ask us” or omitted.

### FR-05 — Portfolio
**Priority:** Must have

Requirements:
- Provide a responsive gallery for real work.
- Optional categories: Filament, Resin, Custom Projects.
- Support image preview/lightbox if appropriate.
- Use descriptive alt text.
- Optimize image sizes and loading.
- Keep portfolio content easy to replace or extend.

Important:
- Use real Madzilla3DPrintStudio images when provided.
- If no real images are available, use clearly identified placeholders in code/content and make replacement straightforward.
- Never label stock or generated images as completed customer projects.

Acceptance criteria:
- Gallery works on mobile and desktop.
- Images do not cause layout shifts or overflow.
- Placeholder assets are clearly documented.

### FR-06 — Why choose us
**Priority:** Should have

Use evidence-based value propositions:
- Responsive and friendly consultation.
- Quick turnaround, based on customer feedback.
- Neat print results, based on customer feedback.
- Fair pricing, based on customer feedback.

Avoid absolute guarantees such as “fastest in Bali”, “lowest price”, or “100% perfect”.

### FR-07 — How it works
**Priority:** Should have

Show a simple enquiry flow:
1. Contact Us — contact the studio.
2. Share Your Idea — send a 3D file, image, or reference if available.
3. Discuss Requirements — clarify needs and request a quotation.
4. Production — printing begins after the details and quotation are agreed.
5. Completion — arrange collection or delivery directly with the business.

Do not promise delivery availability or turnaround times unless confirmed.

### FR-08 — Testimonials and reviews
**Priority:** Must have

Requirements:
- Display Google rating 5.0 and 63 reviews.
- Use genuine excerpts supplied in this PRD.
- Make clear that the excerpts are customer reviews.
- Link to the official Google Business review/profile page only after the correct URL is provided.
- Do not fabricate reviewer identities, review dates, profile pictures, or review URLs.
- Avoid a carousel that hides all review content from search engines or keyboard users; a simple responsive grid is acceptable.

Acceptance criteria:
- Review text is accurate.
- Rating and count are not represented as independently verified live data.
- No fake review cards or fabricated identities appear.

### FR-09 — FAQ
**Priority:** Should have

Include these questions:
- Apa itu 3D Printing?
- Apa perbedaan Filament dan Resin Printing?
- Apakah bisa mencetak desain custom?
- Bagaimana cara melakukan pemesanan?
- Bagaimana cara mendapatkan estimasi harga?
- Apakah bisa konsultasi sebelum memesan?

Answers must be general and accurate. For business-specific capabilities, instruct visitors to contact the studio rather than guessing.

Acceptance criteria:
- Questions and answers are keyboard accessible.
- Expand/collapse controls have accessible labels and states.
- FAQ does not claim unverified services or specifications.

### FR-10 — Contact section
**Priority:** Must have

Display:
- Business name.
- Address supplied in Section 2.
- Phone / WhatsApp.
- Instagram link only when the official URL is confirmed.
- Map or map link pointing to the supplied business address.

WhatsApp number:
- Display format: 0838-3235-3360
- wa.me format: https://wa.me/6283832353360

Suggested prefilled message:
“Halo Madzilla3DPrintStudio, saya ingin berkonsultasi mengenai layanan 3D Printing Filament & Resin.”

Requirements:
- Encode the WhatsApp message correctly for URLs.
- Ensure all contact links work on supported devices.
- Do not expose a fabricated email address.
- Use an official map destination or a reliable address-based map link; do not invent coordinates.

Acceptance criteria:
- WhatsApp opens the correct number and prefilled message.
- Address is consistent throughout the site.
- Map link resolves to the intended business location as closely as available data permits.

### FR-11 — Footer
**Priority:** Should have

Include:
- Business name / logo.
- Short business description.
- Section navigation.
- Address and WhatsApp.
- Confirmed social links only.
- Current copyright year generated dynamically or maintained accurately.

### FR-12 — SEO and sharing
**Priority:** Must have

Implement:
- Unique page title and meta description.
- Semantic headings and landmarks.
- Open Graph title, description, and image where suitable assets exist.
- Canonical URL only if the canonical production domain is confirmed.
- `robots.txt`.
- `sitemap.xml`.
- Descriptive image alt text.
- LocalBusiness structured data using only verified fields.

Target search phrases:
- 3D Printing Bali
- Jasa 3D Printing Bali
- Filament 3D Printing Bali
- Resin 3D Printing Bali
- 3D Print Denpasar
- Madzilla3DPrintStudio

Structured data:
- Use an appropriate schema.org LocalBusiness subtype only if justified.
- Business name, address, telephone, URL, and service description may be included when accurate.
- Do not invent opening hours, price range, geo-coordinates, social profiles, or review data.
- Do not add aggregate ratings unless the implementation complies with current Google structured-data policies and the source is eligible.

---

## 8. Non-Functional Requirements

### NFR-01 — Responsive design
- Support common mobile, tablet, laptop, and desktop widths.
- Prevent horizontal scrolling.
- Keep buttons and tap targets usable on touch devices.
- Ensure typography remains readable.

### NFR-02 — Performance
- Optimize and appropriately size images.
- Use modern image formats where supported.
- Lazy-load below-the-fold images.
- Avoid unnecessary large libraries and heavy animation.
- Prevent layout shifts by reserving image dimensions.

### NFR-03 — Accessibility
- Use semantic HTML.
- Provide keyboard navigation.
- Provide visible focus styles.
- Use sufficient text/background contrast.
- Add meaningful alt text.
- Respect reduced-motion preferences.
- Label interactive controls.

### NFR-04 — Reliability
- No broken internal links.
- No uncaught runtime errors introduced by the changes.
- No nonfunctional buttons.
- Build must complete successfully using the repository's configured scripts.

### NFR-05 — Maintainability
- Follow the existing framework and project conventions.
- Use reusable components where appropriate.
- Keep business details in one clearly documented configuration/data location when practical.
- Avoid duplicated contact details across components.
- Keep code readable and avoid unnecessary dependencies.

### NFR-06 — Deployment
- Preserve or correctly update Netlify configuration.
- Ensure the production build output matches the configured publish directory.
- Do not commit secrets, local environment files, or credentials.

---

## 9. Design Requirements

### 9.1 Visual direction
Use a premium, modern technology / industrial design direction:
- Dark charcoal or near-black as a primary visual option.
- Off-white / light neutral surfaces for readable content sections.
- Cyan or electric blue as a restrained accent.
- Metallic grey as a supporting neutral.
- Strong but readable typography.
- Generous spacing and clear visual hierarchy.
- Subtle interactions only; avoid excessive glow, gradients, and animation.

The design should feel like a professional 3D printing studio, not a generic gaming or crypto landing page.

### 9.2 Suggested page composition
- Hero: strong headline, concise copy, clear CTA, relevant 3D printing visual.
- About: short introduction and verified trust indicators.
- Services: two primary service categories plus confirmed additional services.
- Portfolio: image-led gallery.
- Process: simple numbered steps.
- Reviews: readable genuine excerpts.
- FAQ: accessible accordion or simple list.
- Contact: address, map, WhatsApp CTA.
- Footer: concise business details and navigation.

### 9.3 Motion
- Use restrained hover transitions and subtle reveal effects.
- Do not animate essential text in a way that harms readability.
- Respect `prefers-reduced-motion`.
- Keep animation performance smooth on mobile devices.

---

## 10. Content and Asset Requirements

### 10.1 Preferred owner-provided assets
Request or use, if already in the repository:
- Official logo.
- Real photos of filament prints.
- Real photos of resin prints.
- Photos of the printer/workspace.
- Additional real project photos.
- Official Instagram profile URL.
- Official Google Business Profile / review URL.
- Confirmed weekly business hours.
- Confirmed service list and design-support availability.

### 10.2 Asset handling
- Inspect existing assets before replacing them.
- Reuse relevant, good-quality existing assets.
- Do not hotlink random images from unreliable sources.
- Do not use an image as proof of a completed project unless it is a real business project.
- Add clear comments or documentation showing where placeholders should be replaced.

### 10.3 Language
Default website language should be Indonesian with concise English headings where they suit the brand. Keep the content understandable to local Indonesian customers. If a language switcher is added, both language versions must be complete; do not add a nonfunctional switcher.

---

## 11. Analytics and Success Metrics

Track or prepare to measure:
- WhatsApp CTA clicks.
- Portfolio interactions.
- Contact/map link clicks.
- Website sessions and organic search visits, if analytics is configured with owner approval.

Do not add tracking scripts or third-party analytics without checking the existing project and privacy implications.

Targets should be set after baseline traffic and conversion data are available. Do not invent current conversion rates or traffic.

---

## 12. Acceptance Test Checklist

The implementation is accepted when all applicable items pass:

- [ ] Existing repository and stack were inspected before implementation.
- [ ] Existing working features were preserved or migration decisions documented.
- [ ] Homepage clearly identifies Madzilla3DPrintStudio and its Bali 3D printing service.
- [ ] Navigation works on desktop and mobile.
- [ ] About section contains accurate business information.
- [ ] Filament and Resin services are clearly presented.
- [ ] Unverified capabilities and technical specifications are not invented.
- [ ] Portfolio works and real/placeholder imagery is clearly distinguished.
- [ ] Supplied customer feedback is accurately represented.
- [ ] WhatsApp CTA opens `6283832353360` with the intended message.
- [ ] Contact address is consistent.
- [ ] Map link points to the supplied address.
- [ ] FAQ is accessible and does not make unsupported promises.
- [ ] Footer links work.
- [ ] Page title and meta description are present.
- [ ] Sitemap and robots file are present and valid where applicable.
- [ ] Structured data contains only verified information.
- [ ] Layout is usable at mobile, tablet, and desktop sizes.
- [ ] No horizontal overflow on supported viewport sizes.
- [ ] No broken internal links or dead buttons.
- [ ] Build succeeds.
- [ ] Available lint and tests pass, or any pre-existing failures are documented.
- [ ] Netlify deployment configuration remains valid.

---

## 13. Implementation Plan

Recommended order:

### Phase 1 — Repository audit
- Inspect project structure and current website.
- Identify stack, routes, components, assets, and Netlify settings.
- Record existing problems and reusable features.

### Phase 2 — Design foundation
- Establish typography, color tokens, spacing, responsive breakpoints, and shared components.
- Implement navigation and page structure.

### Phase 3 — Core content
- Implement hero, about, services, portfolio, process, reviews, FAQ, contact, and footer.
- Connect WhatsApp CTA and map link.

### Phase 4 — Quality and SEO
- Add metadata, sitemap, robots, structured data, image optimization, accessibility, and responsive refinements.

### Phase 5 — Verification
- Run build, lint, and tests available in the repository.
- Test all links and interactive elements.
- Inspect mobile and desktop layouts.
- Verify Netlify deployment settings.
- Report remaining owner-input dependencies.

---

## 14. Required Final Report from the Agent

After implementation, report:

1. Summary of what changed.
2. Main files created or modified.
3. Features completed, partially completed, and not completed.
4. Commands run and their results (build, lint, tests).
5. Any known bugs or limitations.
6. Owner information/assets still required.
7. Exact steps to run locally and deploy to Netlify.

Do not claim a test passed unless it was actually run.

---

## 15. Final Product Definition

The finished product is a responsive, professional, easy-to-maintain website for Madzilla3DPrintStudio. It must clearly communicate the studio's filament and resin 3D printing services in Bali, show genuine work and customer feedback where available, and make it easy for visitors to start a WhatsApp consultation.

**Primary conversion action:** WhatsApp consultation.  
**Primary trust signals:** 5.0 Google rating, 63 reviews, and authentic customer feedback.  
**Primary content priority:** services, real portfolio, process, and contact information.
