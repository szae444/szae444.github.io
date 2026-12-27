# Bryl site design review

Reference: [bryllim.com](https://bryllim.com/) and its [public design skill](https://github.com/bryllim/bryl-minimal-design/blob/main/SKILL.md), reviewed December 2026.

## Shared system

- A fixed, narrow sidebar holds page navigation, small utility controls, theme choices, and contact. Content occupies a restrained reading column.
- White and near-black themes use the same semantic gray ramp. Emphasis comes from ink inversion, type, spacing, and image treatment rather than an accent color.
- Geist carries body text, Geist Mono carries small technical labels, Geist Pixel Square carries short display titles and numbered section headings, and Source Serif 4 is reserved for longer reading.
- Sections have generous vertical space and one-pixel dividers. Cards use soft borders, rounded corners, and subtle shadows. Tiny halftone fields appear selectively.
- Motion is short and eased: a staggered entrance, small hover lifts, and a slow status pulse. Reduced-motion preference removes these effects.

## Page patterns

| Reference page | Observed structure | Portfolio adaptation |
| --- | --- | --- |
| [Home](https://bryllim.com/) | Portrait and concise biography, social links, proof points, then numbered previews linking to deeper pages. | Sebastian portrait, truthful summary and results, project previews, experience, stack, about, contact. |
| [Projects](https://bryllim.com/projects) | A short pixel title and introduction, then image-led project cards with compact labels and external links. | Featured products receive image cards and expandable case details; smaller work stays in a ruled list. |
| [Experience](https://bryllim.com/experience) | A title followed by detailed, chronological role entries. | Verified roles and education from the portfolio content file. |
| [Stack](https://bryllim.com/stack) | Technologies grouped by discipline as compact tags. | Tools used by the portfolio's actual projects, grouped by work area. |
| [Blog](https://bryllim.com/blog) and [post](https://bryllim.com/posts/when-people-call-your-app-too-simple) | A dated reading list opens into a narrow, serif long-form article. | No blog route until Sebastian has posts to publish. |
| [Shop](https://bryllim.com/shop), [Gear](https://bryllim.com/gear), [Resources](https://bryllim.com/resources) | The same title, introduction, and category rhythm supports product and directory lists. | Not added without portfolio content for those categories. |
| [Certifications](https://bryllim.com/certifications), [Recommendations](https://bryllim.com/recommendations), [Affiliations](https://bryllim.com/affiliations) | Credentials, attributed quotations, and organizations use consistent card or list patterns. | Not added without verifiable personal entries. |
| [Collabs](https://bryllim.com/collabs) and [Consulting](https://bryllim.com/consulting) | Service descriptions lead to a detailed inquiry form. | The current portfolio keeps a direct email contact rather than implying services or pricing. |

## Implementation boundaries

The site borrows the reference's layout principles and component rhythm. It uses Sebastian's own portrait, copy, projects, metrics, and links. It does not use Bryl's assets, biography, claims, or interactive games.

## Second design pass

The initial adaptation had the reference's basic sidebar and routes but repeated the same quiet card treatment across the whole site. The new layer gives the home page a featured product spread, uses a warmer paper and copper palette tied to the portfolio's Philippine product imagery, strengthens the portrait and typography, and makes selected results, project previews, experience, and stack visually distinct. The sidebar now carries a compact current-focus note. The four existing routes retain one navigation and type system, while each page has content-specific density.

## Combined direction, December 28

The two latest screenshots in `Pictures/Screenshots` show Bryl's dark homepage with a narrow navigation rail, a grayscale portrait beside the introduction, fine dividers, and compact proof rows. [Topeh Creates](https://topehcreates.com/) adds a more technical frame: tiny status labels, subtle grid marks, a dark canvas, and a small signal color. The portfolio now combines those ideas in a side-by-side hero, a status line, restrained red and green indicators, monochrome portrait treatment, and the existing project-led content. Sebastian's actual project screenshots and data remain the evidence throughout. The menu stays short because the portfolio has four real page routes.
