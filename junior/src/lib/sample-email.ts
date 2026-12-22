import { siteUrl } from "@/lib/env";
import type { SampleDraft } from "@/lib/junior/sample";
import { button, card, esc, h2, mailPage, p, small } from "@/lib/mail-layout";
import type { Check } from "@/lib/types";

// The two emails of the free sample. Plain, short, no tracking.

export interface Mail {
  subject: string;
  text: string;
  html: string;
}

export function linkEmail(link: string): Mail {
  return {
    subject: "Confirm your free drafts from Junior",
    text: `You asked Junior for your free drafts. Open this link and press the button to get them:\n\n${link}\n\nThe link works for three days. If you did not ask for this, ignore this email and nothing will happen.\n\nJunior by Lawgistics`,
    html: mailPage(
      "Your free drafts are one step away",
      p("You asked Junior for your free drafts. Press the button, then confirm on the page that opens.") +
        button(link, "Get my free drafts") +
        small("The link works for three days. If you did not ask for this, ignore this email and nothing will happen."),
    ),
  };
}

export function alreadyEmail(): Mail {
  const link = `${siteUrl()}/login`;
  return {
    subject: "You have already had your free drafts from Junior",
    text: `The free drafts are once per person, and this email address has already had them. To write more, sign up here:\n\n${link}\n\nJunior by Lawgistics`,
    html: mailPage(
      "You have had your free drafts",
      p("The free drafts are once per person, and this email address has already had them. To write more, sign up.") +
        button(link, "Sign up"),
    ),
  };
}

function checkLines(checks: Check[]): Check[] {
  return [...checks.filter((c) => !c.pass), ...checks.filter((c) => c.pass)];
}

const paras = (body: string) =>
  body
    .split(/\n{2,}/)
    .map((para) => `<p style="margin:0 0 12px">${esc(para).replace(/\n/g, "<br>")}</p>`)
    .join("");

function checkText(checks: Check[]): string[] {
  return checkLines(checks).map((c) => `- ${c.pass ? "Passed" : "Look closely"}: ${c.item}. ${c.note}`);
}

function checkHtml(checks: Check[]): string {
  return (
    p('<strong style="color:#121815">What Junior checked</strong>') +
    checkLines(checks)
      .map((c) => small(`<strong style="color:${c.pass ? "#103D30" : "#A5391F"}">${c.pass ? "Passed" : "Look closely"}:</strong> ${esc(c.item)}. ${esc(c.note)}`))
      .join("")
  );
}

export function draftEmail(draft: SampleDraft): Mail {
  const link = `${siteUrl()}/login`;
  const letter = draft.newsletter;
  const intro = letter
    ? "Here are the two drafts Junior wrote from the text you sent: a LinkedIn post and a client newsletter."
    : "Here is the LinkedIn post Junior wrote from the text you sent.";

  const text = [
    intro,
    "",
    "LINKEDIN POST",
    "",
    draft.body,
    "",
    "What Junior checked:",
    ...checkText(draft.checks),
    ...(letter
      ? ["", "CLIENT NEWSLETTER", "", `Subject: ${letter.subject}`, "", letter.body, "", "What Junior checked:", ...checkText(letter.checks)]
      : []),
    "",
    "These are first drafts. Check every fact against your source before you use them.",
    "",
    `To edit, approve and schedule drafts like these, sign up with this email address: ${link}`,
    "",
    "Junior by Lawgistics",
  ].join("\n");

  const html = mailPage(
    letter ? "Your two drafts are ready" : "Your draft is ready",
    p(intro) +
      h2("LinkedIn post") +
      card(paras(draft.body)) +
      checkHtml(draft.checks) +
      (letter
        ? h2("Client newsletter") +
          card(`<p style="margin:0 0 12px;font-size:18px;font-weight:600">${esc(letter.subject)}</p>${paras(letter.body)}`) +
          checkHtml(letter.checks)
        : "") +
      h2("Use them with care") +
      p("These are first drafts. Check every fact against your source before you use them.") +
      p("To edit, approve and schedule drafts like these, sign up with this email address.") +
      button(link, "Sign up"),
  );

  return { subject: letter ? "Your free drafts from Junior" : "Your free LinkedIn draft from Junior", text, html };
}
