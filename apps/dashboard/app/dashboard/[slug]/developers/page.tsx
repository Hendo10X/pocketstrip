import type { Metadata } from "next";
import { DevelopersView } from "@/features/api-keys/developers-view";

export const metadata: Metadata = { title: "Developers" };

export default function Page() {
    return <DevelopersView />;
}
