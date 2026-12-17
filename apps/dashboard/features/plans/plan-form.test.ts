import { describe, expect, test } from "bun:test";
import { parseFeatures, planForm } from "./plan-form";

describe("parseFeatures", () => {
    test("reads keys and optional limits", () => {
        expect(parseFeatures("reports, seats:5 ,, api_calls: 10000")).toEqual([
            { key: "reports" },
            { key: "seats", limit: 5 },
            { key: "api_calls", limit: 10000 },
        ]);
    });

    test("ignores a limit that isn't a number", () => {
        expect(parseFeatures("seats:many")).toEqual([{ key: "seats" }]);
    });
});

describe("planForm", () => {
    const base = {
        name: " Pro ",
        price: "29.99",
        currency: "usd",
        billingInterval: "month",
        trialDays: "",
        features: "reports",
    };

    test("turns form strings into API input in minor units", () => {
        expect(planForm.parse(base)).toEqual({
            name: "Pro",
            price: 2999,
            currency: "usd",
            billingInterval: "month",
            trialDays: 0,
            features: [{ key: "reports" }],
        });
    });

    test("rejects a missing name and a bad price", () => {
        const result = planForm.safeParse({ ...base, name: " ", price: "abc" });
        expect(result.success).toBe(false);
        const fields = result.error?.issues.map((i) => i.path[0]);
        expect(fields).toContain("name");
        expect(fields).toContain("price");
    });
});
