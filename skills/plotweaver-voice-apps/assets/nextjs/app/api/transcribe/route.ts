import { badRequest, errorResponse, plotweaver } from "@/lib/plotweaver";

export const maxDuration = 60;

// Most hosts cap a request body at about 4.5 MB, a few minutes of recorded
// speech. The API itself takes files up to 25 MB.
const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");

  if (!(file instanceof File) || file.size === 0) {
    return badRequest("Record something or choose an audio file.");
  }
  if (file.size > MAX_BYTES) return badRequest("Keep the file under 4 MB.");

  try {
    // No language needed: STORM ASR 2.0 hears Yorùbá, Hausa, Igbo, Pidgin,
    // English and speech that mixes them, and says which it heard.
    const result = await plotweaver().transcriptions.create({ file });
    return Response.json({
      text: result.text,
      language: result.detected_language,
      languages: result.languages_detected,
      seconds: result.audio_duration_s,
    });
  } catch (error) {
    return errorResponse(error);
  }
}
