import { badRequest, errorResponse, plotweaver } from "@/lib/plotweaver";

// Speech takes from a few seconds to about 20 seconds, so allow up to two
// minutes before the host stops the function.
export const maxDuration = 120;

// The API takes up to 5,000 characters. This starter keeps requests shorter
// so one click can't spend much of your balance.
const MAX_CHARACTERS = 1000;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  const language = typeof body?.language === "string" ? body.language : "";
  const voiceId = typeof body?.voice_id === "string" && body.voice_id ? body.voice_id : undefined;

  if (!text) return badRequest("Type something to speak.");
  if (text.length > MAX_CHARACTERS) {
    return badRequest(`Keep it under ${MAX_CHARACTERS} characters.`);
  }
  if (!language) return badRequest("Pick a language.");

  try {
    const speech = await plotweaver().speech.create({ text, language, voice_id: voiceId });
    return new Response(speech.blob(), {
      headers: {
        "Content-Type": "audio/wav",
        "X-Voice": speech.voice ?? "",
        "X-Model": speech.model ?? "",
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
