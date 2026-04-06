# Canada Lotto Analyzer & Proline – Project Summary

Use this document to brief Grok, ChatGPT, or another AI when asking for prompts or help. It describes what the app is, the folder structure, all features, and tech stack.

---

## What the app is

- **Name:** Canada Lotto Analyzer & Smart Generator  
- **Purpose:**  
  - **Lotto:** Import Canadian lottery draw history (CSV), analyze it, and generate number combinations using many modes (from pure random to AI/ML and “God Mode”).  
  - **Proline:** Sync sports games (with odds), run AI/statistical analysis to find value bets, and generate parlay tickets (including “Sharp” value-only mode with half-Kelly stake).  
- **Disclaimer:** Entertainment only; no guarantee of winnings; uses data the user provides (and optional external odds/AI APIs).

---

## Tech stack

- **Framework:** Next.js (App Router), React, TypeScript  
- **Styling:** Tailwind CSS  
- **State:** Zustand (`store/useAppStore.ts`)  
- **Storage:** Dexie (IndexedDB) for draws and app data  
- **Charts:** Recharts  
- **CSV:** PapaParse  
- **ML (optional):** TensorFlow.js (`@tensorflow/tfjs`) for one AI/ML path  
- **APIs used (optional):**  
  - The Odds API (env: `ODDS_API_KEY`) for Proline odds  
  - Ollama (local) for local AI  
  - Google Gemini (env: `GEMINI_API_KEY` or user-entered key in UI)  
  - OpenAI (env: `OPENAI_API_KEY` or user-entered key in UI)

---

## Folder structure

```
Lotto - Copy/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout, NavBar, metadata
│   ├── page.tsx                  # Home: links to Generate, Analysis, Past Draws, Proline
│   ├── generate/
│   │   └── page.tsx              # Main lotto ticket generator (all modes, AI providers)
│   ├── analysis/
│   │   └── page.tsx              # Frequency/distribution analysis, draw validation
│   ├── past-draws/
│   │   └── page.tsx              # CSV import/export, view/delete draws
│   ├── proline/
│   │   └── page.tsx              # Proline: sync games, odds, AI analysis, parlay generation
│   └── api/
│       ├── odds/route.ts         # Proxy to The Odds API
│       ├── ollama/route.ts       # Check Ollama availability
│       ├── ai/gemini/route.ts    # Gemini API proxy
│       └── ai/openai/route.ts    # OpenAI API proxy
├── components/
│   ├── NavBar.tsx                # Navigation links
│   ├── LotterySelector.tsx       # Dropdown to select lottery (6/49, Lotto Max, etc.)
│   ├── LatestDraws.tsx           # Show latest draws on home
│   └── charts/
│       └── FrequencyBarChart.tsx # Bar chart for number frequencies
├── store/
│   └── useAppStore.ts            # Zustand: selected lottery, last tickets, session keys
├── lib/
│   ├── types.ts                  # LotteryId, LotteryConfig, StoredDraw, FrequencyStats,
│   │                             # GenerationMode, Ticket, ProlineGame, ExpertPick, etc.
│   ├── config.ts                 # LOTTERY_CONFIGS (all Canadian lotteries), COMMON_PAIRS, etc.
│   ├── db.ts                     # Dexie DB: getDraws, getAllDraws, bulkInsertDraws, deleteAllDraws
│   ├── csv.ts                    # parseDrawsCsv, normalizeDrawRecord, exportDrawsToCsv
│   ├── analysis.ts               # computeFrequencies, computeDistributions, computePairsTriplets
│   ├── random.ts                 # getRandomInt, chooseWeightedIndex, shuffle, getRandomRange
│   ├── betTracking.ts            # Proline: bet tracking, calibration by odds bucket
│   └── generator/                # All lotto and Proline generators
│       ├── common.ts             # checkConstraints, computeTicketStats, ticketKey, getModeLabel,
│       │                          # positional filters, sum/odd-even/low-high, maxRecentOverlap
│       ├── pure.ts               # Pure random (crypto RNG)
│       ├── weighted.ts           # Weighted hot/cold/mix
│       ├── balanced.ts           # Balanced odd/even, low/high
│       ├── delta.ts              # Delta method (gaps between numbers)
│       ├── custom.ts             # Custom fixed picks
│       ├── maxCoverage.ts        # Max jackpot coverage
│       ├── bestShot.ts           # Hot+cold mix, common pairs, overdue bias, diversity (used by God Mode)
│       ├── godMode.ts            # God Mode: Best Shot + strict filters + scoring (overlap with history)
│       ├── bestPractice.ts       # Unbiased random, exclude past jackpots, diversity, avoid top pair
│       ├── antiCrowd.ts          # Anti-crowd: underplayed numbers, high bias, overlap with all history
│       ├── winningPattern.ts     # Winning Pattern: overdue, frequent pairs, multi-layer pattern
│       ├── advancedStatistical.ts # (if present) Advanced statistical generation
│       ├── aiML.ts               # TensorFlow.js-based ML training/prediction (needs 2000+ draws)
│       ├── aiML-ollama.ts        # Ollama prompt + parse (full history, hot/cold/overdue/pairs)
│       ├── aiML-ollama-wrapper.ts # Async wrapper for Ollama
│       ├── aiML-gemini.ts        # Gemini API prompt + parse
│       ├── aiML-openai.ts        # OpenAI API prompt + parse
│       ├── aiML-wrapper.ts       # Chooses Ollama/Gemini/OpenAI/TensorFlow
│       ├── aiExpert.ts           # (if used) AI Expert logic
│       ├── drawValidator.ts      # validateDraws, analyzeSampleDraws (anomaly detection)
│       ├── enhancedDiversity.ts  # Diversity scoring
│       ├── prolineAIOllama.ts    # Proline: Ollama analysis (true prob, value)
│       ├── prolineGemini.ts      # Proline: Gemini analysis
│       ├── prolineOpenAI.ts      # Proline: OpenAI analysis
│       ├── prolineExpert.ts      # Proline: Expert scoring (EV, form)
│       ├── prolineAdvancedAI.ts  # Proline: Advanced AI analytics
│       ├── prolineML.ts          # Proline: ML model
│       └── prolineML-wrapper.ts  # Proline ML wrapper
├── scripts/
│   └── test-odds-api.js          # Test The Odds API key
├── package.json
├── PROJECT-SUMMARY.md            # This file
└── (env: .env / .env.local for ODDS_API_KEY, GEMINI_API_KEY, OPENAI_API_KEY)
```

---

## Supported lotteries (lib/config.ts)

- **Main:** Lotto 6/49, Lotto Max (7/50), Daily Grand, Lottario, Ontario 49, BC/49, Québec 49, Western 6/49  
- **Ontario:** Daily Keno, Pick-2/3/4, Poker Lotto, Lightning Lotto, Wheel of Fortune Lotto  
- **Custom:** User-defined mainCount, maxNumber, bonus, etc.

---

## Lotto features (Generate page)

- **Data:** Draws loaded from Past Draws (CSV import). Stored in IndexedDB per lottery.  
- **Modes (GenerationMode):**  
  - **godMode** (default) – Strict: hot+cold mix (≥1 hot, ≥1 cold, 4+ total in God Mode), overdue bias, common pairs, positional filters, overlap with full history.  
  - **bestShot** – Same engine as God Mode but different constraints; requires 1 hot + 1 cold when stats exist.  
  - **winningPattern** – Overdue numbers, frequent pairs, pattern-based.  
  - **advancedStatistical** – Statistical model.  
  - **aiML** – AI/ML: user picks provider (Ollama / Gemini / OpenAI); prompt uses full history, hot/cold, overdue, pairs; can fallback to Advanced Statistical.  
  - **balanced** – Odd/even and low/high balance.  
  - **maxCoverage** – Max jackpot coverage.  
  - **weightedHot / weightedCold / weightedMix** – Weighted by frequency.  
  - **antiCrowd** – Underplayed numbers, overlap checked vs all history.  
  - **bestPractice** – Unbiased random, exclude past jackpot combos, diversity, avoid most common pair in history.  
  - **pure** – Pure random (crypto).  
  - **delta** – Delta method.  
  - **custom** – Custom fixed picks.  
- **Constraints (optional):** Quantity, min/max sum, exclude numbers, fixed numbers, avoid consecutive, balanced odd/even, low/high, include common pair (6/49), max overlap with last 3 draws, neighbor number, positional filters, strictness.  
- **UI:** Mode dropdown, quantity, optional constraints, “Analysis applied” banner for God Mode/Best Shot, per-ticket hot/cold/satisfied filters, quick copy list.

---

## Analysis page

- **Input:** All draws for selected lottery (from DB).  
- **Features:** Frequency stats (computeFrequencies), distributions (computeDistributions), pairs/triplets (computePairsTriplets), draw validation (validateDraws, analyzeSampleDraws), frequency bar chart.  
- **Output:** Charts and stats to understand history (no generation).

---

## Past Draws page

- **Import:** CSV upload; parse with PapaParse; validate and normalize per lottery config; bulk insert (optional replace).  
- **Export:** Export current lottery’s draws to CSV.  
- **View:** Show last N draws (20/50/100/200/500/All).  
- **Delete:** Clear all draws for selected lottery.

---

## Proline page (sports betting)

- **Sync:** Fetch upcoming games (and odds) from The Odds API (via `/api/odds`). Merge with manual games; prefer Odds API odds when match found.  
- **Games:** Display games with home/away, odds (home/draw/away), sport, date/time; optional home/away record (e.g. from ESPN).  
- **Analysis:** Run AI (Ollama / Gemini / OpenAI) or expert/ML to estimate true probability and EV; “All Picks by EV” list.  
- **Modes:**  
  - **Sharp** – Only legs with EV ≥ 3%; 2–3 legs; half-Kelly suggested stake per ticket; requires ≥2 games with ≥3% EV.  
  - **God Mode** – Min 2% EV, Pinnacle-aligned, cross-sport, calibration-weighted.  
  - **Ultimate AI** – AI analytics, edge %, Kelly.  
  - **AI/ML** – AI provider choice, parlay generation.  
  - **Advanced Statistical / Advanced AI / Standard** – Other strategies.  
- **Tickets:** Generate parlay tickets; show EV, confidence, factors; for Sharp, show “Stake: X%” (half-Kelly).  
- **Bet tracking:** Track results for calibration by odds bucket (lib/betTracking.ts).

---

## Proline types (lib/types.ts)

- **ProlineGame:** id, sport, match, homeTeam, awayTeam, odds (home, draw?, away), date, time, isOptimal?, homeRecord?, awayRecord?.  
- **ExpertPick:** match, pick, team, odd, sport, confidence, factors, expectedValue, gameDate?.  
- **ExpertTicket:** id, type, selections, totalOdds, confidenceScore, expectedROI, riskLevel, kellySuggestedStake?, etc.

---

## Environment / API keys

- **ODDS_API_KEY** – The Odds API (the-odds-api.com); used in Proline sync.  
- **GEMINI_API_KEY** – Optional; can also be entered in UI for Lotto AI and Proline.  
- **OPENAI_API_KEY** – Optional; can also be entered in UI.  
- **Ollama** – No key; local server; checked via `/api/ollama`.

---

## Design decisions (for prompt context)

- **All modes use full history** – No cap (no “last 20/50/4500”); God Mode, Best Shot, AI prompts, Winning Pattern, Anti-Crowd all use full draw history.  
- **Default lotto mode is God Mode** – So first-time generation uses analytics (hot/cold, overdue, overlap with history).  
- **Best Shot / God Mode** – Require at least 1 hot and 1 cold per ticket when stats exist; God Mode requires 4+ from hot/cold; overdue set gets extra weight.  
- **Sharp (Proline)** – Value-only; no filler legs; half-Kelly on each ticket; copy emphasizes “we find the edge.”  
- **Best Practice (Lotto)** – Uses full history to exclude past jackpots, diversify, and avoid the single most common pair; positioned as “you can’t do this by hand.”

---

## How to use this with Grok / ChatGPT

- **Copy this entire file** (or the sections you need) into the chat.  
- **Then ask** for:  
  - “Suggest prompts to add [feature X].”  
  - “Generate a PRD for [paywall / auth / new mode].”  
  - “Write step-by-step tasks to implement [Y].”  
  - “Explain how [file or module] works and suggest improvements.”  
- **Refer to** file paths (e.g. `app/generate/page.tsx`, `lib/generator/bestShot.ts`) and mode names (e.g. `godMode`, `sharp`) so the AI can give concrete prompts or code.

---

*Last summarized from the codebase for use as a single source of truth when briefing other AIs.*
