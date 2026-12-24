# Architecture
React and TypeScript, built by Vite into one `index.html`. Pictures sit beside it in `dawg/`. No server, no account, no paid service. The editable source is private; ask Nick Marcus for it.

## Parts
| Part | Source | Job |
|---|---|---|
| State engine | `src/dawg/engine.ts` | The only place that decides what DAWG is doing. Any module calls `emit(event)`. Rooms set the base mood; events sit on top with a rank and a time limit; repeats are ignored |
| Renderer contract | `src/dawg/rig.ts` | What a future rigged GLB/glTF model must provide: skeleton, blend shapes, lip sync, clothing, camera. Today's renderer is the photo set, which stays as the fallback |
| Mentor | `src/dawg/mentor.ts` | Safety check first, then a provider. Today: local demo replies, labeled as a demo. `remote()` is ready for an approved service reached through our own server. No key belongs in this app |
| Facility | `src/dawg/facility.ts` | Ten rooms and which tools live in each. A test fails if any earlier page loses its place |
| DAWG RESET | `src/reset/` | Sounds made from numbers, layered in Web Audio. A finished file plays through the browser's media player when the screen locks |
| DAWG Index | `src/index/score.ts` | Weekly score, stars and settings. `games.ts` rates games, `career.ts` keeps the points ledger, `report.ts` writes the mentoring report |

## Data
- Records are in this browser under `mydawg.v1.*`. Attached files are in the browser's file store (`mydawg-files`).
- **This is prototype storage, not production storage.** Accounts, sync, encryption and recovery do not exist yet.
- Every record is checked when read. Damaged parts are set aside and the player is told. New record types were added without changing old ones, so players upgrade with nothing to do.
- Finished weeks are frozen copies: goals, games, settings and score. Later changes never touch them.
- The backup file holds all records except attached files and the coach's code.
