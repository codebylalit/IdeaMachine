import { NextRequest, NextResponse } from "next/server";
import { GeminiServiceError, generateYouTubeMetadata } from "@/lib/gemini";
import { checkRateLimit } from "@/lib/rate-limit";
import { validateGenerateInput } from "@/lib/validation";
import type { ApiErrorResponse } from "@/types/idea";

function getClientIdentifier(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "anonymous-client";
}

function errorResponse(
  status: number,
  payload: ApiErrorResponse,
  headers?: HeadersInit
): NextResponse<ApiErrorResponse> {
  return NextResponse.json(payload, { status, headers });
}

export async function POST(request: NextRequest) {
  const clientKey = getClientIdentifier(request);
  const rateLimit = checkRateLimit(clientKey);

  if (!rateLimit.allowed) {
    return errorResponse(
      429,
      {
        error: `Too many requests in a short window. Please wait ${rateLimit.retryAfterSeconds}s and try again.`,
        code: "RATE_LIMITED",
        retryable: true,
      },
      {
        "Retry-After": String(rateLimit.retryAfterSeconds),
        "X-RateLimit-Remaining": "0",
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, {
      error: "Invalid JSON request body.",
      code: "VALIDATION_ERROR",
      retryable: false,
    });
  }

  const validation = validateGenerateInput(body);
  if (!validation.ok) {
    return errorResponse(400, {
      error: validation.error,
      code: "VALIDATION_ERROR",
      retryable: false,
    });
  }

  try {
    const clientApiKey = request.headers.get("x-gemini-api-key")?.trim();
    const clientModel = request.headers.get("x-gemini-model")?.trim();
    const metadata = await generateYouTubeMetadata(validation.data, {
      apiKey: clientApiKey || undefined,
      model: clientModel || undefined,
    });
    return NextResponse.json(metadata, {
      status: 200,
      headers: {
        "X-RateLimit-Remaining": String(rateLimit.remaining),
      },
    });
  } catch (error) {
    if (error instanceof GeminiServiceError) {
      return errorResponse(error.status, {
        error: error.message,
        code: error.code,
        retryable: error.retryable,
      });
    }

    return errorResponse(500, {
      error: "An unexpected error occurred while generating metadata.",
      code: "GENERATION_FAILED",
      retryable: true,
    });
  }
}
