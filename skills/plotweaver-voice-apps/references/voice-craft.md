# Making it sound right

What we learned building Who Sabi (a quiz game) and Year in Pidgin (a two-host podcast) on PlotWeaver.

## Writing lines in Nigerian languages

1. Write each line in plain English first, the way a person talks, short sentences, no filler.
2. Translate every line with PlotWeaver (`translations.create`, `en` to the target).
3. Read the translation back. Fix what's stiff or word-for-word, keeping the meaning. A language model can smooth Pidgin, but it must start from PlotWeaver's translation, not write Pidgin from nothing: freely generated Pidgin tends to sound made-up.
4. Keep the English under each line in the app if people will edit the script, so they can check the meaning.
5. Names: check each name survives translation. If a name disappears or changes, put it back by hand.

Single words and short labels translate badly on their own, because there's no sentence around them: in testing, "yam", "crayfish", "stockfish" and the measure "derica" all came back wrong from one-word translations. For words an app uses again and again (foods, measures, game terms), keep a small glossary of checked words in the code and use it before calling translation. When you do translate a short term, put it in a sentence ("This is crayfish."), take the term back out, and mark it in the app as "check this word".

Numbers, prices and dates: never send them through translation, where a figure can change. Add them after. Speech reads numbers as words by default (`normalize`), but listen-back checks showed prices in a Yorùbá sentence being read in English. If the user wants numbers in the language, write them as words yourself, check them with a listen-back, and keep an option for English numbers, which many people use in markets.

Pidgin that reads naturally uses `dey` (is doing), `don` (has done), `go` (will), `na` (it is), `no` (not), `im` (he/she/his/her), `am` (him/her/it), `una` (you all), `dem` (they). Avoid stacking slang to sound local; plain Pidgin reads better.

## Voices

- Fetch voices for the language with `voices.list` and prefer native speakers (`cross_lingual: false`) for Yorùbá, Hausa and Igbo.
- For Nigerian Pidgin with male voices, the dedicated Pidgin voices can sound flat. Male English, Igbo or Yorùbá voices speaking `language: "pcm"` (for example `joseph` or `tochukwu`) often sound livelier. Let the user hear two and choose.
- Two characters, two voices that sound clearly different. Never let both hosts share a voice.
- Let the user press "Hear this voice" before committing to a long recording.

## Pidgin "I"

Speech can read a standalone "I" in Pidgin as "e". In the text sent to speech only, replace a standalone capital `I` with `Ai`; the text on screen stays "I".

```ts
const forSpeech = (text: string, language: string) =>
  language === "pcm" ? text.replace(/(^|[^\p{L}\p{N}'’])I(?![\p{L}\p{N}'’])/gu, "$1Ai") : text;
```

## Recording long pieces

- One request per line or sentence, run in order, with a progress counter ("Recording line 4 of 26").
- 90-second timeout per request and one retry; after that, stop and say which line failed. Keep finished lines so pressing the button again carries on.
- Join clips in the browser (decode, add a short pause between speakers, encode one WAV), and level the loudness so voices match.
- Store finished episodes or clips in the browser (IndexedDB) so replays and downloads cost nothing.

## Check recordings by listening back

You can't hear audio, so check it the next best way: transcribe each finished recording with PlotWeaver and compare the text to the line you sent. Words that come back wrong (a name, a number, the last choice in a list) are the ones to re-word or re-record. Tell the user which lines to listen to themselves.

## Spoken choices

When a line lists choices ("Lagos, Abuja or Kano?"), give each a clear break so they don't run together: commas before "abi", or one question mark per choice ("Na 1950? 1960? Abi 1970?"). Short choices work better than long ones. Show the choices on screen too.

## Listening

- Record in the browser with `MediaRecorder`, send the file to your `/api/transcribe` route, show the text before acting on it.
- People mix languages mid-sentence. Don't force a language choice before they speak; the API detects it.
- For games scored on what people say, compare loosely: lowercase, strip accents and punctuation, ignore filler like "na" or "e be", and match by sound as well as spelling ("mekuri" should match "Mercury", "kasafa" "cassava"). Treat speech you couldn't understand as "say it again", not as a wrong answer, and offer tapping after two tries.
