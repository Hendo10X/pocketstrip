import type { Metadata } from "next";
import { MessagePage } from "@/components/message-page";

export const metadata: Metadata = { title: "Payment received" };

export default function CheckoutSuccessPage() {
    return (
        <MessagePage
            title="You're all set"
            body="Your payment went through and your subscription is being switched on. You can close this tab."
        />
    );
}
