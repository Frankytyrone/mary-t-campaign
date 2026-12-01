# Handover for the next AI agent (or developer)

**Read this first.** It tells you what exists, how it's built and what's still open. When you finish a piece of work, **update this file**: add a dated entry under "Change log" and change "Current state" and "Open items". Write it so the agent after you can pick up without asking. Ask that agent to do the same.

> This repository is **public**. Never commit the password, the Google Sheet read key or write token, voter or volunteer personal data, or unencrypted strategy (vote analysis, targets, rival assessments). All strategy content lives only inside the encrypted `index.html`.

## What this project is

Campaign tools for **Mary T Sweeney** (Aontú), standing for Donegal County Council in the **Letterkenny local electoral area** (7 seats; next local elections expected May 2029). The owner is Frank (GitHub `Frankytyrone`), a friend who volunteers on her campaign.

| Path | What it is | Audience |
|---|---|---|
| `/index.html` | **Campaign room**, password-encrypted (AES-256-GCM, PBKDF2-SHA256 with 600k iterations, decrypted in the browser). Single file, about 300 KB. | Mary T and core team |
| `/canvass/` | **Mary T Canvass** PWA: door-to-door street tallies (doors, supporter, leaning, undecided, against, No. 2 pledges, issues), works offline, shares CSV or posts to the sheet. No vote figures or strategy. | Canvassers |
| `/tally/` | **Count Day Tally** PWA: count-day first-preference tally per ballot box (tap per ballot or type totals), plus 2nd-preference transfer samples. Candidate list editable in Settings (default: 2024 Letterkenny ballot). | Tally volunteers |
| `/backend/Code.gs` | Google Apps Script web app: `doPost` (token `t`) appends rows to the tabs "Canvass sessions", "Contact requests", "Box tallies", "Transfer samples" and "Office log", with de-duplication by id. `doGet?key=&what=` returns JSON for the campaign room. | Owner sets up once |
| `/backend/SETUP.md` | Step-by-step sheet setup for a non-technical user. | Owner |

Hosting is GitHub Pages from `main` at the root: `https://frankytyrone.github.io/mary-t-campaign/`. The same encrypted page is also published as a claude.ai artifact ("Mary T 2029 Campaign Room"). The owner decided the AI assistant should be removed, so it's gone; there is a Q&A accordion instead.

## Where the source is

The encrypted page is **built**, not hand-edited. Its source (HTML template, data bundle, count simulator, lock script, research notes, CSVs) is in Frank's **private working copy**, `mary-t-sweeney-election-analysis.zip`, which is not in this repo. Ask Frank for it. Inside it:

- `site/index.html.tpl`: the page template; the placeholder `__BUNDLE__` is replaced by `site/bundle.json` (with `<` escaped as `<`).
- `site/stv.js`: the PR-STV count simulator (also inlined in the page). Validated: replaying 2024 gives Coyle 1,280 v Sweeney 1,163 at the final stage (actual 1,266 v 1,150), with the same 7 elected.
- `site/lock.py` + `site/salt.bin`: `python3 site/lock.py index.html "<password>" out.html`. The fixed salt keeps "Remember on this device" working across releases while the password stays the same.
- `data/`: verified CSVs (2019/2024 council counts, 2024 box-by-box tally, Dáil 2020/2024, census by ED, polling stations); `docs/SOURCES.md` records where each came from.
- `research/facebook_12m.md`: 12 months of Mary T's public Facebook posts (710 posts, aggregates only, no commenter names).
- `apps/`: sources for the two PWAs and the backend.

The **password is never written down in any file.** Get it from Frank.

## How to build and release

1. Edit `site/index.html.tpl` (and/or `site/bundle.json`).
2. Build: replace `__BUNDLE__` with the bundle JSON → `index.html`, then extract the last `<script>` and run `node --check` on it.
3. Test in headless Chrome (Playwright): open every hash route (`#home #road #win #faq #count #office #about #issues #competition #returns #votes`) and check there are no page errors.
4. Lock: `python3 site/lock.py site/index.html "<password>" <repo>/index.html`.
5. Commit and push to `main`. Pages updates in a minute or two.
6. Optionally republish the claude.ai artifact with the same locked file.

## Current state (1 Dec 2026)

- Campaign room sections: **Home**, **Win plan** (The road to a seat with odds; Win simulator with draggable polling-place bars, live odds and confetti; Route to victory; campaign comparison; budget), **Canvass** (returns, from files or the sheet), **Count day** (live tallies, projection, tally-error re-runs, transfer samples, official-count override), **Votes**, **Competition**, **Issues & people** (12-month Facebook analysis, census), **Office** (spending, donations, posters, volunteers, casework; local storage plus backup to the sheet), **Q&A** (20 questions), **About & data** (Connect apps, downloads, evidence, help). Every section has source links.
- Both apps tested end to end in headless Chrome (tally → paste or file → Count day page).
- GitHub Pages is on (main / root).
- The Google Sheet "Mary T campaign data" and its Apps Script web app ("Mary T campaign sync", Execute as owner, access Anyone) are deployed in the owner's Google account. The web app address, write token and read key are built into the encrypted campaign room, so it connects automatically. They are never written in this repo; the live script holds them in a `DEFAULTS` constant (Script properties override it).
- End-to-end test passed on 1 Dec 2026: POST with token → row in "Box tallies" → GET with key returned it. The test row was then deleted.

## Open items and ideas

- Box-by-box tallies for 2019 council and 2020 Dáil in Letterkenny were not found publicly. If anyone has the paper tally sheets, add them.
- The 2029 candidate list: update the tally app's defaults (Settings, or the `cands` link parameter) once nominations close.
- Odds on the Road page are fixed numbers from 4,000 re-runs (σ≈15% per candidate). The Win simulator computes live odds with 300 re-runs.
- Possible next features: a QR code for volunteer links; a printable leaflet-drop map by polling place; a polling-day reminder list for people who *asked* to be reminded (with consent only; never record voting intention).

## Ground rules followed so far (please keep them)

- Be 100% honest: every figure is sourced; estimates are labelled as estimates.
- Record no voter's name, address or opinion. Canvass data are street totals. Contact details are kept only when the person asks and agrees.
- Don't profile or scrape private individuals' personal accounts. Rivals are compared only on the public election record.
- Don't speculate about anyone's motives or internal party matters.

## Change log

- **2026-12-01**: First release: encrypted campaign room, canvass and tally PWAs, Apps Script backend. Removed the Mary T v Rebecca McDaid comparison panel (the chart of Aontú vote shares stays). Added the Road to a seat (odds, what wins, getting known, new voters, unowned local issues, timeline), the Q&A accordion, and live odds in the Win simulator. Removed the AI assistant. Password changed at the owner's request (twice; now a long passphrase). GitHub Pages switched on; Google Sheet and sync script created, deployed and tested.
