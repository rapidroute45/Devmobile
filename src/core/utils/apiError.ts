import { AxiosError } from "axios";

/**
 * Pulls a readable message from API error responses for UI alerts.
 */
function readErrorMessage(data: unknown): string | undefined {
  if (typeof data !== "object" || data === null) return undefined;
  const body = data as Record<string, unknown>;
  if (typeof body.message === "string" && body.message.trim()) return body.message;
  if (typeof body.error === "string" && body.error.trim()) return body.error;
  if (typeof body.error === "object" && body.error !== null) {
    const nested = body.error as Record<string, unknown>;
    if (typeof nested.message === "string" && nested.message.trim()) return nested.message;
  }
  return undefined;
}

export function getApiErrorMessage(error: unknown, fallback = "Something went wrong") {
  if (error instanceof AxiosError) {
    const fromBody = readErrorMessage(error.response?.data);
    if (fromBody) return fromBody;
    if (error.response?.status === 409) {
      return "This action conflicts with an existing record. Change the driver, date, or route and try again.";
    }
    if (error.message) return error.message;
  }
  if (error instanceof Error) return error.message;
  return fallback;
}
