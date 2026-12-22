import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { draftedMail } from "./inbound/notices";
import { button, mailPage, p, small } from "./mail-layout";
import { alreadyEmail, draftEmail, linkEmail } from "./sample-email";

const check = { key: "a", item: "Facts <match>", pass: false, note: "See note" };

describe("emails", () => {
  it("escapes everything a person or the model wrote", () => {
    const { html } = draftEmail({
      title: "T",
      body: "One <script>x</script>\n\nTwo",
      checks: [check],
      newsletter: { subject: "Rent & <b>", body: "Hello <img>", checks: [] },
    } as unknown as Parameters<typeof draftEmail>[0]);
    expect(html).not.toMatch(/<script|<img|<b>|<match>/);
    expect(html).toContain("Rent &amp; &lt;b&gt;");
    expect(draftedMail({ briefId: "1", title: "<i>x</i>", redactions: 2 }).html).not.toContain("<i>");
  });

  it("keeps the links", () => {
    expect(linkEmail("https://x.example/try?a=1&b=2").html).toContain('href="https://x.example/try?a=1&amp;b=2"');
    expect(alreadyEmail().html).toContain("/login");
  });

  // Supabase sends this one, so it is a file. It must match the shared layout.
  it("keeps the sign-in email in step with the layout", () => {
    const expected = mailPage(
      "Sign in to Junior",
      p("Use this button to sign in. It works for one hour.") +
        button("{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email", "Sign in") +
        p("Or enter this code on the sign-in page:") +
        '<p style="margin:0 0 24px;font-family:Menlo,Consolas,monospace;font-size:30px;line-height:1.2;letter-spacing:6px;color:#121815">{{ .Token }}</p>' +
        small("If you did not ask for this, you can ignore this email."),
    );
    expect(readFileSync("supabase/templates/magic_link.html", "utf8").trim()).toBe(expected);
  });
});
