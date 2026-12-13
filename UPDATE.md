# Quarterly updates

Edit only the relevant files in `src/data/`. Use the approved public resume for career facts and citations. Preserve the dates and wording of historical writing.

| Change | File |
| --- | --- |
| Name, headline, location, portrait or highlights | `profile.ts` |
| Email, website, social links or PDF path | `links.ts` |
| Roles, accomplishments and earlier work | `experience.ts` |
| Education, honors and capabilities | `education.ts`, `stack.ts` |
| Accepted papers in display order | `publications.ts` |
| Projects and the Eval Evidence summary | `projects.ts` |
| Terminal-Bench digest, counts and companion links | `benchmark-audit.ts` |

The home page and CV share these records. Featured jobs use the first bullet on the home page. Paper counts come from the publication list. Leave an unknown byline or code URL out. Separate verified author names with ` · ` in publication order. Add `hasDigest: true` only with a matching entry in `research.ts`.

For editorial changes, use `notes.ts` for essays and their topic assignments, `artifacts.ts` for source material, `walkthrough.ts` for the example and `diagrams/` for figure content. Chinese copy lives in `overview.ts` and `zh-research.ts`. Check translated summaries when facts change.

## Quarterly audit check

- Compare the [companion site](https://benchmarkaudit.org/) and poster with camera-ready snapshot `3c5be84efd707da8` (checked 13 Dec 2026). The frozen record covers 1,081 PRs, 639 scored tasks and 28,801 trials. Of 125 tasks with no honest pass, 79 were candidates, 23 uncertified, 14 broken oracle, 8 infrastructure-limited and 1 confirmed bypass. Keep the November 2026 reward-key correction separate from these counts.
- Recheck the [Eval Evidence](https://benchmarkaudit.org/eval-evidence/) snapshot date (2026-10-21), software versions and links in `projects.ts` and `benchmark-audit.ts`. The privacy scan permits only the approved audit URLs and benchmark name in `benchmark-audit.ts`.

## Resume PDF

Review the public PDF for phone numbers, home addresses, QR codes and private metadata before adding it. The text scanner cannot inspect PDF contents. Place it at `public/resume/Edward-Lue-Chee-Lip-Resume-2027.pdf` and rebuild. The header and CV show **Resume (PDF)** only when this file exists. The build checks the PDF signature and links. To rename it, change `resumePath` in `links.ts` and move the file to match.

## Verify

Run `npm install && npm run check` with Node 22.23.4 or newer. Compare the rendered CV with the approved source, including capitalization, author order and external URLs. The link check validates local destinations only.

Run `npm run check:visual -- screenshots` with Chrome installed to review home and CV at desktop and mobile widths in both themes. Set `CHROME_PATH` for a custom browser executable.
