# DAWG character assets
Official look: **DAWG v1.0**, Classic edition, subject to Nick Marcus's final approval. Made with Gemini, supplied December 24, 2026. The same list, for software, is `dawg/manifest.json`.

## Replace before any commercial release
- **Sneakers.** The supplied pictures show the Nike mark, and some show the Jordan wings. The marks are painted out in every picture here, but the shoe shape still resembles an Air Jordan 1.
- **Watch.** It resembles an Apple Watch.
- **Not published here:** the original pictures and the turnaround sheet, because they show those marks. They are in the private source package under `art/originals/`.

## What was done to the pictures
- Backgrounds removed with a free local tool, then edges refined and checked on a bright color. The supplied "white background" picture already had real transparency; stray specks were removed.
- Marks on the shoes painted out. No change to the face, body, clothing or colors.
- One closed-eye strip made from the approved face for the blink.
- `facility-hall` joins the two clear halves of the approved facility picture so DAWG can stand in front of it. Every room uses a different view of this one picture.
- The "disappointment" face is stored but never shown. A young athlete should not see it.

| File | Size | Weight | Transparent | Used for | Made from |
|---|---|---|---|---|---|
| `dawg/dawg-transparent.webp` | 916×1200 | 84 KB | yes | Idle, focused and greeting pose | dawg-transparent.png |
| `dawg/dawg-transparent-sm.webp` | 488×640 | 32 KB | yes | Idle, focused and greeting pose (small screens) | dawg-transparent.png |
| `dawg/dawg-mentor.webp` | 915×1200 | 67 KB | yes | Mentor, competitive and thinking pose | dawg-mentor.png |
| `dawg/dawg-mentor-sm.webp` | 488×640 | 27 KB | yes | Mentor, competitive and thinking pose (small screens) | dawg-mentor.png |
| `dawg/dawg-conversational.webp` | 915×1200 | 78 KB | yes | Speaking, listening, encouraging and recovery pose | dawg-conversational.png |
| `dawg/dawg-conversational-sm.webp` | 488×640 | 32 KB | yes | Speaking, listening, encouraging and recovery pose (small screens) | dawg-conversational.png |
| `dawg/dawg-celebration.webp` | 915×1200 | 81 KB | yes | Celebrating pose | dawg-celebration.png |
| `dawg/dawg-celebration-sm.webp` | 488×640 | 34 KB | yes | Celebrating pose (small screens) | dawg-celebration.png |
| `dawg/dawg-basketball.webp` | 915×1200 | 86 KB | yes | Basketball pose | dawg-basketball.png |
| `dawg/dawg-basketball-sm.webp` | 488×640 | 34 KB | yes | Basketball pose (small screens) | dawg-basketball.png |
| `dawg/dawg-blink.webp` | 916×1200 | 12 KB | yes | Closed-eye frame for the idle blink | dawg-transparent.png |
| `dawg/dawg-blink-sm.webp` | 488×640 | 4 KB | yes | Closed-eye frame for the idle blink (small screens) | dawg-transparent.png |
| `dawg/dawg-neutral.webp` | 900×1200 | 41 KB | no | Reference picture with studio background; not loaded by the app | dawg-neutral.png |
| `dawg/dawg-training-facility.webp` | 1600×900 | 102 KB | no | Facility directory banner | dawg-training-facility.png |
| `dawg/facility-hall.webp` | 1500×1342 | 76 KB | no | Backdrop for the Lobby and every room | dawg-training-facility.png |
| `dawg/facility-hall-sm.webp` | 820×734 | 33 KB | no | Backdrop (small screens) | dawg-training-facility.png |
| `dawg/dawg-expressions.webp` | 1360×765 | 77 KB | no | Reference sheet; not loaded by the app | dawg-expressions.png |
| `dawg/face-confidence.webp` | 760×467 | 22 KB | no | Conversation picture: greeting | dawg-expressions.png |
| `dawg/face-excitement.webp` | 760×467 | 23 KB | no | Conversation picture: celebrating | dawg-expressions.png |
| `dawg/face-concentration.webp` | 760×467 | 20 KB | no | Conversation picture: listening and thinking | dawg-expressions.png |
| `dawg/face-disappointment.webp` | 760×466 | 21 KB | no | Not used in the app: a young athlete should not be shown disappointment | dawg-expressions.png |
| `dawg/face-encouragement.webp` | 760×466 | 22 KB | no | Conversation picture: speaking and encouraging | dawg-expressions.png |
| `dawg/face-intensity.webp` | 760×466 | 20 KB | no | Conversation picture: Pressure Lab | dawg-expressions.png |
| `dawg/face-avatar.webp` | 128×128 | 3 KB | no | Talk button and message avatar | dawg-expressions.png |

## Adding an outfit
Put the five poses in `dawg/<edition>/` with the same names and the same 915×1200 frame, then list them in the `art` field of that edition in `src/dawg/wardrobe.ts`. An outfit without artwork can be earned but not worn.
