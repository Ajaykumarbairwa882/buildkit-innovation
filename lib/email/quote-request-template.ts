export type QuoteRequest = {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] ?? character);
}

export function createQuoteRequestEmail(request: QuoteRequest) {
  const safe = {
    name: escapeHtml(request.name),
    email: escapeHtml(request.email),
    company: escapeHtml(request.company || "Not provided"),
    phone: escapeHtml(request.phone || "Not provided"),
    service: escapeHtml(request.service || "Not selected"),
    budget: escapeHtml(request.budget || "Not provided"),
    message: escapeHtml(request.message).replace(/\r?\n/g, "<br />"),
  };

  const fields = [
    ["Name", safe.name],
    ["Email", safe.email],
    ["Company", safe.company],
    ["Phone", safe.phone],
    ["Service", safe.service],
    ["Budget", safe.budget],
  ];
  const fieldRows = fields.map(([label, value]) =>
    '<tr><td style="padding:11px 12px;border-bottom:1px solid #e9e9e9;color:#777;font:11px Arial,sans-serif;width:125px;">' +
    label +
    '</td><td style="padding:11px 12px;border-bottom:1px solid #e9e9e9;color:#171717;font:13px Arial,sans-serif;font-weight:600;">' +
    value +
    '</td></tr>',
  ).join("");

  const html = [
    '<!doctype html><html lang="en"><body style="margin:0;padding:32px 12px;background:#f3f3f3;color:#171717;font-family:Arial,Helvetica,sans-serif;">',
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #e4e4e4;">',
    '<tr><td style="height:5px;background:#14d9c9;font-size:0;line-height:0;">&nbsp;</td></tr>',
    '<tr><td style="padding:28px 30px 24px;background:#0a0a0a;color:#fff;">',
    '<div style="font:10px Arial,sans-serif;letter-spacing:2px;color:#14d9c9;">BUILDKIT / INNOVATION</div>',
    '<h1 style="margin:14px 0 6px;font-size:24px;line-height:1.25;font-weight:600;">New project enquiry</h1>',
    '<p style="margin:0;color:#c7c7c7;font-size:13px;line-height:1.6;">A quote request was submitted from the website.</p>',
    '</td></tr><tr><td style="padding:26px 30px 10px;">',
    '<div style="margin-bottom:12px;color:#777;font:10px Arial,sans-serif;letter-spacing:1.5px;">CONTACT DETAILS</div>',
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-top:1px solid #e9e9e9;">',
    fieldRows,
    '</table></td></tr><tr><td style="padding:23px 30px 30px;">',
    '<div style="margin-bottom:11px;color:#777;font:10px Arial,sans-serif;letter-spacing:1.5px;">PROJECT DETAILS</div>',
    '<div style="padding:17px;background:#f5f5f5;border-left:3px solid #14d9c9;color:#292929;font-size:13px;line-height:1.75;">',
    safe.message,
    '</div><p style="margin:22px 0 0;font-size:12px;line-height:1.6;">',
    '<a href="mailto:' + encodeURIComponent(request.email) + '" style="color:#111;font-weight:700;text-decoration:underline;">Reply to ' + safe.name + '</a>',
    '</p></td></tr><tr><td style="padding:15px 30px;border-top:1px solid #e9e9e9;color:#888;font-size:10px;line-height:1.6;">BuildKit Innovation · Website quote form</td></tr>',
    '</table></body></html>',
  ].join("");

  return {
    subject: "New quote request from " + request.name.replace(/[\r\n]/g, " "),
    text: [
      "BUILDKIT INNOVATION — NEW PROJECT ENQUIRY",
      "",
      "Name: " + request.name,
      "Email: " + request.email,
      "Company: " + (request.company || "Not provided"),
      "Phone: " + (request.phone || "Not provided"),
      "Service: " + (request.service || "Not selected"),
      "Budget: " + (request.budget || "Not provided"),
      "",
      "PROJECT DETAILS",
      request.message,
    ].join("\n"),
    html,
  };
}
