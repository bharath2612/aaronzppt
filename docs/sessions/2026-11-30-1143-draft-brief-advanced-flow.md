# Draft brief: ready-homes slide moved to the advanced flow

- **Timestamp:** 2026-11-30 11:43 +04
- **Tool and model:** Claude Code, Claude Fable 5.2
- **Branch:** main
- **Start commit:** b53720c. **End commit:** the commit that adds this note.

## Goal

Bring the draft brief's ready-homes slide in line with what the user decided: advanced flow only, AI checks of the cheque against the MOU, buyer kept in the loop.

## What was done

- 2026-11-27 (after the last commit): `diagrams/export-ready-homes-pdf.cjs` was rewritten to lay the two flow pages out in HTML, with "Pay" in `#6CADDF` and plainer wording. The user said "Not yet" to committing it, so it and the rebuilt PDF are still local.
- 2026-11-29: wrote, in chat, a prompt for the user's product codebase (investigate off-plan, read the ready-homes flow, ask questions before coding). Not stored in this repo.
- 2026-11-30: rewrote `#business-model-ready` in `brief-draft/slides.html`: buyer gives two cheques; brokerage uploads the 2% cheque and signed MOU and keeps the cheque; AI checks buyer name, payee and amount; finance partner pays in four stages; buyer gives a manager's cheque on transfer day; finance partner settles. The callout now says both cheques are written to the finance partner. Updated the test to match, rebuilt the draft page and PDF.

## Files changed

`brief-draft/slides.html`, `brief-draft/index.html` (generated), `brief-draft/aaronz-commission-finance-draft.pdf`, `tests/brief-draft.cjs`, `docs/STATUS.md`, `docs/DECISIONS.md`, this note.

## Decisions

See `docs/DECISIONS.md`, 2026-11-29.

## Problems and fixes

None.

## Verification

`npm run export:brief-draft` wrote the page and a 24-page PDF. `npm test` passed all five suites. The slide was checked in the desktop and phone screenshots.

## Follow-up, same day

The user said "Yes, advanced only". Removed the manual flow from `diagrams/export-ready-homes-pdf.cjs`, dropped the "Recommended" tag and the page count, rebuilt `diagrams/aaronz-ready-homes-flows.pdf` (one page, read after the build) and committed both with the 2026-11-27 redesign. `npm test` passed all five suites again. Start commit 1507479; end commit is the one that adds this section.

## Unfinished

- Pricing and credit risk slides still describe off-plan only.
- The brief's wordmark is still indigo.

## Exact next step

Ready-homes commission row, pricing and credit risk in the draft brief, when the user asks.
