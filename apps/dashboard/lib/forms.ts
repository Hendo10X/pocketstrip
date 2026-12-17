import type { z } from "zod";

export type FieldErrors = Record<string, string | undefined>;

type Parsed<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors };

/**
 * Reads a submitted form and validates it with `schema` — the single place a
 * form's raw strings become typed input. Returns the first message per field.
 */
export function parseForm<S extends z.ZodTypeAny>(
    form: HTMLFormElement,
    schema: S,
): Parsed<z.output<S>> {
    const values = Object.fromEntries(new FormData(form));
    const result = schema.safeParse(values);
    if (result.success) return { ok: true, data: result.data };

    const errors: FieldErrors = {};
    for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        errors[key] ??= issue.message;
    }
    return { ok: false, errors };
}
