import { z } from "zod";
import { request } from "@/lib/http";

const apiKeySchema = z.object({
    id: z.string(),
    name: z.string(),
    keyPrefix: z.string(),
    lastUsedAt: z.string().nullable(),
    createdAt: z.string(),
});
export type ApiKey = z.infer<typeof apiKeySchema>;

export const apiKeysApi = {
    list: (projectId: string) =>
        request(
            `/projects/${projectId}/api-keys`,
            z.object({ apiKeys: z.array(apiKeySchema) }),
        ).then((r) => r.apiKeys),

    /** The full key is in this response and nowhere else, ever. */
    create: (projectId: string, name: string) =>
        request(`/projects/${projectId}/api-keys`, z.object({ key: z.string() }), {
            method: "POST",
            json: { name },
        }).then((r) => r.key),
};

export const apiKeyForm = z.object({
    name: z.string().trim().min(1, "Name the key after where it will run"),
});
