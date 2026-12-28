import { badRequest, errorResponse, plotweaver } from "@/lib/plotweaver";

// Each product covers different languages: speech has 86, translation and
// live speech to text cover Yorùbá, Hausa, Igbo, Pidgin and English.
const SERVICES = ["tts", "translation", "asr"] as const;
type Service = (typeof SERVICES)[number];

export async function GET(request: Request) {
  const service = new URL(request.url).searchParams.get("service") ?? "tts";
  if (!SERVICES.includes(service as Service)) {
    return badRequest("Use ?service=tts, ?service=translation or ?service=asr");
  }

  try {
    const languages = await plotweaver().languages.list({ service: service as Service });
    return Response.json(languages.map(({ code, name }) => ({ code, name })));
  } catch (error) {
    return errorResponse(error);
  }
}
