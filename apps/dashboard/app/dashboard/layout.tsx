import { AppShell } from "@/features/shell/app-shell";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
    return <AppShell>{children}</AppShell>;
}
