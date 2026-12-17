import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { GeistSerif } from "geist/font/serif";
import { Toaster } from "sonner";
import "./globals.css";
import { cn } from "@/lib/utils";
import { QueryProvider } from "@/lib/query-client";

// Geist Serif carries titles and key numbers; Instrument Sans everything else.
const instrumentSans = Instrument_Sans({
    subsets: ["latin"],
    variable: "--font-instrument-sans",
});

export const metadata: Metadata = {
    title: {
        default: "PocketStrip",
        template: "%s · PocketStrip",
    },
    description:
        "Subscription billing on the payment provider you already use. Plans, customers, subscriptions and access checks through one small API.",
};

export const viewport: Viewport = {
    themeColor: "#ffffff",
    width: "device-width",
    initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={cn(
                "h-full antialiased",
                instrumentSans.variable,
                GeistSerif.variable,
                GeistMono.variable,
            )}
        >
            <body className="min-h-full">
                <QueryProvider>{children}</QueryProvider>
                <Toaster
                    position="bottom-center"
                    toastOptions={{
                        classNames: {
                            toast: "!rounded-xl !border-0 !bg-foreground !text-background !font-sans !text-[14px] !shadow-none",
                        },
                    }}
                />
            </body>
        </html>
    );
}
