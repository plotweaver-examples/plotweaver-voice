---
name: plotweaver-voice-apps
description: Build games, apps and agents that speak and understand Yorùbá, Hausa, Igbo, Nigerian Pidgin and Nigerian English, using PlotWeaver for text to speech, speech to text and translation (speech covers 86 African languages). Use when someone wants to make a voice game, talking app, quiz, podcast, tutor or voice agent in an African language, or add Yoruba, Hausa, Igbo or Pidgin voice to a project.
---

# Build voice apps with PlotWeaver

PlotWeaver gives an app voices that sound right in Nigerian languages, hears speech that mixes them ("Ẹ kú àárọ̀, I want to check my balance"), and translates between them. This skill takes someone from an idea to a working, deployed app that uses it.

Follow the steps in order. Keep each message to the user short and plain: many people using this are building their first app and have never used a terminal.

**Assume the user is not technical unless they show otherwise.** You run every command yourself: installing, starting the app, opening it in their browser and deploying. Never end a step with commands for them to type. The only things they do themselves are signing up, pasting their key into the file you point them to, and pressing sign-in or approve buttons in their browser.

## 1. Agree what to build

If the user hasn't said what they want, ask one question with three short examples, then wait:

- a quiz game players answer out loud, scored in Pidgin and Yorùbá
- a podcast that turns someone's notes into two hosts talking in Pidgin
- a tutor that explains a topic in Hausa and listens to the answer

Push for an idea where **voice is the point**: much faster than reading, or useful to people who can't read the language or don't read well. An app that just reads its own text aloud is weak; say so kindly and suggest a stronger version. `references/app-patterns.md` has proven shapes, with what makes each one work.

Settle three things before writing code: what the app does in one sentence, which languages it speaks, and whether it listens (speech to text), speaks (text to speech), translates, or all three.

## 2. Pick where it runs

- **You can run commands** (Claude Code, Codex, a terminal): build a real project on the user's machine.
  - JavaScript or TypeScript, or no preference: start from the PlotWeaver Next.js starter, which already has the key kept on the server, routes for speak, translate, transcribe, voices and languages, a recorder and an audio player: `git clone https://github.com/plotweaver-examples/plotweaver-nextjs-starter my-app`, then `cd my-app && npm install && cp .env.example .env.local`. Replace `components/Playground.tsx` with the app's own screens and keep only the routes it needs. If cloning fails, make a Next.js app (`npx create-next-app@latest my-app --ts --app --eslint --use-npm`), run `npm install plotweaver server-only`, and copy this skill's `assets/nextjs/` files in (the same server files as the starter).
  - Another stack: add the SDK (`npm install plotweaver`, `pip install plotweaver`, `flutter pub add plotweaver`) or call the REST API. See `references/api.md`.
- **You can't run commands** (a chat with no terminal): write the complete project as files the user can download, using the same files from `assets/nextjs/`, then give the setup steps one at a time.

## 3. The API key

Every request needs a PlotWeaver API key. This is the step where the user signs up.

1. Tell them to create one at https://app.plotweaver.app (API Keys, then Create key). New accounts may need a plan or trial under Billing before requests work.
2. They put it in `.env.local` (or the project's env file) as `PLOTWEAVER_API_KEY=...`, and in the host's environment variables when they deploy.

Rules, no exceptions:

- The key stays on the server. Browser and mobile code call your own server routes, never PlotWeaver directly. (For a mobile app that must call PlotWeaver itself, mint a short-lived token on the server with `client.tokens.create()`.)
- Never ask the user to paste the key into the chat, never print it, never commit it. Check `.env.local` is in `.gitignore`.
- If the key is missing, stop and say exactly where to get it.

## 4. Build it

Read `references/api.md` for the calls and limits, and `references/voice-craft.md` before writing anything that speaks. The short version:

- One server route per PlotWeaver feature (`/api/speak`, `/api/transcribe`, `/api/translate`), each validating input and turning PlotWeaver errors into a clear message.
- Speak **one line or sentence per request**, then join the clips in the browser. It's faster to first sound, and a failure costs one line, not the whole thing.
- Give each speech request a timeout (about 90 seconds) and one retry. Keep the lines already made, so a retry doesn't start over.
- Pick voices from `GET /voices?language=...`, never hard-coded guesses. Give two characters two different voices.
- For content in a Nigerian language, write it in plain English first, translate each line with PlotWeaver, then read the result back and fix anything stiff. Don't let a language model invent Pidgin or Yorùbá on its own.
- Cache audio you've already made (by text, language and voice) so replays cost nothing.
- Show progress while audio is being made. Never use browser pop-ups (`alert`, `confirm`); use the app's own messages.

Make it look good: a clear first screen, one obvious button, and the voice working within a few seconds of the first tap.

## 5. Open it for them and test it

1. Start the app yourself (`npm run dev` in the background) and open it in their browser (`open http://localhost:3000` on a Mac, `start` on Windows, `xdg-open` on Linux). Tell them in one line: "It's open in your browser. Press the big button and try it."
2. Make one short real request in each feature it uses yourself first (for example, speak one Pidgin sentence) so it works when they press the button. If it fails, read the status in `references/api.md` (401 key, 402 billing, 429 too fast) and fix the cause before going on.
3. Ask them how it sounds and looks, and change what they don't like (voice, speed, words, colours) before moving on.

## 6. Put it online for them, then share it

Do the deploy yourself, following `references/ship.md`. With Vercel: run `npx vercel` and tell them a browser window will open where they sign up or log in (one click with GitHub, Google or email). Add the key to Vercel from `.env.local` without printing it, deploy to production, open the live link, and check it works. Then give them the link in one line: "Your app is live at ... Send it to anyone."

Then tell them, in one line, that they can put it in the PlotWeaver gallery at https://go.plotweaver.app/gallery/submit so other builders can find and try it. Offer to write the one-line description and take the screenshot for them.

## When something goes wrong

- Voice sounds flat or wrong for Pidgin: see the voice choices in `references/voice-craft.md`.
- "I" read as "e" in Pidgin: spell it "Ai" in the text sent to speech only (shown text stays "I"). Details in `references/voice-craft.md`.
- Long text: split it. Speech takes up to 5,000 characters, translation 2,000, but shorter is faster and safer.
- Anything not covered here: the full API guide is at https://api.plotweaver.app/v1/docs.md.
