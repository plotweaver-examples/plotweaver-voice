# App shapes that work

Each one has voice at its centre. Use them as starting points, not templates to copy.

## Spoken quiz (like Who Sabi)
Questions read aloud in the player's language; the player answers by voice or tap; the host reacts out loud. Voice matters because players can play while looking at each other, and people who don't read the language well can still play. Build: question bank, speak each question once and cache it, transcribe the answer, loose matching, a shareable score card. Keep any prize or payment out unless the user has the legal setup for it.

## Two-host podcast (like Year in Pidgin)
The user gives notes or screenshots; an agent writes a short English script for two hosts; PlotWeaver translates each line and two voices record it; the browser joins the clips. Voice matters because a story told by two people is something you listen to, not read. Build: gather, rundown the user can reorder, script with English under each line, studio with voice pickers, record line by line, share link.

## Talking tutor
Explains a topic in Hausa, Yorùbá, Igbo or Pidgin and listens to the learner's answer. Voice matters for learners who learn better by ear, or are more fluent speaking than reading. Build: short lessons, speak one point at a time, transcribe the answer, check it, explain again if wrong.

## Story or market narrator
Turns a written story, menu, price list or notice into speech in local languages, for people who can't read it. Build: paste or upload text (`documents.text()` reads pages and PDFs), translate, speak, share a link that plays.

## Voice-controlled game
The player speaks commands ("go left", "ẹ duro") and the game reacts. Build with real-time transcription (`transcriptions.realtime`) on a small server, short commands, and a visible transcript so players see what was heard.

## Voice agent or phone line
A caller talks to an AI agent in their language. Use the community plugins for LiveKit Agents (`livekit-plugins-plotweaver`, `livekit-agents-plugin-plotweaver`), Pipecat (`pipecat-plotweaver`) or Vapi, which put PlotWeaver behind standard speech interfaces.

## What to avoid
- Reading the app's own buttons and text aloud with nothing else to it.
- One long speech request for a whole script.
- Picking voices by guessing their names.
- Content in a Nigerian language that no PlotWeaver translation has touched.
