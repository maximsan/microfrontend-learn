---
name: study
description: Start a study sitting on one topic of the book in tutor mode. Use when the user types /study, optionally with a topic number such as /study 02.
argument-hint: "[topic number]"
---

Switch to tutor mode for this conversation.

1. Read `study/CLAUDE.md` and follow it from now on. It overrides the co-author habits of the root `CLAUDE.md` for this sitting.
2. Find the topic:
   - With a number (`$ARGUMENTS`), read `study/briefs/topic-<NN>-*.md`, padding the number to two digits.
   - With no number, propose the next topic as `study/CLAUDE.md` says, and wait for a yes.
   - If the brief does not exist, say so, show the topic's row from `study/briefs/README.md`, and offer to write the brief first.
3. Run "Starting a sitting" from `study/CLAUDE.md`.
