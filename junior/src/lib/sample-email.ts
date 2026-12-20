import { siteUrl } from "@/lib/env";
import type { SampleDraft } from "@/lib/junior/sample";
import type { Check } from "@/lib/types";

// The two emails of the free sample. Plain, short, no tracking.

export interface Mail {
  subject: string;
  text: string;
  html: string;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const FONT = "font-family:Helvetica,Arial,sans-serif;color:#171B28";
const p = (html: string, extra = "") => `<p style="${FONT};font-size:16px;line-height:1.5;${extra}">${html}</p>`;

export function linkEmail(link: string): Mail {
  return {
    subject: "Confirm your free drafts from Junior",
    text: `You asked Junior for your free drafts. Open this link and press the button to get them:\n\n${link}\n\nThe link works for three days. If you did not ask for this, ignore this email and nothing will happen.\n\nJunior by Lawgistics`,
    html:
      p("You asked Junior for your free drafts. Open this link and press the button to get them.") +
      p(`<a href="${esc(link)}" style="${FONT}">Get my free drafts</a>`) +
      p("The link works for three days. If you did not ask for this, ignore this email and nothing will happen.", "font-size:13px;color:#555"),
  };
}

export function alreadyEmail(): Mail {
  const link = `${siteUrl()}/login`;
  return {
    subject: "You have already had your free drafts from Junior",
    text: `The free drafts are once per person, and this email address has already had them. To write more, sign up here:\n\n${link}\n\nJunior by Lawgistics`,
    html:
      p("The free drafts are once per person, and this email address has already had them.") +
      p(`To write more, <a href="${esc(link)}" style="${FONT}">sign up here</a>.`),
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

const box = (inner: string) =>
  `<div style="${FONT};font-size:16px;line-height:1.55;border:1px solid #d9d4c7;padding:16px;margin:0 0 16px">${inner}</div>`;

function checkText(checks: Check[]): string[] {
  return checkLines(checks).map((c) => `- ${c.pass ? "Passed" : "Look closely"}: ${c.item}. ${c.note}`);
}

function checkHtml(checks: Check[]): string {
  return (
    p("<strong>What Junior checked</strong>", "margin-bottom:4px") +
    `<ul style="${FONT};font-size:15px;line-height:1.5;margin:0 0 24px;padding-left:20px">${checkLines(checks)
      .map((c) => `<li><strong>${c.pass ? "Passed" : "Look closely"}:</strong> ${esc(c.item)}. ${esc(c.note)}</li>`)
      .join("")}</ul>`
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

  const html =
    p(intro) +
    p("<strong>LinkedIn post</strong>", "margin-bottom:4px") +
    box(paras(draft.body)) +
    checkHtml(draft.checks) +
    (letter
      ? p("<strong>Client newsletter</strong>", "margin-bottom:4px") +
        box(`<p style="margin:0 0 12px;font-weight:bold">${esc(letter.subject)}</p>${paras(letter.body)}`) +
        checkHtml(letter.checks)
      : "") +
    p("These are first drafts. Check every fact against your source before you use them.") +
    p(`To edit, approve and schedule drafts like these, <a href="${esc(link)}" style="${FONT}">sign up with this email address</a>.`);

  return { subject: letter ? "Your free drafts from Junior" : "Your free LinkedIn draft from Junior", text, html };
}
