import { CurrentProjectProvider } from "@/features/projects/current-project";

export default async function ProjectLayout({
    children,
    params,
}: LayoutProps<"/dashboard/[slug]">) {
    const { slug } = await params;
    return <CurrentProjectProvider slug={slug}>{children}</CurrentProjectProvider>;
}
