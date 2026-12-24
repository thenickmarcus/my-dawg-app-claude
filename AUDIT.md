# MY DAWG functional audit
Directive 001, items 2 to 6. Audited December 23, 2026 on production v1.7.1 (commit 33aea74).

**Method:** a scripted Chrome browser used the app as a player would, on all 24 pages at seven screen sizes (320 to 1280 px wide), plus a read of the source code.
**Not tested:** a real iPhone or Android phone, the microphone, live weather, a screen reader, or real players.

> **Update, December 23, 2026:** items 1 to 5 and 7 are fixed on `main` in this repository, plus the microphone name in item 15. Production still has them until Nick Marcus approves a release.

## Verdict
The base is stable: no crashes, no page errors, no layout wider than the screen, and saving works in one tab. It is not ready to sell. Five faults put wrong or missing data in front of players, and six menu pages are placeholders.

## Priority 0: wrong or lost data. Fix before more players join
| # | Problem | Evidence | Size |
|---|---|---|---|
| 1 | Number boxes change what you type | Cones: clear and type 5, get 12. Pressure goal: type 12, get 1512. **Training days: type 3, get 6, the maximum** | Small. Mostly built on the feature branch; My Progress targets still to do |
| 2 | New players inherit the sample athlete's body | After sign-up, a new player is 75 in tall and 185 lb with jersey 23 until changed. Combine Lab shows it as theirs | Small |
| 3 | Drill and shooting game results do not count | 7 makes recorded in Drill Architect: Home still says 0 shots and 0 training days | Medium |
| 4 | A second open tab erases work | Two notes saved in two tabs: one survived. The same applies to every record | Medium |
| 5 | A damaged goals record is replaced without a word | The app opened with two sample goals and no message. A copy is kept but the player cannot reach it | Small |

## Priority 1: broken or incomplete features
| # | Area | Problem | Size |
|---|---|---|---|
| 6 | Drill builder | Saved drills cannot be edited or deleted. Every change adds another copy | Small |
| 7 | Drill builder | Shuttle diagram draws all cones at two spots (6 cones, 2 places) | Built on the feature branch |
| 8 | SMART goals | Lower-is-better goals, such as sprint time, cannot be saved | Medium |
| 9 | SMART goals | Accepts a deadline in the past. Delete does not ask first | Small |
| 10 | Shooting game | Reloading mid-game loses the round | Small |
| 11 | Brain games | No way to stop a game. Leaving the page drops it with no warning | Small |
| 12 | Brain games | Memory Matrix gives no right-or-wrong feedback while playing | Small, needs design |
| 13 | First visit | "Look around first" shows a sample athlete, Jordan, with sample goals as if real | Small, needs design |
| 14 | Labels | Real players see "DEMO ATHLETE" and "Fictional records" | Small, needs approval |
| 15 | Accessibility | The microphone button has no name for screen readers. Every page has buttons under 44 px | Small, needs design for size |

## Priority 2: placeholders
- **Whole pages:** Film Room, Basketball Academy, Personal Playbook, Coach Center, Medical Lab, Fuel & Recovery.
- **Parts of pages:** Sketch-to-drill AI, Game Architect feedback, Cultivated Lifestyle video, saved music, live news. AI Mentor is off on the players' link.
- Finish, hide or label these before charging. Buyers will count them as missing.

## Priority 3: needed before a paid release
| # | Need | Why |
|---|---|---|
| 16 | Accounts, sync and recovery | Records live in one browser. A lost phone or cleared browser loses everything |
| 17 | Parent permission and privacy review | Players can be under 13. A lawyer should review children's privacy rules before launch |
| 18 | Protected storage | Records are not encrypted on the device |
| 19 | A way to charge | The app is a free public page. Anyone with the link gets all of it |
| 20 | Weather terms | The weather source's terms need checking for commercial use |
| 21 | Real-device testing | iPhone, Android, microphone and screen reader |

## What works
- **Shooting game:** clock, pause, resume, scoring, finish and save. Leaving the page pauses it and keeps the makes.
- **Brain games:** Reflex Arena and Memory Matrix score correctly and save once.
- **Voice Log by typing:** shots, sets with weights, runs and pain warnings were all read correctly.
- **Backup and restore:** all 24 parts of the record come back.
- **Full storage:** the player is warned.
- **Speed:** a 473 KB page, ready in about a quarter second with the processor slowed six times. No known faults in the libraries it uses.

## Recommended order
1. Items 1 to 5, with a test for each.
2. Items 6 to 11.
3. Items 12 to 15, once ChatGPT supplies the design.
4. A decision on accounts and how the app is sold, before any large rebuild.

Items 16 to 19 are major architecture. Nothing starts on them without the product owner's approval.
