# PlotWeaver API: what an app needs

Full guide: https://api.plotweaver.app/v1/docs.md. Dashboard and keys: https://app.plotweaver.app.

## Setup

| Stack | Install | Client |
|---|---|---|
| JavaScript / TypeScript (server only) | `npm install plotweaver` | `import { PlotWeaver, APIError } from "plotweaver"; const client = new PlotWeaver();` |
| Python | `pip install plotweaver` | `from plotweaver import PlotWeaver; client = PlotWeaver()` |
| Flutter | `flutter pub add plotweaver` | see the docs |
| Anything else | REST | `https://api.plotweaver.app/v1`, header `X-API-Key: $PLOTWEAVER_API_KEY` |

The clients read `PLOTWEAVER_API_KEY` from the environment. In Next.js, put the client in a file that imports `server-only`, so the build fails if browser code ever imports it.

## Languages

- **Text to speech:** 86 African languages, including `yo` Yorùbá, `ha` Hausa, `ig` Igbo, `pcm` Nigerian Pidgin, `en` (Nigerian English), `sw` Swahili.
- **Translation and speech to text:** `yo`, `ha`, `ig`, `pcm`, `en`, in any direction, including speech that mixes them.
- Load the real list instead of hard-coding it: `client.languages.list({ service: "tts" | "translation" | "asr" })` returns `{ code, name }[]`.

## Speak (text to speech)

```ts
const speech = await client.speech.create({ text, language: "pcm", voice_id: "tochukwu" });
return new Response(speech.blob(), { headers: { "Content-Type": "audio/wav" } });
```

- Up to 5,000 characters per request; keep app requests far shorter (one line or sentence).
- A request takes from a few seconds to about 20. On serverless hosts allow up to 120 s for the route (Next.js: `export const maxDuration = 120`).
- `voice_id` is optional. Omitted, the language's default voice speaks.
- `normalize` (default true) writes numbers, money and dates as words first.
- Live calls and agents: `client.speech.stream({ text, language })` gives first audio in about 0.1 s in the five Nigerian languages.

## Voices

```ts
const voices = await client.voices.list({ language: "yo" });
// each: { voice_id, name, gender, cross_lingual, samples: [{ language, url }], sample_url }
```

`cross_lingual: false` means a native speaker of that language. Sample links expire after an hour, so fetch them when the language changes rather than storing them.

## Listen (speech to text)

```ts
const result = await client.transcriptions.create({ file }); // a File, Blob or path
// result.text, result.detected_language, result.languages_detected, result.audio_duration_s
```

- No language needed: it hears Yorùbá, Hausa, Igbo, Pidgin, English and speech that mixes them, and says which it heard.
- The API takes files up to 25 MB, but most hosts cap a request body at about 4.5 MB: keep uploads under 4 MB or upload straight to storage first.
- Live: `client.transcriptions.realtime({ sampleRate: 16000 })` opens a WebSocket stream (Node and runtimes with WebSocket).

## Translate

```ts
const result = await client.translations.create({ text, source_language: "en", target_language: "pcm" });
// result.translated_text
```

Up to 2,000 characters per request. Send whole sentences: a few words cut from a longer text lose their meaning. Translating many lines: run about four at a time, not all at once.

## More

- Voice cloning, **only with the speaker's permission**: `client.voices.clone()` saves a cloned voice to reuse; `client.speech.clone()` speaks text once in the voice from a 4 to 10 second clip.
- Readable text of a web page, PDF or Word file, ready to speak: `client.documents.text()`.
- Dub a video into another language: `client.dubbing.create()`.
- Short-lived tokens for mobile apps and pages that call PlotWeaver directly: `client.tokens.create()` on your server.

## Errors

Catch `APIError` (it carries `status`, `code` and `requestId`) and show a plain message.

| Status | Meaning | What to tell the user |
|---|---|---|
| 401 | Key missing, wrong or revoked | Check `PLOTWEAVER_API_KEY`, then restart the server |
| 402 | No plan, trial or balance | Set one up under Billing at app.plotweaver.app |
| 403 | That product isn't on for the account | Contact PlotWeaver to turn it on |
| 429 | Too many requests at once | Wait a few seconds and try again; slow down batch work |

Every request uses the account's balance. Anyone with a public link can use the app, so cap text lengths, rate-limit routes, and add sign-in before sharing widely.
