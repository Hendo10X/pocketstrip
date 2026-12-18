"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { List, ListRow, Notice, PageHeader, RowTitle, Section } from "@/components/page";
import { formatDate } from "@/lib/format";
import { useCurrentProject } from "@/features/projects/current-project";
import { useApiKeys } from "./queries";
import { CreateKeyDialog } from "./create-key-dialog";

const EXAMPLE = `import { Pocket } from "@pocketstrip/sdk";

const pocket = new Pocket({ apiKey: process.env.POCKETSTRIP_KEY });

const { hasAccess } = await pocket.access(customerId, "reports");`;

export function DevelopersView() {
    const { project, canManage } = useCurrentProject();
    const keys = useApiKeys(project.id);
    const [creating, setCreating] = useState(false);

    const newKey = canManage && (
        <Button onClick={() => setCreating(true)}>New API key</Button>
    );

    return (
        <>
            <PageHeader
                title="Developers"
                description="API keys let your server create customers, start checkouts and check access."
                action={keys.data?.length ? newKey : undefined}
            />

            <Section title="API keys">
                {keys.isPending ? (
                    <Skeleton className="h-28" />
                ) : keys.isError ? (
                    <Notice title="Keys didn't load" body={keys.error.message} />
                ) : keys.data.length === 0 ? (
                    <Notice
                        title="No API keys yet"
                        body="Create one to connect your app. You'll see the full key once, right after creating it."
                        action={newKey}
                    />
                ) : (
                    <List>
                        {keys.data.map((key) => (
                            <ListRow key={key.id}>
                                <RowTitle
                                    title={key.name}
                                    detail={`${key.keyPrefix}… · created ${formatDate(key.createdAt)}`}
                                />
                                <p className="text-[13px] text-muted-foreground">
                                    {key.lastUsedAt
                                        ? `Last used ${formatDate(key.lastUsedAt)}`
                                        : "Never used"}
                                </p>
                            </ListRow>
                        ))}
                    </List>
                )}
            </Section>

            <Section title="Check access from your server">
                <pre className="overflow-x-auto rounded-xl bg-surface p-5 font-mono text-[13px] leading-relaxed">
                    <code>{EXAMPLE}</code>
                </pre>
            </Section>

            {creating && (
                <CreateKeyDialog projectId={project.id} onClose={() => setCreating(false)} />
            )}
        </>
    );
}
