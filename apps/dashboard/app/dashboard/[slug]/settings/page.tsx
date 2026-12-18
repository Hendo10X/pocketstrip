import type { Metadata } from "next";
import { SettingsView } from "@/features/providers/settings-view";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
    return <SettingsView />;
}
