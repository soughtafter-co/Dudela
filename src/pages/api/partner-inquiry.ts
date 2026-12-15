import type { APIContext } from "astro";
import { sendLoopsEvent } from "../../lib/loops";
import { sendEmail } from "../../lib/email";

export const prerender = false;

// Handles the sponsorship/partnership inquiry form on /partners. Deliberately
// its own endpoint, not routed through lead-magnet.ts, even though the
// plumbing (Sheet log, Loops event, confirmation email, internal notify)
// mirrors it and turn-application.ts closely. A brand asking about a
// newsletter or podcast placement is a fundamentally different kind of
// contact than a dad signing up for free content, and John was explicit
// that sponsor inquiries need to stay separate from consumer newsletter
// subscriptions rather than sharing a list or a tag.
//
// Required Cloudflare secrets: LOOPS_API_KEY, RESEND_API_KEY, RESEND_FROM_EMAIL,
// NOTIFY_EMAIL (optional, defaults to dude@thedudelaco.com).
//
// 2026-12-09: /partners now takes guest pitches as well as sponsor
// inquiries (inquiryType: guest | sponsor | other), plus a sponsor package
// and "how did you find us".
//
// 2026-12-15: rows now go to John and Mike's "Dudela Podcast Guests" Google
// Sheet through a small Apps Script web app bound to that sheet (code and
// setup steps in scripts/guest-sheet-apps-script.gs). The script writes the
// raw row to a Submissions tab and adds a "New" row to the Scoring tab, so
// every pitch is waiting to be scored without anyone copying it over. This
// replaces the old append to a "Podcast Inquiries" tab of GOOGLE_SHEET_ID,
// which failed quietly whenever that tab was missing.
// Extra Cloudflare secrets: GUEST_SHEET_WEBHOOK_URL (the web app /exec URL)
// and GUEST_SHEET_WEBHOOK_TOKEN (must match TOKEN in the script's
// properties). If they aren't set, the sheet step is skipped and the Loops
// event and both emails still fire.

function typeLabel(t: string) {
  if (t === "guest") return "guest";
  if (t === "sponsor") return "sponsor";
  return "partnership";
}

function emailShell(innerHtml: string) {
  return `
    <div style="background:#12180f;padding:40px 16px;font-family:Arial,Helvetica,sans-serif;">
      <div style="max-width:460px;margin:0 auto;background:#f5efe3;border-radius:14px;overflow:hidden;">
        <div style="background:#1c2319;padding:26px 32px;text-align:center;">
          <img src="https://thedudelaco.com/logo/dudela-logo-white-full.png" alt="Dudela" style="height:36px;width:auto;display:inline-block;" />
        </div>
        <div style="padding:36px 32px;">
          ${innerHtml}
        </div>
        <div style="padding:0 32px 28px;">
          <p style="color:#8a9280;font-size:12px;line-height:1.5;margin:0;border-top:1px solid #e2d9c4;padding-top:16px;">
            The Dudela Co. &middot; Partnerships &middot;
            <a href="https://thedudelaco.com" style="color:#8a9280;">thedudelaco.com</a>
          </p>
        </div>
      </div>
    </div>
  `;
}

function inquirerConfirmationHtml(name: string, inquiryType: string) {
  const firstName = name ? name.split(" ")[0] : "there";
  return emailShell(`
    <p style="color:#1c2319;font-size:17px;line-height:1.6;margin:0 0 18px;">Hey ${firstName},</p>
    <p style="color:#1c2319;font-size:17px;line-height:1.6;margin:0 0 18px;">
      Thanks for reaching out ${inquiryType === "guest" ? "about coming on The Dudela Podcast" : "about partnering with Dudela"}. John or Mike personally reads every
      one of these, not a sales team, so it may take a couple of days to get back to you.
    </p>
    <p style="color:#1c2319;font-size:17px;line-height:1.6;margin:0 0 18px;">
      We'll reply with next steps, or a straight "not a fit right now" if that's the honest
      answer.
    </p>
    <p style="color:#1c2319;font-size:15px;margin:26px 0 0;">— John &amp; Mike, Dudela</p>
  `);
}

function notifyEmailHtml(opts: {
  name: string;
  email: string;
  company: string;
  website: string;
  placement: string;
  timing: string;
  inquiryType: string;
  pkg: string;
  howFound: string;
  foundDetail: string;
  source: string;
}) {
  return `
    <div style="font-family: sans-serif; color: #1c2319; max-width: 560px;">
      <p style="font-size:16px;"><strong>New ${typeLabel(opts.inquiryType)} inquiry — ${opts.company || opts.name || "(no company given)"}</strong></p>
      <p>
        Name: ${opts.name || "(not given)"}<br/>
        Email: ${opts.email}<br/>
        Company: ${opts.company || "(not given)"}<br/>
        Website: ${opts.website || "(not given)"}<br/>
        Type: ${typeLabel(opts.inquiryType)}<br/>
        Package: ${opts.pkg || "(n/a)"}<br/>
        Found us via: ${opts.howFound || "(not given)"}${opts.foundDetail ? ` (${opts.foundDetail})` : ""}<br/>
        Timing: ${opts.timing || "(not given)"}<br/>
        Source: ${opts.source || "(unknown)"}
      </p>
      <p><strong>Placement or idea:</strong><br/>${(opts.placement || "(not given)").replace(/\n/g, "<br/>")}</p>
    </div>
  `;
}

export async function POST({ request, locals }: APIContext) {
  const env = (locals as any).runtime.env;

  let body: Record<string, string>;
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    body = await request.json();
  } else {
    const form = await request.formData();
    body = Object.fromEntries(form.entries()) as Record<string, string>;
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const company = (body.company || "").trim();
  const website = (body.website || "").trim();
  const placement = (body.placement || "").trim();
  const timing = (body.timing || "").trim();
  const inquiryType = ["guest", "sponsor", "other"].includes(body.inquiryType) ? body.inquiryType : "other";
  const pkg = inquiryType === "sponsor" ? (body.package || "").trim() : "";
  const howFound = (body.howFound || "").trim();
  const foundDetail = (body.foundDetail || "").trim();
  const source = (body.source || "/partners").trim();

  if (!email || !email.includes("@")) {
    return new Response(JSON.stringify({ ok: false, error: "A valid email is required." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
  if (!name) {
    return new Response(JSON.stringify({ ok: false, error: "Name is required." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const errors: string[] = [];

  if (env.GUEST_SHEET_WEBHOOK_URL) {
    try {
      const res = await fetch(env.GUEST_SHEET_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          token: env.GUEST_SHEET_WEBHOOK_TOKEN || "",
          timestamp: new Date().toISOString(),
          type: typeLabel(inquiryType),
          name,
          email,
          organization: company,
          website,
          package: pkg,
          topic: placement,
          howFound,
          foundDetail,
          timing,
          source,
        }),
      });
      const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !out?.ok) throw new Error(`Guest sheet webhook: ${res.status} ${out?.error || ""}`);
    } catch (err) {
      // Logged, not fatal: the event + both emails below still fire.
      console.error("Partner inquiry sheet log failed:", err);
      errors.push("sheet");
    }
  } else {
    errors.push("sheet-not-configured");
  }

  try {
    const result = await sendLoopsEvent(env, { email, name, magnet: `${inquiryType}-inquiry`, source });
    if (!result) errors.push("loops");
  } catch (err) {
    console.error("Partner inquiry Loops event failed:", err);
    errors.push("loops");
  }

  try {
    await sendEmail(env, {
      to: email,
      subject: inquiryType === "guest" ? "Got your guest pitch" : "Got your inquiry",
      html: inquirerConfirmationHtml(name, inquiryType),
    });
  } catch (err) {
    console.error("Partner inquiry confirmation email failed:", err);
    errors.push("confirmation-email");
  }

  try {
    await sendEmail(env, {
      to: env.NOTIFY_EMAIL || "dude@thedudelaco.com",
      subject: `New ${typeLabel(inquiryType)} inquiry — ${company || name} (${email})`,
      html: notifyEmailHtml({ name, email, company, website, placement, timing, inquiryType, pkg, howFound, foundDetail, source }),
      replyTo: email,
    });
  } catch (err) {
    console.error("Partner inquiry internal notification failed:", err);
    errors.push("notify-email");
  }

  return new Response(JSON.stringify({ ok: true, warnings: errors }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
