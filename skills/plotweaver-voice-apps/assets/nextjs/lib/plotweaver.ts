import "server-only";
import { APIError, PlotWeaver } from "plotweaver";

// One PlotWeaver client for the whole server. It reads PLOTWEAVER_API_KEY
// from the environment. This file imports "server-only", so the build fails
// if any browser code imports it, and the key never reaches users.

class MissingKeyError extends Error {
  constructor() {
    super(
      "PLOTWEAVER_API_KEY is not set. Copy .env.example to .env.local and add a key from https://app.plotweaver.app (API Keys, then Create key).",
    );
  }
}

let client: PlotWeaver | undefined;

export function plotweaver(): PlotWeaver {
  if (!process.env.PLOTWEAVER_API_KEY) throw new MissingKeyError();
  client ??= new PlotWeaver();
  return client;
}

// Turns any error into a JSON response the page can show.
// PlotWeaver errors keep their status and code, for example 402 with
// "billing_setup_required" or 429 with "rate_limit_exceeded".
export function errorResponse(error: unknown): Response {
  if (error instanceof MissingKeyError) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  if (error instanceof APIError) {
    return Response.json(
      // The SDK starts messages with the status, like "[400] ...".
      { error: error.message.replace(/^\[\d+\]\s*/, ""), code: error.code ?? null, requestId: error.requestId ?? null },
      { status: error.status },
    );
  }
  console.error(error);
  return Response.json(
    { error: "The request to PlotWeaver failed. Check the server logs." },
    { status: 502 },
  );
}

export function badRequest(message: string): Response {
  return Response.json({ error: message }, { status: 400 });
}
