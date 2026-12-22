import { siteUrl } from "@/lib/env";
import { button, esc, mailPage, p, small } from "@/lib/mail-layout";
import type { Mail } from "@/lib/sample-email";

// What Junior writes back to a lawyer who emailed it. Only ever sent to the
// address of a signed-in lawyer, never to an unknown sender.

export function draftedMail({ briefId, title, redactions }: { briefId: string; title: string; redactions: number }): Mail {
  const link = `${siteUrl()}/briefs/${briefId}`;
  const removed = redactions
    ? `Junior removed ${redactions} personal detail${redactions === 1 ? "" : "s"} (such as names, IC numbers or phone numbers) before drafting. Read each post once more.`
    : "";
  return {
    subject: "Junior has drafted your posts",
    text: [
      `Junior drafted a LinkedIn post, an Instagram carousel, a Facebook post and a newsletter piece from your email${title ? `: ${title}` : ""}.`,
      "",
      `Review them here: ${link}`,
      "",
      removed,
      "Nothing is posted until you approve it.",
      "",
      "Junior by Lawgistics",
    ]
      .filter((line, i, all) => line !== "" || all[i - 1] !== "")
      .join("\n"),
    html: mailPage(
      "Your posts are ready to review",
      p(`Junior drafted a LinkedIn post, an Instagram carousel, a Facebook post and a newsletter piece from your email${title ? `: ${esc(title)}` : ""}.`) +
        (removed ? p(esc(removed)) : "") +
        button(link, "Review them") +
        small("Nothing is posted until you approve it."),
    ),
  };
}

export function couldNotUseMail(reason: string): Mail {
  return {
    subject: "Junior could not use your email",
    text: `${reason}\n\nJunior by Lawgistics`,
    html: mailPage("Junior could not use your email", p(esc(reason))),
  };
}
