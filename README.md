# MY DAWG: Claude test site, build 1.23.0
Basketball training facility with DAWG, an athlete mentor. **Not released to production.**

- `main` is the public test site. Version 1.8.1 is kept on branch `checkpoint/before-directive-002`
- Built from `my-dawg`, commit `403f8a9`. Every file and its fingerprint is in `version.json`. Test steps: `tester.html`. The players’ 1.7.1, to try the update from, is in `old/`
- To go back to 1.15.0: put the files of commit `84878f6` back, and `sw.js` from the way-back folder of the release
- Open: serve this folder with any web server (`python3 -m http.server`) and go to the address it prints
- Read next: `DEVELOPMENT_STATUS.md`, `CHANGELOG.md`, `ARCHITECTURE.md`, `CHARACTER_ASSETS.md`

**The pilot is in `pilot/`:** version 1.30.0, commit `abfef7d`, for a few players whom Nick invites. 12 and younger only when a parent or guardian sets it up. It has its own records. To take it down, delete the folder.

**Use a made-up athlete.** The test site is public and for testing. Its records are kept apart from the live app’s. There are no accounts, and everything stays in the browser.
