import { functionsBase } from "@/config/firebase";

/** A refusal from our server, with the trace id to quote to support. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly traceId: string,
  ) {
    super(message);
  }
}

/**
 * Calls one of our Cloud Functions (POST, JSON). `traceId` goes in the X-Trace-Id header, so this
 * request can be found in the server logs together with the app's and Razorpay's part of the payment.
 */
export async function callFunction<T>(
  name: string,
  body: object,
  options: { token?: string; traceId: string },
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${functionsBase}/${name}`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-trace-id": options.traceId,
        ...(options.token ? { authorization: `Bearer ${options.token}` } : {}),
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, "Cannot reach the server. Check your internet connection and try again.", options.traceId);
  }
  const json = (await res.json().catch(() => ({}))) as { error?: string; traceId?: string };
  if (!res.ok) {
    throw new ApiError(res.status, json.error ?? "Something went wrong. Please try again.", json.traceId ?? options.traceId);
  }
  return json as T;
}
