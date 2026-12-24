# Changelog (Claude development repository)

## feature/planner-scorecard, December 23, 2026. Not approved for release
Requested by Nick Marcus before Directive 001. Built on production v1.7.1. Home and the bottom bar are unchanged.

### Added
- **Planner:** week and month calendar, repeating plans, overlap warnings, tasks with three priority levels and five kinds (School, Basketball, Work, Life, Career skills), "Find time", and hours by kind.
- **My Scorecard:** starting rank, F to Elite rank, weekly score, medals and Championship Cup, monthly trophy.
- Two menu entries for these pages. Final placement belongs to the product owner and ChatGPT.
- Both are included in backup and restore. 15 new automated tests, 76 in total.

### Fixed
- Number boxes in Drill Architect, Pressure Lab goals, Weekly Plan, Combine Lab and SMART Goals can be cleared and typed into.
- Shuttle diagrams show every cone.
- The test alert no longer tells the player to lock the phone (test version only).

## main, December 23, 2026
- Started as an exact copy of production, with its full history (commit 33aea74).
