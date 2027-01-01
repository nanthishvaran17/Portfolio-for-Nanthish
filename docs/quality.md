# Portfolio verification

## Run the checks locally

Use Node 22 and Python 3.12. Run `npm ci`, `npm run build` and `npm start`. In another terminal, install Playwright with `python -m pip install playwright` and `python -m playwright install chromium`. The checks use the local server at port 3000 by default. Use `PORTFOLIO_URL` for another local port.

| Check | What it exercises |
| --- | --- |
| `python tests/smoke.py` | Sitemap, page widths, navigation, project switching, local bookmarks, contact errors with mock responses and recruiter print mode |
| `python tests/quality.py` | Intro playback, landscape pause, release links, QR image, social cards, feed and 404 |
| `python tests/rail.py` | Last-stop rollover, distance reset and pause on chapter selection |
| `python tests/decisions.py` | Journey stops, certificate records, recruiter scenarios, language persistence and opt-in counts |
| `python tests/audit.py` | Canonical URLs, same-site link targets and automated axe rules for the default mobile view of every sitemap page |
| `python tests/explorer.py` | Search, keyboard controls, swipe and responsive project explorer |
| `python tests/certificates.py` | Credential lookup, filters and deep links |
| `python tests/desk.py` | Desk interactions, mock GitHub responses, Tamil and power preferences |
| `python tests/flows.py` | Journey state, copy, skills and recruiter downloads |

The [workflow](../.github/workflows/portfolio.yml) also runs Lighthouse against the local home, work and recruiter pages. Scores appear in the Actions run summary. Weekly and manual runs use `python tests/public_links.py` for deployed sitemap URLs, selected files and public project repositories. Rate limits and access denials produce warnings. A passing run does not verify third-party certificate contents or final email delivery.

## Device checks before sharing

Browser widths and touch emulation cover layout regressions. Log a physical test separately with device, OS, browser, build and result. Leave untested cases open.

| Device | Interaction | Expected result |
| --- | --- | --- |
| Android Chrome | Enable Tamil at 100% and enlarged text. Open the menu and rotate. | Navigation scrolls. Download Resume is easy to tap and the PDF opens. |
| iOS Safari | Play the intro, switch apps, return, open a train stop and use Back. | Playback pauses in the background. The stop and navigation remain usable around the safe area. |
| Android TalkBack or iOS VoiceOver | Navigate an architecture diagram and the credential dialog. | Selection is announced, the dialog closes and focus returns to the trigger. |
| A second phone | Scan the recruiter QR from the first display. | The public profile opens without an account. |

## Evidence and privacy

A release label refers to the linked repository or build. Project illustrations explain a workflow. The learning gallery distinguishes issuer verification links from resume and LinkedIn references. Publish a portrait, achievement photo or quotation only with a confirmed source and permission to publish.

Page counting is disabled by default. Visitors can opt in under Credits & privacy. The choice lasts for the current tab session. Six named sections can send a category to the site's own endpoint. The application writes a category event to hosting logs. It does not create visitor IDs or include form data, query strings or fragments. Counts represent page views, not unique people. Browser privacy signals disable counts. Hosting request logs are separate.
