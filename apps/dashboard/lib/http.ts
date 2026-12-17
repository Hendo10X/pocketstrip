import { z } from "zod";

export const API_URL =
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

/** A failed API call, with the API's own message when it sent one. */
export class ApiError extends Error {
    constructor(
        message: string,
        readonly status: number,
    ) {
        super(message);
        this.name = "ApiError";
    }
}

const errorBody = z.object({ error: z.string() });

type RequestOptions = Omit<RequestInit, "body"> & { json?: unknown };

/**
 * The one way the dashboard talks to the API. Every response is parsed with
 * `schema`, so a shape change in the API fails here, loudly, instead of
 * surfacing as `undefined` somewhere in the UI. Works on server and client.
 */
export async function request<S extends z.ZodTypeAny>(
    path: string,
    schema: S,
    { json, headers, ...init }: RequestOptions = {},
): Promise<z.infer<S>> {
    const res = await fetch(`${API_URL}${path}`, {
        ...init,
        credentials: "include",
        headers: { "Content-Type": "application/json", ...headers },
        body: json === undefined ? undefined : JSON.stringify(json),
    }).catch(() => {
        throw new ApiError("Can't reach the PocketStrip API. Is it running?", 0);
    });

    const body: unknown = await res.json().catch(() => null);

    if (!res.ok) {
        const parsed = errorBody.safeParse(body);
        throw new ApiError(
            parsed.success ? parsed.data.error : res.statusText || "Request failed",
            res.status,
        );
    }

    const parsed = schema.safeParse(body);
    if (!parsed.success) {
        console.error(`Unexpected response from ${path}`, parsed.error.issues);
        throw new ApiError("The server sent a response we couldn't read", 502);
    }
    return parsed.data;
}
