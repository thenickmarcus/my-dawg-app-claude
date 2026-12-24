# DAWG: animation and AI plan
Status: concept, waiting for Nick Marcus's approval. Nothing in this branch is live AI.

## What works in this preview
- DAWG on Home, with breathing and blinking. Both stop when a player's phone is set to reduce motion.
- "Talk to DAWG" opens a panel of five written lines, labeled "Preview: sample lines, not live AI".
- "Hear it" uses the phone's own voice. It is free and works without an account, but it is not a custom DAWG voice.
- Shortcut buttons open real pages in the app. Nothing a player does here is sent anywhere.

## Animation, in three steps
| Step | What players see | How | Added cost |
|---|---|---|---|
| 1. Picture set | Breathing, blinking, a few poses (celebrate, encourage, point) | More renders from the same 3D model, swapped in the page | None |
| 2. Rigged model | Head turns, talking mouth, full gestures | Add a skeleton and face controls to the model in Blender, then render short transparent clips | None in software. Needs animation time |
| 3. Live 3D | DAWG reacts in real time | The rigged model drawn in the browser with three.js. Fur becomes a texture so phones stay fast | None in software. Largest effort |

Recommendation: step 1 for launch, step 2 once the look is approved. Step 3 only if players use him often.

**States to build:** idle, listening, thinking, talking, celebrating, encouraging, resting, concerned (used for pain).

## AI mentor
```
Player speaks or types
  -> app picks the few facts needed (level, today's plan, recent results)
  -> MY DAWG server: sign-in, parent permission, limits, safety check
  -> AI model with DAWG's personality and rules
  -> safety check on the answer
  -> text to the app, then voice, then matching animation
```
- **The AI key must stay on a server.** The app is a public page, so a key placed in it could be copied and used by anyone.
- **Personality:** confident, warm and short. Two or three sentences, with one next step.
- **Morning briefing:** built from the player's own plan, sleep and check-in. The numbers come from the app, never from the AI's guess.
- **After a poor game:** acknowledge it, ask for one good thing and one fix, suggest one drill. Never shame.
- **Voice:** start with the phone's voice. A custom DAWG voice needs a paid service and approval.

## Safety rules, on from day one
- Pain, dizziness, chest symptoms or a head injury: stop training advice and send the player to a parent, trainer or emergency help.
- Signs a player may be unsafe or in crisis: respond kindly, point to a trusted adult and to 988, and stop the coaching talk.
- No diagnosis, supplements, weight or calorie targets, and no promises of offers or scholarships.
- DAWG always says he is AI when asked, and never replaces a parent, coach or friend.
- Never ask for a full name, address, school or photos.
- Parent permission before anyone under 18 uses live AI. A lawyer should review the rules for children under 13.

## What must exist first
1. Player accounts and parent permission
2. A small server and a monthly spending limit
3. Approval of the AI service and its cost
4. Testing by adults before any player uses it

## Files
- `dawg.webp`, `dawg-blink.webp`: transparent character art used on Home
- `dawg.css`, `dawg.js`: the preview. Removing these two lines from `index.html` removes DAWG completely
- `concept/`: full-body concept, turnaround and mockups
- `model/dawg.glb`: 3D model without fur, not rigged yet
