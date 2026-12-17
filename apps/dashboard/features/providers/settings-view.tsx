"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CopyField } from "@/components/copy-field";
import { Notice, PageHeader, Section } from "@/components/page";
import { formatDate } from "@/lib/format";
import { useCurrentProject } from "@/features/projects/current-project";
import { PROVIDERS, providerName, type Connection, type ProviderName } from "./api";
import { useDisconnectProvider, useProviders } from "./queries";
import { ConnectDialog } from "./connect-dialog";

function connectionLine(connection: Connection | undefined, onlyOne: boolean) {
    if (!connection) return "Not connected";
    const parts = [`Connected ${formatDate(connection.createdAt)}`, connection.keyHint];
    if (connection.isDefault && !onlyOne) parts.push("used for new checkouts");
    return parts.join(" · ");
}

export function SettingsView() {
    const { project, canManage } = useCurrentProject();
    const providers = useProviders(project.id);
    const disconnect = useDisconnectProvider(project.id);
    const [connecting, setConnecting] = useState<ProviderName | null>(null);

    const connections = new Map(
        (providers.data?.providers ?? []).map((c) => [c.provider, c] as const),
    );

    return (
        <>
            <PageHeader
                title="Settings"
                description="Connect the payment provider that takes the money, and find the IDs your code needs."
            />

            <Section title="Payment providers">
                {providers.isPending ? (
                    <Skeleton className="h-36" />
                ) : providers.isError ? (
                    <Notice title="Providers didn't load" body={providers.error.message} />
                ) : (
                    <div className="flex flex-col gap-2">
                        {providerName.options.map((id) => {
                            const meta = PROVIDERS[id];
                            const connection = connections.get(id);
                            return (
                                <div
                                    key={id}
                                    className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 rounded-xl bg-surface p-5"
                                >
                                    <div className="min-w-0 flex-1 basis-64">
                                        <p className="font-medium">{meta.name}</p>
                                        <p className="mt-0.5 text-muted-foreground">
                                            {meta.description}
                                        </p>
                                        <p className="mt-3 text-[13px] break-words">
                                            {connectionLine(connection, connections.size === 1)}
                                        </p>
                                        {meta.caveat && (
                                            <p className="mt-1 text-[13px] text-muted-foreground">
                                                {meta.caveat}
                                            </p>
                                        )}
                                    </div>
                                    {canManage && (
                                        <div className="flex gap-2">
                                            {connection && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    disabled={disconnect.isPending}
                                                    onClick={() =>
                                                        disconnect.mutate(id, {
                                                            onSuccess: () =>
                                                                toast.success(`${meta.name} disconnected`),
                                                            onError: (err) => toast.error(err.message),
                                                        })
                                                    }
                                                >
                                                    Disconnect
                                                </Button>
                                            )}
                                            <Button
                                                size="sm"
                                                variant={connection ? "secondary" : "default"}
                                                className={connection ? "bg-background" : undefined}
                                                onClick={() => setConnecting(id)}
                                            >
                                                {connection ? "Replace keys" : "Connect"}
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                        {!canManage && (
                            <p className="text-[13px] text-muted-foreground">
                                Only project owners and admins can change providers.
                            </p>
                        )}
                    </div>
                )}
            </Section>

            <Section title="Project">
                <dl className="flex flex-col gap-4">
                    <div>
                        <dt className="text-[13px] text-muted-foreground">Name</dt>
                        <dd className="mt-1 break-words">{project.name}</dd>
                    </div>
                    <div>
                        <dt className="text-[13px] text-muted-foreground">
                            Project ID, used in API calls
                        </dt>
                        <dd className="mt-1.5">
                            <CopyField value={project.id} label="Project ID" />
                        </dd>
                    </div>
                </dl>
            </Section>

            {connecting && providers.data && (
                <ConnectDialog
                    projectId={project.id}
                    provider={connecting}
                    webhookUrl={providers.data.webhookUrls[connecting]}
                    offerDefault={
                        connections.size > 0 && !connections.get(connecting)?.isDefault
                    }
                    onClose={() => setConnecting(null)}
                />
            )}
        </>
    );
}
