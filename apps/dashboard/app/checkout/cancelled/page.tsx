import type { Metadata } from "next";
import { MessagePage } from "@/components/message-page";

export const metadata: Metadata = { title: "Checkout cancelled" };

export default function CheckoutCancelledPage() {
    return (
        <MessagePage
            title="Checkout cancelled"
            body="Nothing was charged. You can close this tab and try again whenever you're ready."
        />
    );
}
