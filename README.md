# PlotWeaver Voice

Build voice apps and agents that speak and understand Yorùbá, Hausa, Igbo, Nigerian Pidgin and Nigerian English, by describing what you want to Claude or Codex.

AI coding agents can build a voice app in an afternoon, but out of the box the voices sound foreign in Nigerian languages, speech that mixes languages ("Ẹ kú àárọ̀, I want to check my balance") comes back broken, and the agent doesn't know the traps: one-word translations that go wrong, prices that change in translation, a Pidgin "I" read as "e". This plugin gives the agent [PlotWeaver](https://www.plotweaver.app), a working app shape, and what we learned building real voice apps, so the first version already sounds right.

## How it works

```mermaid
flowchart LR
  A[You describe an app or agent] --> B[Claude or Codex loads the PlotWeaver skill]
  B --> C[Builds it from the PlotWeaver starter]
  C --> D[You add a PlotWeaver key to one file]
  D --> E[It translates, records and checks the voice]
  E --> F[Opens it for you and puts it online]
  F --> G[Share it in the PlotWeaver gallery]
```

The app's browser code never talks to PlotWeaver. It calls the app's own server routes, which hold the key. The agent never asks for the key in the chat and never prints it.

## What you can build

- A quiz game people answer out loud, scored in Pidgin and Yorùbá
- An app that reads a seller's prices to customers who can't read
- A two-host podcast from someone's notes
- A tutor that explains in Hausa and listens to the answer
- A voice agent or phone line, using the PlotWeaver plugins for LiveKit, Pipecat or Vapi

See what people built at [go.plotweaver.app/gallery](https://go.plotweaver.app/gallery).

## Install

**Claude (web, desktop and Claude Code):** download the skill from [go.plotweaver.app/gallery/skill](https://go.plotweaver.app/gallery/skill) and upload it at [claude.ai/customize/skills](https://claude.ai/customize/skills). Skills on your Claude account are also available in Claude Code.

**Claude Code, as a plugin:**

```
/plugin marketplace add plotweaver-examples/plotweaver-voice
/plugin install plotweaver-voice@plotweaver
```

**Codex:** copy `skills/plotweaver-voice-apps` into `.agents/skills/` in your project.

Then ask for what you want, for example: "Make me a quiz game that asks questions out loud in Pidgin and I answer by voice."

## What you need

- A PlotWeaver API key from [app.plotweaver.app](https://app.plotweaver.app). The agent tells you when and where to put it.
- A Vercel account, only to put the app online. The agent opens the sign-in for you.

## What's inside

| Path | What it is |
|---|---|
| `skills/plotweaver-voice-apps/SKILL.md` | The steps the agent follows, from idea to a live link |
| `references/api.md` | Every PlotWeaver call an app needs, with limits and errors |
| `references/voice-craft.md` | Making it sound right: translation, voices, numbers, listening back |
| `references/app-patterns.md` | App shapes that work, and what to avoid |
| `references/ship.md` | Putting it online and sharing it |
| `assets/nextjs/` | The server files from the PlotWeaver Next.js starter, used if cloning fails |

## Support and policies

- Support: info@plotweaver.app
- [Privacy Policy](https://www.plotweaver.app/privacy)
- [Terms of Service](https://www.plotweaver.app/terms)
- [Voice Cloning Policy](https://app.plotweaver.app/voice-cloning-policy)

## License

MIT
