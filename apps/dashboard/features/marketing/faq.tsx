"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";

/* Every answer here describes what the code does today. */
const QUESTIONS = [
    {
        q: "Does PocketStrip hold my money?",
        a: "No. Checkout runs on your own Stripe or Paystack account, so payments land there. PocketStrip keeps the records: plans, customers, subscriptions and invoices.",
    },
    {
        q: "Which payment providers can I use?",
        a: "Stripe and Paystack. With Paystack you can take payments, see failures and cancel today; automatic renewals are the next piece being built.",
    },
    {
        q: "How do I try it without real money?",
        a: "Connect your Stripe test keys, create a plan, and pay at checkout with the test card 4242\u00a04242\u00a04242\u00a04242. The subscription goes live in your dashboard a moment later.",
    },
    {
        q: "What happens when a payment fails?",
        a: "The subscription moves to past due and access checks start returning false. When a later payment succeeds it becomes active again, with no code on your side.",
    },
    {
        q: "Can customers cancel at the end of their period?",
        a: "Yes. Cancel immediately or at the end of the current period, from the dashboard. Access continues until the subscription actually ends.",
    },
    {
        q: "How are my provider keys stored?",
        a: "Keys are checked with the provider when you add them, then encrypted before they're saved. The dashboard only ever shows a masked version.",
    },
];

export function Faq() {
    const [open, setOpen] = useState<number | null>(0);

    return (
        <ul className="flex flex-col gap-2">
            {QUESTIONS.map((item, i) => {
                const expanded = open === i;
                const panelId = `faq-${i}`;
                return (
                    <li key={item.q} className="rounded-xl bg-surface">
                        <button
                            type="button"
                            aria-expanded={expanded}
                            aria-controls={panelId}
                            onClick={() => setOpen(expanded ? null : i)}
                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium"
                        >
                            {item.q}
                            <HugeiconsIcon
                                icon={PlusSignIcon}
                                size={16}
                                className={cn(
                                    "shrink-0 transition-transform duration-200 ease-[var(--ease-out)]",
                                    expanded && "rotate-45",
                                )}
                            />
                        </button>
                        <AnimatePresence initial={false}>
                            {expanded && (
                                <motion.div
                                    id={panelId}
                                    initial={{ height: 0 }}
                                    animate={{ height: "auto" }}
                                    exit={{ height: 0 }}
                                    transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                                    className="overflow-hidden"
                                >
                                    <p className="max-w-[40rem] px-5 pb-5 text-muted-foreground">
                                        {item.a}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </li>
                );
            })}
        </ul>
    );
}
