# Brief: ready homes switch

- **Timestamp:** 2026-11-30 14:14 +04
- **Tool and model:** Claude Code, Claude Opus 5.5 (the session switched from Claude Fable 5.2 before this task)
- **Branch:** main
- **Start commit:** b6a3e2e. **End commit:** the commit that adds this note.

## Goal

Show the full market, off-plan and ready homes, in the brief's market section, behind a settings switch, with a separate ready-home commission rate.

## What was done

- Ready sales figures: Dubai 2025 and 2026 from the local DLD transaction export (`~/Downloads/DLD-export-2026-11-11`, transaction group Sales, ready rows); Abu Dhabi 2025 and 2026 from the ADREC sales CSV (`~/Downloads/Abu Dhabi/recent_sales.csv`, ready rows); RAK completed sales 2025 and 2026 (already in the deck); Sharjah 2024 as sales less off-plan. Nothing outside this repo was changed.
- `brief/index.html`: ready values as data attributes on the commission cells and totals; the four market slides' smaller cards carry their ready-on text; source lines, the commission lede and notes have ready-on text.
- `brief/settings.js`: "Include ready homes" switch and "Average ready-home commission" select (both saved per browser); the PDF button downloads the site file only when both are at default.
- `brief/brief.css`: dimmed style for the disabled select; `?v=` hash updated.
- `tests/brief.cjs`: the estimate switch is now found by its input; new checks for the ready switch (cards, totals, every cell, headline, footer title, rate change, estimates, and switching back).
- Re-exported the brief PDF, rebuilt the draft page and PDF.

## Decisions

See `docs/DECISIONS.md`, 2026-11-30.

## Problems and fixes

- The test's `innerText` returned hidden text on slides not on screen; it now strips hidden nodes.
- The footer title (from `assets/presentation.js`, shared by other decks) read the hidden "off-plan" word; the word is now set by the settings script instead, so the shared file was not changed.
- With ready homes and estimates both on, the commission source ran into the Total row; the ready line was shortened.

## Verification

`npm test` passed all five suites. Screenshots checked for the market and commission slides with the switch on.

## Follow-up: on by default

The user said "Turn it on". `brief/settings.js` now defaults to ready homes on, and the PDF button downloads the site file when ready homes are on. `tests/brief.cjs` checks the default (AED 40.4B) and runs the earlier off-plan checks with ready homes switched off. Re-exported the brief and draft PDFs, read the brief PDF, and `npm test` passed all five suites. Start commit b1a9bcf.

## Unfinished

- The market bars still show one total per year; a per-year split would need the DLD database for 2020 to 2024.
- The investor and Imtiaz decks' market slides are unchanged.

## Exact next step

Whatever the user asks next; candidates are a per-year split in the bars and ready homes on the investor deck's market slide.
