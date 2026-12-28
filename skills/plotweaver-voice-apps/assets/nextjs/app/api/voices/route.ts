import { badRequest, errorResponse, plotweaver } from "@/lib/plotweaver";

// Voices that can speak a language, its native speakers first. Every voice
// has a short sample clip. Sample links expire after an hour, so this is
// fetched again whenever the language changes.
export async function GET(request: Request) {
  const language = new URL(request.url).searchParams.get("language");
  if (!language) return badRequest("Add ?language=, for example ?language=yo");

  try {
    const voices = await plotweaver().voices.list({ language });
    return Response.json(
      voices.map((voice) => ({
        id: voice.voice_id,
        name: voice.name,
        gender: voice.gender ?? null,
        native: voice.cross_lingual !== true,
        sample: voice.samples.find((s) => s.language === language)?.url ?? voice.sample_url ?? null,
      })),
    );
  } catch (error) {
    return errorResponse(error);
  }
}
