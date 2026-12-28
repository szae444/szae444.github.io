# Portfolio design reference

Reviewed December 2026: [Bryllim](https://bryllim.com/), [Bryl Minimal Design](https://github.com/bryllim/bryl-minimal-design), [Topeh Creates](https://topehcreates.com/), and the two latest Bryllim screenshots in `Pictures/Screenshots`.

## Direction

Bryllim supplies the narrow navigation rail, portrait beside the introduction, quiet dividers, compact evidence rows, pixel headings, and consistent interior page rhythm. Topeh contributes larger editorial type, a small technical status line, an orbital graphic, and more expressive motion. The result is adapted to Sebastian's own portrait, projects, social marks, copy, and verified links.

The homepage uses a dark monograph layout with featured project content, a status line, GitHub activity snapshot, and an orbital section. Motion uses short entrances and hover changes, with a reduced motion path. Interior pages share one shell while varying their content density.

## Page map

| Route | Content |
| --- | --- |
| `/` | Portrait, bio, proof points, project and writing previews, activity, contact |
| `/projects/` | Featured projects and project detail interactions |
| `/experience/` | Chronological work and study |
| `/stack/` | Technologies by work area |
| `/blog/` | Dated build notes and article view |
| `/shop/` | Public source repositories, labeled as a source shelf |
| `/gear/` | Project testing surfaces and tools |
| `/resources/` | Useful resources |
| `/certifications/` | Hackathon milestones; legacy URL retained |
| `/recommendations/` | Public proof of work; legacy URL retained |
| `/affiliations/` | Communities and affiliations |
| `/collabs/` | Collaboration context and inquiry |
| `/consulting/` | Engineering focus and inquiry |
| `/presentation/` | Portfolio presentation |

## Content rules

Project claims should point to public work when available. Private repositories are described without dead source links. The site does not present invented testimonials, certificates, partnerships, viewer counts, or chat presence. The project guide is a fixed portfolio FAQ. The GitHub heatmap is a dated snapshot, not live activity.

## Project and logo imagery, December 28

Project cards use screenshots captured at a 440 × 956 CSS viewport and 3× device scale, matching the iPhone 18 Pro Max reference size. The live websites were captured at their public opening routes. Arete and Diamond 16 were captured from clean local builds of their public repositories. EDGAR-Sentinel and Foreman open directly into product interfaces, so their images are labeled as opening screens. Tantiya has no deployed landing page; its existing interface image is explicitly labeled as a preview. All project cards have a visual, with no invented landing screens.

Stack logos are stored locally in `public/brands/` from Devicon and Simple Icons where those tools have recognizable marks. Methods without a brand use short letter marks. EskwelaGo, Uno Headwear, Attitude Design Studio, and AppBuildersPH marks came from their public project sites; the National University wordmark came from Wikimedia Commons. The szae.dev mark is an original site monogram. The collabs page uses only EskwelaGo, Uno Headwear, and Attitude Design Studio, paired with a dotted map generated from public world geography.

The project gallery keeps the screenshots inside a restrained phone frame and the descriptions outside it. The collabs page follows the latest reference screenshot's logo grid and map structure while using Sebastian's own collaborators and Philippines context. Reviewed at 440 and 1440 CSS pixels; the browser smoke script checks 13 project images, 14 routes, four viewport widths, and the existing navigation interactions.

## Cursor orb, December 28

The newest reference screenshot shows a hollow dotted sphere with brighter dots at the upper left, a ring of calibration ticks, two eye clusters, and a red rim marker. The homepage's local AI interlude now uses an original procedural canvas treatment of that geometry. The dots, eyes, and marker ease toward a fine pointer; the page link itself remains stationary and usable. The canvas draws only while visible and settles after pointer motion, with no extra animation package. A CSS dotted ring stays behind it as a no-JavaScript fallback. Touch and reduced-motion users see the static composition. This follows [MDN's pointer event guidance](https://developer.mozilla.org/en-US/docs/Web/API/Element/pointermove_event) and [W3C's reduced-motion technique](https://www.w3.org/WAI/WCAG21/Techniques/client-side-script/SCR40).

## Portfolio redesign

The audit covered all 14 routes at 440 and 1440 CSS pixels. The homepage led visitors through overlapping proof and promotion sections before reaching the work. The project index showed 13 full-width cards and measured roughly 9,200 pixels tall at 440 pixels wide.

The homepage now opens with Sebastian's focus on local software, the cursor orb, and direct links to the work and email. Selected work pairs a student platform, an inspection system, and a client storefront. The full gallery uses paired columns on desktop and puts the image beside the project details on phones. Screenshots open at their original size. Interior pages share wider alignment, larger headings, and grouped navigation with a visible current page. Writing, experience, resource directories, and the collaboration form retain layouts suited to their content.
