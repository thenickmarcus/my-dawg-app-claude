# Changelog (Claude development repository)

## DAWG art, second version (feature/dawg-ai-mascot, awaiting approval)

- Homepage DAWG replaced with the realistic artwork Nick supplied.
- Talk to DAWG now changes his expression to match the topic: confident, focused, encouraging or excited.
- Nike marks removed from the sneakers in the web image. The sneaker shape itself still resembles an Air Jordan 1 and the watch resembles an Apple Watch. Replace both before a paid release.
- `concept/full-body.jpg`, `concept/turnaround.jpg` and `model/dawg.glb` still show the first version.
- Conversations are still sample lines, not live AI.

## feature/dawg-ai-mascot, December 24, 2026. Concept, waiting for approval
- Base: ChatGPT v1.9.0 `index.html` (its commit fa02f94), copied for reference. ChatGPT's repository was only read.
- DAWG added to the Home hero with a "Talk to DAWG" preview. Sample lines only, clearly labeled. No AI, no accounts, no data sent.
- `index.html` differs from ChatGPT's by two added lines that load `dawg/dawg.css` and `dawg/dawg.js`. Between 701 and 1340 px wide, the headline is smaller and the "Tell your DAWG" button moves down so DAWG does not cover them.
- Concept art, transparent character, 3D model and `dawg/ARCHITECTURE.md`. Made with free software; no paid services used.

## December 23, 2026
- Added STATUS.md so both developers can see the current state. No app files changed.

## v1.8.1, December 23, 2026. Approved for this repository, not released to production
### Fixed (audit items 1 to 5)
- **Number boxes:** the rest of them, including weekly targets and food amounts. A player who types 3 training days now gets 3.
- **Sample body numbers:** new players start with blank measurements and no jersey number. Players who never changed the sample numbers have them cleared. Numbers a player entered stay.
- **Results count:** Drill Architect and Pressure Lab results now count in weekly totals, charts, challenges and the scorecard, including results saved before this fix.
- **Two tabs:** each tab takes in what the other saved, so nothing is erased.
- **Damaged records:** good entries are kept, sample goals never replace them, and the player is told and can save the damaged copy.
- The microphone button has a name for screen readers.
- 6 new automated tests, 82 in total.

## v1.8.0, December 23, 2026. Approved for this repository, not released to production
Built on production v1.7.1. Home and the bottom bar are unchanged.

### Added
- **Planner:** week and month calendar, repeating plans, overlap warnings, tasks with three priority levels and five kinds (School, Basketball, Work, Life, Career skills), "Find time", and hours by kind.
- **My Scorecard:** starting rank, F to Elite rank, weekly score, medals and Championship Cup, monthly trophy.
- Two menu entries for these pages. Final placement belongs to the product owner and ChatGPT.
- Both are included in backup and restore. 15 new automated tests, 76 in total.

### Fixed
- Number boxes in Drill Architect, Pressure Lab goals, Weekly Plan, Combine Lab and SMART Goals can be cleared and typed into.
- Shuttle diagrams show every cone.
- The test alert no longer tells the player to lock the phone (test version only).

## Baseline, December 23, 2026
- Started as an exact copy of production, with its full history (commit 33aea74).
