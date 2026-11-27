# DNSC website accessibility audit — first pass

**Site:** https://dnsc.edu.ph/  
**Reviewed:** 25 November 2026 (Philippine time)  
**Target:** WCAG 2.2 Level AA  
**Pages sampled:** [Home](https://dnsc.edu.ph/), [Program Offerings](https://dnsc.edu.ph/program-offerings/), [Admission Requirements](https://dnsc.edu.ph/admission-requirements/), [Academic Calendar](https://dnsc.edu.ph/academic-calendar-2/), and [Downloads](https://dnsc.edu.ph/downloads/).

## Method and limits

This review combines live browser inspection of the homepage and sampled pages with the site's content. The [Appendix B and C sheet](https://docs.google.com/spreadsheets/d/1O7wyVZfbiSzMIUcauTeefoibvtgrT6HRjA4W09zVGqU/edit) contains Yes/No answers and short remarks for all checklist items. The sheet calculates **Appendix B: 58.67% (Failed)** and **Appendix C: 62.32% (Noncompliant)**. No automated axe scan, full keyboard-only pass, screen-reader pass, or mobile reflow inspection has been completed. This report does **not** certify WCAG conformance.

## Observed findings

| ID | Priority | Page and evidence | Accessibility concern / WCAG mapping | Recommended change |
| --- | --- | --- | --- | --- |
| A01 | High | [Home](https://dnsc.edu.ph/) has no H1 and the HTML title is “Main new - Davao del Norte State College.” [Academic Calendar](https://dnsc.edu.ph/academic-calendar-2/) has no H1; [Admission Requirements](https://dnsc.edu.ph/admission-requirements/) starts at H2. | Weak page identification and heading structure: **2.4.2 Page Titled (A)** and **1.3.1 Info and Relationships (A)**. | Give each page a descriptive title and one H1; use headings in logical order. |
| A02 | High | [Home](https://dnsc.edu.ph/) has image alternatives such as “dnsc vision statement” and “BANNER LAY-OUT.” [Organizational Chart](https://dnsc.edu.ph/organizational-chart/) exposes the chart only as an image labelled “DNSC College Organizational Chart.” | Those labels do not supply the information shown in the images: **1.1.1 Non-text Content (A)**; potentially **1.4.5 Images of Text (AA)**. | Put the vision, mission, goals, and chart relationships in HTML text; keep alt text equivalent to any remaining informative images. |
| A03 | High | [Program Offerings](https://dnsc.edu.ph/program-offerings/) uses a clickable `<div class="program-header" onclick="toggleCard(this)">` for program accordions. The homepage cookie notice uses clickable `<div>` elements for close and “I Agree.” | These controls have no native keyboard or button semantics: **2.1.1 Keyboard (A)** and **4.1.2 Name, Role, Value (A)**. | Use real buttons with accessible names and expanded state. |
| A04 | High | The visible footer email `president@dnsc.edu.ph` links to `mailto:contact@mysite.com`; the visible phone number links to `tel:123-456-7890`. | Activating the links reaches the wrong destination. | Correct the actual `mailto:` and `tel:` targets on the shared footer. |
| A05 | Medium | [Home](https://dnsc.edu.ph/) has three “See More” links with no destination-specific accessible name. The news “Read More” links **do** have descriptive ARIA labels. | The “See More” link purpose is unclear: **2.4.4 Link Purpose (In Context) (A)**. | Label them “See more news,” “See more announcements,” and “See more features.” |
| A06 | Medium | [Academic Calendar](https://dnsc.edu.ph/academic-calendar-2/) search uses a placeholder without an associated label. The [Client Feedback](https://dnsc.edu.ph/clientfeedback/) Google Form iframe has an empty `title`. | Controls and embedded content need accessible names: **3.3.2 Labels or Instructions (A)** and **4.1.2 Name, Role, Value (A)**. | Add a visible search label and a descriptive iframe title. |
| A07 | Medium | At a 1280 px viewport, the homepage document was 1315 px wide and displayed horizontal scrolling. | Possible **1.4.10 Reflow (AA)** concern; a 320 CSS px test is still needed for a formal result. | Remove fixed-width overflow and test at narrow viewports and 400% zoom. |

## Checks still required for a full audit

1. **Keyboard:** Tab through the hiring popup, search, nested menus, carousel, program accordions, admission tabs, and calendar. Check focus order, visible focus, Escape behavior, and keyboard traps. Relevant criteria include 2.1.1, 2.1.2, 2.4.3, 2.4.7, and 2.4.11.
2. **Screen reader and markup:** Inspect page titles, language, landmarks, heading order, control names/states, image alt text, accordion semantics, status announcements, and calendar table relationships. Relevant criteria include 1.1.1, 1.3.1, 2.4.2, 2.4.6, 4.1.2, and 4.1.3.
3. **Visual:** Measure text and control contrast; test 200% and 400% zoom, narrow viewport reflow, text spacing, and target sizes. Relevant criteria include 1.4.3, 1.4.4, 1.4.10, 1.4.11, 1.4.12, and 2.5.8.
4. **Motion and media:** Check carousel pause controls, reduced-motion preference, video captions/transcripts, and any autoplay. Relevant criteria include 1.2.2, 2.2.2, and 2.3.3.
5. **Linked material:** Sample prospectus PDFs, Google documents, downloadable forms, and the online application separately. Their accessibility cannot be inferred from the main site.

## Next step

Use the sheet's results as the project's checklist baseline. A full WCAG conformance claim would still require a broader keyboard and screen-reader pass, narrow viewport inspection, and testing of linked documents and systems.

**Reference:** [W3C WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/).
