// The look of every email Junior sends to a lawyer: the green bar, the
// wordmark and one lime button. Tables and inline styles, because email apps
// ignore most other CSS. Client newsletters use the lawyer's own brand instead.

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const FONT = "font-family:Geist,Helvetica,Arial,sans-serif";

/** A paragraph. Takes HTML, so escape anything a person wrote first. */
export const p = (html: string) => `<p style="margin:0 0 16px;${FONT};font-size:16px;line-height:1.55;color:#3A443E">${html}</p>`;

export const small = (html: string) => `<p style="margin:0 0 16px;${FONT};font-size:14px;line-height:1.5;color:#5B665F">${html}</p>`;

export const h2 = (html: string) =>
  `<h2 style="margin:32px 0 12px;${FONT};font-size:22px;line-height:1.2;font-weight:500;letter-spacing:-0.5px;color:#121815">${html}</h2>`;

export const button = (href: string, label: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px"><tr><td bgcolor="#BAF568" style="background:#BAF568;border-radius:999px"><a href="${esc(href)}" style="display:inline-block;padding:14px 26px;${FONT};font-size:16px;line-height:1.2;font-weight:600;color:#121815;text-decoration:none">${esc(label)}</a></td></tr></table>`;

/** A draft, set apart from the words around it. */
export const card = (html: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;border:1px solid #E1E7E2;border-radius:16px;border-collapse:separate"><tr><td style="padding:22px 22px 10px;${FONT};font-size:16px;line-height:1.6;color:#121815">${html}</td></tr></table>`;

export function mailPage(heading: string, content: string): string {
  return `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(heading)}</title></head>
<body style="margin:0;padding:0;background:#EEF2EE">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#EEF2EE"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;border-collapse:separate">
<tr><td bgcolor="#103D30" style="background:#103D30;border-radius:20px 20px 0 0;padding:22px 28px;${FONT};color:#FFFFFF"><span style="display:inline-block;padding-bottom:3px;border-bottom:3px solid #BAF568;font-size:26px;line-height:1;font-weight:600;letter-spacing:-1.4px">junior</span><span style="padding-left:10px;font-size:13px;color:#C3D0CA">by Lawgistics</span></td></tr>
<tr><td bgcolor="#FFFFFF" style="background:#FFFFFF;border-radius:0 0 20px 20px;padding:34px 28px 18px">
<h1 style="margin:0 0 18px;${FONT};font-size:32px;line-height:1.08;font-weight:500;letter-spacing:-1.2px;color:#121815">${esc(heading)}</h1>
${content}
</td></tr>
</table></td></tr></table>
</body></html>`;
}
