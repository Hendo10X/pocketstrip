import { z } from "zod";
import { request } from "@/lib/http";

export const roleSchema = z.enum(["owner", "admin", "viewer"]);
export type Role = z.infer<typeof roleSchema>;

export const projectSchema = z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
});
export type Project = z.infer<typeof projectSchema>;

const membershipSchema = z.object({ project: projectSchema, role: roleSchema });
export type Membership = z.infer<typeof membershipSchema>;

export const projectsApi = {
    list: () =>
        request("/projects", z.object({ projects: z.array(membershipSchema) })).then(
            (r) => r.projects,
        ),

    bySlug: (slug: string) =>
        request(`/projects/by-slug/${encodeURIComponent(slug)}`, membershipSchema),

    create: (name: string) =>
        request("/projects", z.object({ project: projectSchema }), {
            method: "POST",
            json: { name },
        }).then((r) => r.project),
};

/** Owners and admins change billing setup; viewers only look. */
export function canManage(role: Role) {
    return role === "owner" || role === "admin";
}
