# DNSC website redesign

This is a local UI redesign of the [Davao del Norte State College website](https://dnsc.edu.ph/), using its logo, green and white branding, published writing, and official photos. It is a project prototype and does not change the live college website.

## Open it

Open `index.html` in a browser. The hash routes also work from a local file. For a local server, run `python -m http.server 4173` in this folder, then open `http://localhost:4173/`.

## Content

`content-data.js` contains a 25 November 2026 snapshot of 138 published pages and 676 categorized articles. This includes news, announcements, special features, and alumni stories. Open **All Content** to browse the archive, or use Search. Article and page images load from the original DNSC media URLs; an internet connection is needed to display them. Links to college applications, forms, PDFs, and current information point to official services.

The snapshot was built from the public WordPress page and category feeds with `scripts/build_content.py`. The generator removes scripts, inline event handlers, forms, and unsupported embeds before placing published content in the redesigned layout. Pages that rely on embedded systems provide a prominent link to their full official version. It omits obvious sample pages and one news record with a malformed publication year. The files in `data/` are the source exports for reproducibility. This is a dated snapshot, so compare deadlines and requirements with the live DNSC site.

The published navigation destinations are linked to redesigned local pages or to their official DNSC services. RDE and Quick Links have complete overview layouts and shared detail pages; their captured text, forms, and tables remain visible in the redesign. Conferences, Room Finder, and Student Handbook have local handoff pages that lead to the live official services. Some pages, including Directory, Careers, Enrolment Summary, Client Feedback, and Video Gallery, depend on live embeds or external systems. This prototype is not an offline copy of every service, PDF, or video.

All 21 destinations under **About DNSC** have a dedicated redesigned page. The section has a shared page directory, page-specific hero, clearer long-form content, and layouts for governance documents, leadership profiles, and college statements. The Facilities page restores the 14 categories and 51 photos from the [official gallery](https://dnsc.edu.ph/facilities/), with filters and a photo viewer. The Vision, Mission & Core Values page restores published text that was rendered by scripts on the [official page](https://dnsc.edu.ph/vision-mission-core-values/). Directory opens the live DNSC directory; Careers links to the current source because its published page had no vacancy list in the snapshot. Official media still needs an internet connection.

The College Profile uses compact cards for the published campus photos and locations, with a separate card for the Asuncion extension class. Program Offerings groups all 18 published undergraduate program cards by institute, followed by the 11 graduate programs and both lists for foreign students. Program descriptions, status notes, and prospectus links remain available inside expandable cards. `scripts/build_card_data.py` extracts this structured content from the same public page exports into `profile-program-data.js`.

Admission → Apply Online has a dedicated page instead of the general article template. It presents the published three-step application flow, six campus schedules, second-semester schedule, and eight reminders as responsive cards, with links to the official student form, IAIMS instructions, and source announcement. Dates come from the saved announcement and should be checked against the live page before applying.

## Design and accessibility

The redesign keeps the DNSC name, motto, logo, colors, content topics, and official photography. The homepage hero uses the campus image supplied for this project in `assets/dnsc-main-campus.png`. The rebuilt homepage has the seven original campaign banners, the main quick destinations, news, announcements, features, study paths, research, campus links, and institutional resources. The navigation now follows the official homepage hierarchy supplied in screenshots and checked against the [DNSC homepage](https://dnsc.edu.ph/): About DNSC, Admission, Academics, RDE, and Quick Links, including their nested groups and 51 visible destinations. The published WordPress pages open inside the redesign. The LMS, conferences, room finder, and student handbook open their original interactive or external services. Board of Trustees and Sapnay Program have local overview pages linked to their complete official pages. Dedicated research, governance, and campus hubs make the published pages easier to find. The site also adds a content archive, search, photo-led source page and article layouts, visible RDE and Quick Links content, readable tables, native expandable program sections, and gentle page transitions. Motion is reduced when the visitor requests reduced motion.

The audit findings informed the heading structure, skip link, focus styles, labeled search, descriptive links, keyboard operable controls, mobile reflow, and accessible contact links. See [ACCESSIBILITY_AUDIT.md](ACCESSIBILITY_AUDIT.md) and the [Appendix B/C audit sheet](https://docs.google.com/spreadsheets/d/1O7wyVZfbiSzMIUcauTeefoibvtgrT6HRjA4W09zVGqU/edit). A full accessibility certification would also require screen reader, keyboard only, zoom, contrast, and linked PDF/service testing.

## Files

- `index.html` — page shell and shared navigation
- `styles.css` — responsive visual design and transitions
- `revamp.css` — editorial homepage, navigation, and hub design
- `polish.css` — shared visual finish for source pages, articles, archive cards, and mobile views
- `profile-program.css` / `profile-program-data.js` — compact College Profile and Program Offerings cards
- `admission-apply.css` / `admission-apply.js` — dedicated Apply Online page and same-page navigation
- `rde-quick.css` / `rde-quick.js` — RDE and Quick Links overviews and detail layouts
- `about.css` — About DNSC page design and responsive layouts
- `app.js` — routing, home, archive, search, and interactions
- `about-pages.js` — all 21 redesigned About DNSC pages and interactions
- `about-data.js` — published Facilities gallery categories and photo URLs
- `home.js` — editorial homepage and campaign controls
- `hubs.js` — research, governance, and campus hubs
- `content-data.js` — sanitized content snapshot
- `navigation.js` — official navigation hierarchy and link destinations
- `supplemental.js` — local overviews of pages outside the WordPress snapshot
- `assets/dnsc-main-campus.png` — supplied DNSC campus photo used on the homepage
- `scripts/build_content.py` — snapshot generator
- `scripts/extract_about_data.py` — Facilities gallery data generator
- `scripts/build_card_data.py` — Profile and Program Offerings card data generator
