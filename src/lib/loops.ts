// Adds/updates a contact in Loops and fires an event to trigger the matching
// workflow (e.g. the welcome/nurture sequence, or a future Spit-Up Society flow).
// Docs: https://loops.so/docs/api-reference/send-event
//
// Using the "send event" endpoint instead of "create contact" on purpose: it
// upserts cleanly (a contact who signs up for the newsletter and later the
// free guide won't hit a 409 conflict), and the event itself is what triggers
// automations inside Loops — build one workflow per eventName below in the
// Loops dashboard (Workflows → New → "Event" trigger).

import { HAT_CATALOG, SHIRT_CATALOG } from "./printful";

export interface LoopsEnv {
  LOOPS_API_KEY: string;
}

// Custom contact properties (Dec 2026, "one clean database"). Every one of
// these exists in Loops (Settings → API → Contact properties); Loops rejects
// properties it doesn't know, so add a new one there BEFORE sending it here.
//
// The point: userGroup is a single field that every event overwrites, so it
// only ever shows a person's LAST action. These yes/no fields only ever get
// set to true, so a person's whole history stays visible and filterable
// (e.g. gotFreeGuide = true AND boughtPrepKit = false).
//   contactType      dad | guest | sponsor | partner
//   firstSource      page/source of their first ever signup (set once)
//   lastSource       page/source of their most recent signup
//   dueDate          baby's due date, when given
//   got<Magnet>      which freebies they took
//   bought<Product>  what they bought; isCustomer + firstPurchaseDate
//   isMember         Spit-Up Society (false again if they lapse)
type LoopsProps = Record<string, string | number | boolean>;

interface EventMapping {
  eventName: string;
  userGroup: string;
  props?: LoopsProps;
  // Set contactType on every event (inquiries). Dad events only fill it in
  // when it's empty, so a guest who grabs a freebie stays a guest.
  contactType?: string;
}


// Maps each site `magnet` value to a Loops event name + segment (userGroup).
// Keep this in sync with the tags in "Dudela Email System & Welcome Sequence.md".
export const LOOPS_EVENTS: Record<string, EventMapping> = {
  "free-guide": { eventName: "lead-free-guide", userGroup: "Lead – Free Guide", props: { gotFreeGuide: true } },
  // BabySense cross-promo (/babysense, Oct 2026). Same eventName as the free
  // guide on purpose, so the existing free-guide welcome/nurture workflow
  // still fires; only the userGroup differs, so these leads can be counted
  // and reported back to BabySense separately.
  "babysense-free-guide": { eventName: "lead-free-guide", userGroup: "Lead – BabySense", props: { gotFreeGuide: true, gotBabySense: true } },
  "babysense-giveaway": { eventName: "lead-free-guide", userGroup: "Lead – BabySense Giveaway", props: { gotFreeGuide: true, gotBabySense: true } },
  // These two were missing entirely — sendLoopsEvent() falls back to
  // LOOPS_EVENTS["newsletter"] for any unmapped magnet, so submitting either
  // form was silently tagging people "Lead – Newsletter" instead of
  // segmenting them by which magnet they actually opted into. Found this
  // while wiring up the Hospital Bag Checklist form; fixing sleep-guide's
  // mapping here too since it had the exact same gap since it shipped.
  "sleep-survival-guide": { eventName: "lead-sleep-guide", userGroup: "Lead – Sleep Guide", props: { gotSleepGuide: true } },
  "hospital-bag-checklist": { eventName: "lead-hospital-bag-checklist", userGroup: "Lead – Hospital Bag Checklist", props: { gotHospitalBag: true } },
  "birth-plan-template": { eventName: "lead-birth-plan-template", userGroup: "Lead – Birth Plan Template", props: { gotBirthPlan: true } },
  "baby-shower-checklist": { eventName: "lead-baby-shower-checklist", userGroup: "Lead – Baby Shower Checklist", props: { gotShowerChecklist: true } },
  "return-to-work-guide": { eventName: "lead-return-to-work-guide", userGroup: "Lead – Return-to-Work Guide", props: { gotReturnToWork: true } },
  "dad-challenges": { eventName: "lead-dad-challenges", userGroup: "Lead – Dad Challenges", props: { gotDadChallenges: true } },
  "newsletter": { eventName: "lead-newsletter", userGroup: "Lead – Newsletter", props: { joinedNewsletter: true } },
  "fall-cohort-waitlist": { eventName: "lead-fall-cohort", userGroup: "Lead – Fall Cohort" },
  "cohort-waitlist": { eventName: "lead-cohort-waitlist", userGroup: "Lead – Steady Dad Cohort" },
  // "hat-waitlist" removed — merch.astro no longer has a waitlist form (real
  // buy buttons + Stripe checkout replaced it), so nothing posts this magnet
  // value anymore. Hat purchases are tracked via PURCHASE_EVENTS below instead.
  //
  // The Turn is a screened, high-ticket 1:1 offer, not a free-magnet signup —
  // it reuses this same sendLoopsEvent plumbing (see api/turn-application.ts)
  // rather than a new code path, but gets its own tag so it never gets swept
  // into the standard top-of-funnel nurture sequence built for free-guide
  // leads. Build a dedicated "New Turn Application" workflow in the Loops
  // dashboard for this eventName — it should notify John/Mike-facing content
  // if anything, not pitch the applicant more free content.
  "turn-application": { eventName: "turn-application", userGroup: "Applicant – The Turn" },

  // Sponsorship/partnership inquiries from /partners. Kept entirely separate
  // from every consumer magnet above on purpose (see partner-inquiry.ts) —
  // a brand asking about a newsletter placement should never enter a
  // top-of-funnel dad nurture sequence, and a dad signing up for the free
  // guide should never be tagged like a sponsor lead. Build a dedicated
  // "New Partner Inquiry" workflow in Loops for this eventName that
  // notifies John/Mike, not one that pitches the sender free content.
  "partner-inquiry": { eventName: "partner-inquiry", userGroup: "Inquiry – Partnership", contactType: "partner" },
  // /partners posts `${inquiryType}-inquiry` (guest | sponsor | other). Until
  // Dec 2026 none of these were mapped, so every guest and sponsor pitch fell
  // through to the "newsletter" fallback: tagged "Lead – Newsletter" and fired
  // lead-newsletter, i.e. treated like a dad who signed up for emails.
  "guest-inquiry": { eventName: "podcast-guest-inquiry", userGroup: "Inquiry – Podcast Guest", contactType: "guest" },
  "sponsor-inquiry": { eventName: "sponsor-inquiry", userGroup: "Inquiry – Sponsor", contactType: "sponsor" },
  "other-inquiry": { eventName: "partner-inquiry", userGroup: "Inquiry – Partnership", contactType: "partner" },
};

// Maps each Stripe `product` value (see create-checkout-session.ts) to the Loops event
// fired on successful purchase/subscription. One workflow per eventName in Loops,
// triggered off a Stripe webhook instead of a site form. userGroup here doubles as the
// permanent "customer_/member_" style tag referenced in the email ecosystem architecture
// doc — it's what future Ongoing Newsletter sends filter on to suppress repeat pitches.
export const PURCHASE_EVENTS: Record<string, EventMapping> = {
  "prep-kit": { eventName: "purchase-prep-kit", userGroup: "Customer – Prep Kit", props: { boughtPrepKit: true } },
  // Added 2026-10-19 with the add-ons and the Game Plan Call. The $17 checkbox
  // rides on the prep-kit event (same checkout), so it has no event of its own.
  // NOTE: Loops sets userGroup on each event, so a kit buyer who takes the
  // one-click call moves from "Customer – Prep Kit" to "Customer – Game Plan Call".
  "her-copy": { eventName: "purchase-her-copy", userGroup: "Customer – Her Copy", props: { boughtHerCopy: true } },
  "delivery-pack": { eventName: "purchase-delivery-pack", userGroup: "Customer – Delivery Room Pack", props: { boughtDeliveryPack: true } },
  "game-plan-call": { eventName: "purchase-game-plan-call", userGroup: "Customer – Game Plan Call", props: { boughtGamePlanCall: true } },
  "game-plan-call-kit": { eventName: "purchase-game-plan-call", userGroup: "Customer – Game Plan Call", props: { boughtGamePlanCall: true } },
  "spit-up-society": { eventName: "member-spit-up-society", userGroup: "Member – Spit-Up Society", props: { isMember: true } },
  // The Dudela Workshop ($147, first Thursdays) — added 2026-10-16.
  "workshop": { eventName: "purchase-workshop", userGroup: "Customer – Workshop", props: { boughtWorkshop: true } },
  // Found 2026-09-14 auditing why Loops tagging looked broken for real purchases:
  // handleBundleCheckout (create-checkout-session.ts) stamps metadata.product =
  // "bundle" for every hat+shirt bundle order, but "bundle" was never a key in
  // this map. sendLoopsPurchaseEvent() no-ops (console.error + return null) on
  // an unmapped product, so every bundle buyer has silently never been tagged
  // in Loops at all — same failure mode already called out below for the old
  // hardcoded hat/shirt lists, just a third instance of it.
  "bundle": { eventName: "purchase-bundle", userGroup: "Customer – Bundle", props: { boughtMerch: true } },
  // Added when the merch presale shipped — these were missing from this
  // map at launch, which meant hat buyers were silently never tagged in Loops
  // at all (sendLoopsPurchaseEvent logs an error and no-ops on an unmapped
  // product; the purchase itself, receipt email, and D1 order row all still
  // worked fine, so this went unnoticed). One shared "Customer – Hat" group
  // rather than one per colorway — for email segmentation, "bought a hat" is
  // the useful distinction, not which color. Generated from HAT_CATALOG
  // (lib/printful.ts) instead of hand-typed — the old hardcoded list here
  // used the previous hat-fistbump-*/hat-upsidedown-* slugs, which stopped
  // matching anything the moment the catalog was rebuilt around real
  // Printful sync products (2026-08-13) — same silent-no-op failure mode
  // this comment already warns about, just from a different cause.
  ...Object.fromEntries(
    HAT_CATALOG.map((hat) => [hat.key, { eventName: "purchase-hat", userGroup: "Customer – Hat", props: { boughtMerch: true } }])
  ),
  // Same reasoning as HAT_CATALOG above, generated from SHIRT_CATALOG
  // (lib/printful.ts) so a new shirt design/color never silently falls
  // through un-tagged the way the old hardcoded hat list once did.
  ...Object.fromEntries(
    SHIRT_CATALOG.map((shirt) => [shirt.key, { eventName: "purchase-shirt", userGroup: "Customer – Shirt", props: { boughtMerch: true } }])
  ),
  // Found 2026-09-26 during a full funnel audit: neither of these was ever a
  // key here, so every sticker-5pack sale and every multi-item cart checkout
  // (create-cart-checkout-session.ts stamps metadata.product = "sticker-5pack"
  // or "cart") has silently never been tagged in Loops at all — same
  // no-op-on-unmapped-product failure mode as the bundle/hat/shirt gaps
  // above, just never caught until this pass. "cart" covers every possible
  // multi-item combination with one shared tag rather than per-line-item
  // tags, since Loops events take one product key per purchase event.
  "sticker-5pack": { eventName: "purchase-sticker", userGroup: "Customer – Sticker", props: { boughtMerch: true } },
  "cart": { eventName: "purchase-cart", userGroup: "Customer – Cart Order", props: { boughtMerch: true } },
};

// Fired on customer.subscription.deleted — separate from PURCHASE_EVENTS since it's a
// cancellation, not a purchase, but keyed the same way by `product` for consistency.
export const CANCELLATION_EVENTS: Record<string, EventMapping> = {
  "spit-up-society": {
    eventName: "member-spit-up-society-lapsed",
    userGroup: "Lapsed Member – Spit-Up Society",
    props: { isMember: false },
  },
};

const LOOPS_API = "https://app.loops.so/api/v1";

// Looks a contact up so first-touch fields are only ever set once.
// Returns the contact, null if they're new, or undefined if the lookup failed
// (then first-touch fields are left alone rather than risk overwriting them).
async function findContact(env: LoopsEnv, email: string): Promise<Record<string, any> | null | undefined> {
  try {
    const res = await fetch(`${LOOPS_API}/contacts/find?email=${encodeURIComponent(email)}`, {
      headers: { Authorization: `Bearer ${env.LOOPS_API_KEY}` },
    });
    if (!res.ok) {
      console.error(`Loops contact lookup failed: ${res.status} ${await res.text()}`);
      return undefined;
    }
    const data = (await res.json()) as Record<string, any>[];
    return Array.isArray(data) && data.length ? data[0] : null;
  } catch (err) {
    console.error("Loops contact lookup failed:", err);
    return undefined;
  }
}

const isLeadGroup = (g: unknown) => typeof g === "string" && g.startsWith("Lead –");

async function postEvent(env: LoopsEnv, body: Record<string, unknown>) {
  return fetch(`${LOOPS_API}/events/send`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.LOOPS_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
}

async function sendEvent(
  env: LoopsEnv,
  opts: {
    email: string;
    firstName?: string;
    eventName: string;
    userGroup: string;
    source?: string;
    dueDate?: string;
    mapping?: EventMapping;
    purchase?: boolean;
  }
) {
  const source = opts.source || "website";
  const base: Record<string, unknown> = {
    email: opts.email,
    firstName: opts.firstName,
    eventName: opts.eventName,
    userGroup: opts.userGroup,
    source,
  };

  // Contact fields (see the LoopsProps note at the top). Skipped for
  // notification-only events, which carry no mapping.
  const fields: Record<string, unknown> = {};
  if (opts.mapping) {
    const existing = await findContact(env, opts.email);
    Object.assign(fields, opts.mapping.props || {}, { lastSource: source });
    if (opts.dueDate) fields.dueDate = opts.dueDate;
    if (opts.mapping.contactType) {
      fields.contactType = opts.mapping.contactType;
    } else if (existing === null || (existing && !existing.contactType)) {
      fields.contactType = "dad";
    }
    if (existing === null || (existing && !existing.firstSource)) fields.firstSource = source;
    if (opts.purchase) {
      fields.isCustomer = true;
      if (existing === null || (existing && !existing.firstPurchaseDate)) {
        fields.firstPurchaseDate = new Date().toISOString();
      }
    }
    // Never knock a customer, member, guest or founder back down to a
    // "Lead – …" group just because they grabbed another freebie.
    if (isLeadGroup(opts.userGroup) && existing && existing.userGroup && !isLeadGroup(existing.userGroup)) {
      delete base.userGroup;
    }
  }

  let res = await postEvent(env, { ...base, ...fields });
  if (!res.ok && Object.keys(fields).length && res.status >= 400 && res.status < 500) {
    // A missing/renamed custom property in Loops must never cost us the
    // contact itself: retry with just the core fields.
    console.error(`Loops event rejected with contact fields: ${res.status} ${await res.text()} — retrying without them`);
    res = await postEvent(env, base);
  }

  if (!res.ok) {
    // Don't let a Loops hiccup break the whole request — log and move on.
    console.error(`Loops event failed: ${res.status} ${await res.text()}`);
    return null;
  }
  return res.json();
}

export async function sendLoopsEvent(
  env: LoopsEnv,
  opts: { email: string; name?: string; magnet: string; source?: string; dueDate?: string }
) {
  const mapping = LOOPS_EVENTS[opts.magnet];
  if (!mapping) console.error(`No Loops mapping for magnet "${opts.magnet}", using newsletter`);
  const m = mapping || LOOPS_EVENTS["newsletter"];
  const firstName = opts.name ? opts.name.split(" ")[0] : undefined;
  return sendEvent(env, {
    email: opts.email,
    firstName,
    eventName: m.eventName,
    userGroup: m.userGroup,
    source: opts.source,
    dueDate: opts.dueDate,
    mapping: m,
  });
}

// Fired from the Stripe webhook handler on checkout.session.completed /
// customer.subscription.created — tags the buyer as a customer/member in Loops so the
// Post-Purchase Onboarding sequence (or Membership Welcome sequence) kicks in, and so
// they're permanently excluded from top-of-funnel pitches for the same product.
export async function sendLoopsPurchaseEvent(
  env: LoopsEnv,
  opts: { email: string; name?: string; product: string; source?: string; dueDate?: string }
) {
  const mapping = PURCHASE_EVENTS[opts.product];
  if (!mapping) {
    console.error(`No Loops purchase mapping for product "${opts.product}"`);
    return null;
  }
  const firstName = opts.name ? opts.name.split(" ")[0] : undefined;
  return sendEvent(env, {
    email: opts.email,
    firstName,
    eventName: mapping.eventName,
    userGroup: mapping.userGroup,
    source: opts.source || "stripe",
    dueDate: opts.dueDate,
    mapping,
    // Spit-Up Society is free now, so joining isn't a purchase.
    purchase: opts.product !== "spit-up-society",
  });
}

// Fired from the Stripe webhook handler on customer.subscription.deleted — tags a member
// as lapsed so future Ongoing Newsletter sends can offer a win-back instead of pretending
// they're still an active member.
export async function sendLoopsCancellationEvent(
  env: LoopsEnv,
  opts: { email: string; name?: string; product: string; source?: string }
) {
  const mapping = CANCELLATION_EVENTS[opts.product];
  if (!mapping) {
    console.error(`No Loops cancellation mapping for product "${opts.product}"`);
    return null;
  }
  const firstName = opts.name ? opts.name.split(" ")[0] : undefined;
  return sendEvent(env, {
    email: opts.email,
    firstName,
    eventName: mapping.eventName,
    userGroup: mapping.userGroup,
    source: opts.source || "stripe",
    mapping,
  });
}

// Fired once per active member when John/Mike publish something in the gated
// member area (new Womb Watch post today; same event covers future post
// categories too). NOTE: these eventNames don't have a matching Loops
// Workflow yet — build one per event in the Loops dashboard (Workflows →
// New → "Event" trigger) the same way the onboarding sequences were built,
// otherwise this call is a no-op from the member's perspective even though
// the API call itself succeeds.
export const MEMBER_NOTIFICATION_EVENTS: Record<string, { eventName: string }> = {
  "womb-watch": { eventName: "womb-watch-new-post" },
  "merch-drop": { eventName: "member-merch-drop" },
};

export async function sendMemberNotificationEvent(
  env: LoopsEnv,
  opts: { email: string; firstName?: string; category: string; userGroup: string }
) {
  const mapping = MEMBER_NOTIFICATION_EVENTS[opts.category];
  if (!mapping) {
    console.error(`No Loops notification mapping for category "${opts.category}"`);
    return null;
  }
  return sendEvent(env, {
    email: opts.email,
    firstName: opts.firstName,
    eventName: mapping.eventName,
    userGroup: opts.userGroup,
    source: "member-area",
  });
}
