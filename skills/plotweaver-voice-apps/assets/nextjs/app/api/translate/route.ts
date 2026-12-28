import { badRequest, errorResponse, plotweaver } from "@/lib/plotweaver";

export const maxDuration = 60;

// The API takes up to 2,000 characters per request. Send whole sentences:
// a few words cut from a longer text lose their meaning.
const MAX_CHARACTERS = 2000;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  const from = typeof body?.source_language === "string" ? body.source_language : "";
  const to = typeof body?.target_language === "string" ? body.target_language : "";

  if (!text) return badRequest("Type something to translate.");
  if (text.length > MAX_CHARACTERS) {
    return badRequest(`Keep it under ${MAX_CHARACTERS} characters.`);
  }
  if (!from || !to) return badRequest("Pick both languages.");
  if (from === to) return badRequest("Pick two different languages.");

  try {
    const result = await plotweaver().translations.create({
      text,
      source_language: from,
      target_language: to,
    });
    return Response.json({ text: result.translated_text });
  } catch (error) {
    return errorResponse(error);
  }
}
