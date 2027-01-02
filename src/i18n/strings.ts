// Site copy. English and Russian carry every page and must have exactly the same keys; Ukrainian,
// Portuguese and Spanish live in their own files and translate what their pages read.
import type { AddonKind } from "../lib/billing.js";
import type { TelemetryEventName } from "../lib/telemetry-catalogue.js";
import type { LegalDoc, Locale } from "../lib/legal.js";
import type { RoadmapStage, RoadmapStatus } from "../lib/roadmap/items.js";
import type { Platform, UseCase } from "../lib/waitlist/types.js";
import { ES_MAIN, ES_PAGES, ES_STRINGS } from "./es.js";
import { PT_MAIN, PT_PAGES, PT_STRINGS } from "./pt.js";
import { UK_EXTRA, UK_PAGES, UK_STRINGS } from "./uk.js";
import {
  count,
  FREE_CLOUD_PROFILES,
  FREE_PROFILES,
  PACK_GB,
  PACK_PROFILES,
  TRIAL_GB,
  trialDays,
} from "./plan-figures.js";

const en = {
  meta: {
    title: "Mirage Browser: antidetect browser with encrypted profiles",
    description: `Isolated browser profiles for teams and automation. End-to-end encrypted cloud sync, ${count("en", FREE_PROFILES, { one: "free profile", other: "free profiles" })} with the API and MCP for AI agents.`,
    ogLocale: "en_US",
  },
  nav: {
    features: "Features",
    pricing: "Pricing",
    faq: "FAQ",
    download: "Download",
    telemetry: "What the app reports",
    roadmap: "Roadmap",
    support: "Support",
    docs: "Documentation",
    docsShort: "Docs",
    security: "Security",
    join: "Join the waitlist",
    downloadFree: "Download free",
    language: "Language",
    /** This locale's own name, read by the language switch of the other locale (WCAG 2.5.3). */
    languageName: "English",
    skip: "Skip to content",
  },
  hero: {
    badge: "In development · closed alpha soon",
    title: "Antidetect browser for hundreds of profiles. Keys only you hold.",
    agentQa:
      "Your AI agent can help you test your own product. You choose which sites and actions to allow, then check the result in a screenshot.",
    agentGuide: "How a human-in-the-loop browser agent works",
    lead: `Mirage Browser is an antidetect browser for teams and automation: isolated profiles on a Firefox-based core, end-to-end encrypted cloud sync, a free plan with ${count("en", FREE_PROFILES, { one: "profile", other: "profiles" })}, and an API and MCP server for AI agents from day one.`,
    primary: "Join the waitlist",
    secondary: "See pricing",
    note: "macOS and Linux first, Windows later. Sign up with just an email.",
  },
  features: {
    title: "Built for teams that manage many clients, stores and projects",
    items: [
      {
        title: "We can't read your profiles",
        text: "Cookies, fingerprints, proxies and notes are encrypted on your device before they reach the cloud. Our servers store ciphertext and never hold the keys.",
      },
      {
        title: "A free plan you can actually work on",
        text: `${count("en", FREE_PROFILES, { one: "profile", other: "profiles" })}, ${FREE_CLOUD_PROFILES} of them in the cloud, the API and MCP. You pay for scale, not for basic features.`,
      },
      {
        title: "Automation from day one",
        text: "Local API, Playwright, SDK and CLI on every plan. Launch, control and close profiles from your own scripts.",
      },
      {
        title: "AI agents with guardrails",
        text: "Connect agents through MCP with a per-profile policy: allowed sites, actions that need your approval, and no access to passwords.",
      },
      {
        title: "Synchronizer at engine level",
        text: "Repeat one window's actions across dozens of profiles, built into the browser core rather than bolted on as an extension.",
      },
      {
        title: "Black Box session recorder",
        text: "See what happened in a profile after the fact: an encrypted record of pages, clicks and network errors, stored where you choose.",
      },
    ],
  },
  how: {
    title: "From install to a working profile in a minute",
    steps: [
      {
        title: "Install, no account needed",
        text: "Mirage works offline from the first start. Local profiles never leave your computer.",
      },
      {
        title: "Create and launch a profile",
        text: "Pick a template or take the generated fingerprint: screen, fonts, WebGL and time zone match each other and your proxy.",
      },
      {
        title: "Add the cloud when you need it",
        text: "Sign in to sync profiles between computers and share them with your team. They are encrypted on your device first.",
      },
    ],
  },
  who: {
    title: "Made for",
    items: [
      {
        title: "Agencies",
        text: "Client accounts kept apart, roles per folder, profiles shared without passing passwords around.",
      },
      {
        title: "E-commerce and marketplaces",
        text: "A stable, separate browser for every store and seller account.",
      },
      {
        title: "Affiliate marketing and media buying",
        text: "Campaigns for each client kept apart, a proxy per profile and the synchronizer for repeated work.",
      },
      {
        title: "Automation and AI agents",
        text: "Playwright, SDK, CLI and MCP, with policies that keep agents inside the lines you draw.",
      },
      {
        title: "Testing and QA",
        text: "See a site as visitors from other devices, languages and regions see it.",
      },
    ],
  },
  compare: {
    title: "Cheaper for teams, without the fine print",
    lead: "Example: 100 cloud profiles for a team of three, per month.",
    product: "Product",
    price: "Price per month",
    mirage: ["Mirage Browser", "$29 (Team: 300 cloud profiles, 3 seats included)"] as [string, string],
    note: "Competitor prices are from their public pricing pages as of December 2026 and may change.",
  },
  pricing: {
    title: "Pricing",
    metaDescription: `Mirage Browser plans and limits: a free plan with ${count("en", FREE_PROFILES, { one: "profile", other: "profiles" })}, Pro with unlimited profiles, Team and Agency, seats, add-ons, payment in crypto.`,
    lead: `Free covers ${count("en", FREE_PROFILES, { one: "profile", other: "profiles" })} and everything you need to work alone. You pay for scale: more profiles, cloud, people and parallel browsers. Prices are preliminary and fixed before the public beta.`,
    perMonth: "/ month",
    yearly: "billed yearly",
    onRequest: "On request",
    rows: {
      profiles: "Profiles, local and cloud",
      cloud: "of them in the cloud (E2E)",
      members: "Seats included",
      creations: "New profiles a month",
      workspaces: "Workspaces",
      api: "Parallel API/MCP browsers",
      storage: "Cloud storage",
      syncUpload: "Cloud sync upload a month",
      maxProfile: "Largest cloud profile",
      syncWindows: "Synchronized windows",
      trash: "Trash keeps deleted profiles",
      roles: "Custom roles and permissions",
    },
    unlimited: "Unlimited",
    days: "{n} days",
    yes: "Yes",
    no: "No",
    trial: `After you confirm your email, turn on Team for ${trialDays("en")} in Settings → Plan and billing: once per address, no card required. During the trial cloud storage is ${TRIAL_GB} GB, as on Pro.`,
    allLimits: "All limits, add-ons and payment",
    addonsTitle: "Add-ons",
    addonsLead: "Add capacity to a paid plan without moving to the next one.",
    addon: "Add-on",
    addonPrice: "Price",
    addonPlans: "Plans",
    addons: {
      cloud_profiles_50: `+${count("en", PACK_PROFILES, { one: "cloud profile", other: "cloud profiles" })} and +${PACK_GB} GB storage`,
      api_browsers_50: "+50 parallel API/MCP browsers",
      workspace_1: "+1 team workspace",
      seat_1: "+1 seat (a person across all your team workspaces)",
    } satisfies Record<AddonKind, string>,
    addonCap: "Up to {n} on {plan}: at {n}, {next} already costs less.",
    limitsTitle: "All limits by plan",
    payForTitle: "What you pay for",
    payForLead:
      "Free has everything you need to work alone. Paid plans add room to grow, and Team adds people and roles of your own.",
    payFor: [
      {
        title: "Profiles",
        text: "Free holds {free} profiles. Paid plans have no limit on profiles kept on your computer.",
      },
      {
        title: "Cloud",
        text: "A cloud profile is end-to-end encrypted and synced between your devices and your team. Plans differ in how many cloud profiles and gigabytes they hold.",
      },
      {
        title: "People",
        text: "A seat is one person across all your team workspaces, on up to {devices} devices at once. Extra seats are an add-on.",
      },
      {
        title: "Automation",
        text: "Parallel browsers that the API, SDK, Playwright or an AI agent over MCP can run at the same time.",
      },
    ],
    freeAll:
      "On every plan: local API, SDK, CLI, Playwright, MCP, the window synchronizer, templates, extensions, the self-check, import from other browsers and the assistant with your own AI key.",
    groups: {
      profiles: "Profiles",
      cloud: "Cloud",
      team: "Team",
      automation: "Automation",
      history: "History",
    },
    payTitle: "How payment works",
    steps: [
      {
        title: "Start free",
        text: "Every new account starts on Free. When you are ready, turn on {trial} days of Team in the app, without a card. When they end, the account goes back to Free by itself and nothing is charged.",
      },
      {
        title: "Choose a plan in the app",
        text: "In Settings → Plan and billing pick a plan, a year or 3 months, and add-ons. You need a Mirage account with a confirmed email.",
      },
      {
        title: "Pay in crypto",
        text: "Payment goes through NOWPayments in USDT or another coin. The plan turns on once the network confirms the payment, usually within 30 minutes. Card payments come later.",
      },
      {
        title: "Extend when you choose",
        text: "A plan does not renew by itself unless you turn on renewal from your Mirage balance. We email you from {reminder} days before it ends. Pay again and the new period starts where the current one ends.",
      },
      {
        title: "Change the plan",
        text: "An upgrade starts at once, and you pay the new price minus the unused part of the current period. A downgrade starts when the paid period ends.",
      },
      {
        title: "If you do not pay",
        text: "After the end you keep the plan for {grace} more days. Then the account moves to Free: nothing is deleted at once, and cloud profiles over the new limit stay downloadable for {overlimit} days.",
      },
    ],
    // Shown instead of the crypto-only steps once card payments open (MIRAGE_CARD_PAYMENTS=1).
    card: {
      choose: {
        title: "Choose a plan in the app",
        text: "In Settings → Plan and billing pick a plan, add-ons and the period: a month or a year by card, 3 months or a year in crypto. You need a Mirage account with a confirmed email.",
      },
      pay: {
        title: "Pay by card or in crypto",
        text: "Card payments go through Paddle, which sells the plan as merchant of record: it adds the sales tax or VAT of your country and emails the receipt. Crypto goes through NOWPayments in USDT or another coin and counts once the network confirms it, usually within 30 minutes.",
      },
      extend: {
        title: "Renewal",
        text: "A plan paid by card renews by itself at the end of each period until you turn renewal off in the app; the Paddle customer portal changes the card and keeps the invoices. A plan paid in crypto renews only from your Mirage balance, if you turn that on; we email you from {reminder} days before it ends.",
      },
      refundsText:
        "A first payment is refunded within 14 days: to the card it came from, or in USDT minus the network fee. Details are in the",
    },
    payStatus: "Payments open with the public beta. Until then nothing is charged.",
    refunds: "Refund Policy",
    refundsText:
      "A first payment is refunded within 14 days, in USDT minus the network fee. Details are in the",
  },
  faq: {
    title: "Questions",
    items: [
      {
        q: "Is this legal?",
        a: "Yes. Managing several accounts, testing websites and protecting your privacy are legitimate. Fraud, account takeover, spam and other abuse are forbidden by our Acceptable Use Policy, and we close accounts that break it.",
      },
      {
        q: "Which browser engine does Mirage use?",
        a: "The main core is Firefox-based, built on the open-source Camoucat (formerly Camoufox) project, which changes fingerprint values inside the engine rather than with page scripts. A Chromium core built the same way is in development.",
      },
      {
        q: "Can you see what I do in profiles?",
        a: "No. Browsing traffic goes directly or through your proxy, never through us, and cloud profiles are end-to-end encrypted. Crash reports are sent only if you turn them on, and they are scrubbed of addresses, paths and proxy data on your device first.",
      },
      {
        q: "Do I need an account?",
        a: "No. The app works fully offline with local profiles. An account is only needed for cloud sync and teams.",
      },
      {
        q: "Can I move from Dolphin or another browser?",
        a: "Yes. Mirage moves profiles from Dolphin Anty and AdsPower with their proxies, cookies, folders and tags, and shows beforehand what changes when the engine differs.",
      },
      {
        q: "When can I try it?",
        a: "The closed alpha opens to people on the waitlist first. Join and we will email you an invitation.",
      },
    ],
  },
  waitlist: {
    title: "Join the waitlist",
    lead: "Alpha invitations go to the waitlist first. One confirmation email, then only launch news. Unsubscribe any time.",
    email: "Email",
    emailPlaceholder: "you@example.com",
    useCase: "What will you use Mirage for? (optional)",
    useCaseNone: "Prefer not to say",
    useCases: {
      agency: "Agency: client accounts",
      ecommerce: "E-commerce and marketplaces",
      affiliate: "Affiliate marketing and media buying",
      automation: "Automation and AI agents",
      privacy: "Privacy",
      qa: "Testing and QA",
      other: "Something else",
    } satisfies Record<UseCase, string>,
    submit: "Join",
    sending: "Sending…",
    share: "Send the link to a friend",
    shareCopied: "Link copied",
    consent: "By joining you agree to receive emails about Mirage Browser. See the",
    privacyLink: "Privacy Policy",
    platform: "Which system do you need the build for?",
    platforms: {
      macos: {
        name: "macOS",
        requirement: "12 or later, Apple silicon and Intel",
        note: "macOS alpha build as a DMG. The link and its SHA-256 checksum come with the invitation.",
      },
      linux: {
        name: "Linux",
        requirement: "Ubuntu 22.04 or later, x64",
        note: "Linux alpha build as an AppImage or DEB. The link and its SHA-256 checksum come with the invitation.",
      },
      windows: {
        name: "Windows",
        requirement: "10 and 11, x64 · later",
        note: "Windows comes after macOS and Linux, once its build is signed. We will email you when it is ready; there is nothing to install yet.",
      },
    } satisfies Record<Platform, { name: string; requirement: string; note: string }>,
    success: "Check your inbox: we sent a confirmation link.",
    errors: {
      invalid: "That email address doesn't look right.",
      bot: "The anti-bot check failed. Reload the page and try again.",
      /** Shown by the form's script instead of `bot`, whose text is for the error page. */
      check_again: "The anti-bot check failed. Complete it again above the button and resend the form.",
      check_first:
        "One more step: complete the anti-bot check above the button. The form will then send itself.",
      check_blocked:
        "The anti-bot check could not finish. If it does not repeat by itself, turn off your blocker for this page and reload it, or write to {contact}.",
      mail_failed: "We couldn't send the email. Please try again in a few minutes.",
      not_configured: "The waitlist opens very soon. Please come back in a day or two.",
      network: "Network error. Please try again.",
    },
  },
  support: {
    title: "Support",
    metaDescription:
      "How to get help with Mirage Browser: help centre, support email, community chat and response times.",
    lead: "Most answers are in the help centre. If yours is not, write to us: one email with the details below usually gets an answer in one reply.",
    helpTitle: "Help centre",
    helpText: "Startup problems, antivirus false positives, where your data is stored.",
    commonTitle: "Common problems",
    helpLink: "Open the help centre",
    channelsTitle: "Channels and response times",
    channel: "Channel",
    who: "For",
    response: "Response",
    rows: {
      email: ["Support email", "Everyone", "1 business day on Pro and above, 3 business days on Free"],
      chat: ["Community chat in Telegram", "Everyone", "No guarantee: the community and the team answer"],
    },
    write: "Write to support",
    includeTitle: "What to include",
    include: [
      "The app version and your operating system. They are filled in when you open this page from the app.",
      "What you did, what you expected and what happened instead.",
      "The exact error text or a screenshot, with email, proxy and account names hidden.",
    ],
    never:
      "Support never asks for your passwords, cookies, proxy logins or recovery key. Do not send them to anyone who asks on our behalf.",
    otherTitle: "Other requests",
    privacy: "Your personal data: access, export, deletion",
    abuse: "Report abuse of Mirage Browser",
  },
  roadmap: {
    title: "Roadmap",
    metaDescription:
      "What we are building in Mirage Browser and what comes next. Vote for the features you need first.",
    lead: "What is already built, what we are working on now and what we are considering. The label on each card shows the release it is planned for. Vote for what you need first: it changes our order of work.",
    statuses: {
      built: "Built",
      in_progress: "In progress",
      planned: "Planned",
      considering: "Considering",
      shipped: "Shipped",
    } satisfies Record<RoadmapStatus, string>,
    stages: { alpha: "Alpha", beta: "Beta", v1: "1.0", later: "Later" } satisfies Record<
      RoadmapStage,
      string
    >,
    builtNote:
      "The work is finished, but there is no public download yet. Each feature opens no later than the release on its label.",
    shippedEmpty: "Nothing here yet: the first features ship with the closed alpha.",
    vote: "Vote",
    voted: "Voted",
    votesLabel: "votes",
    signInTitle: "Confirm your email to vote",
    signInText:
      "One email with a link, once per device. We keep only a one-way code of your address, so the same email counts once.",
    signInSubmit: "Send link",
    signInSuccess: "Check your inbox: open the link from our email on this device to vote.",
    signedIn: "You can vote on this device.",
    forget: "Forget me",
    forgotten: "Your votes and the record about you have been deleted.",
    suggest: "Missing something? Write to us at",
    errors: {
      invalid: "That email address doesn't look right.",
      bot: "The anti-bot check failed. Reload the page and try again.",
      mail_failed: "We couldn't send the email. Please try again in a few minutes.",
      not_configured: "Voting opens together with the waitlist. Please come back soon.",
      network: "Network error. Please try again.",
      expired: "This link has expired. Ask for a new one below.",
      session: "This device is no longer signed in. Ask for a new link below.",
    },
  },
  pages: {
    checkEmail: {
      title: "Check your inbox",
      text: "We sent a confirmation link. It works for 7 days. Can't find it? Look in spam, or sign up again in 10 minutes to get a new one.",
    },
    confirm: {
      title: "Confirm your email",
      text: "Press the button to confirm your place on the waitlist.",
      button: "Confirm",
      confirmed: "Done! You're on the waitlist. We'll email you when the alpha opens.",
      already: "This address is already confirmed.",
      expired: "This link has expired. Sign up again to get a new one.",
      invalid: "This link is invalid. Sign up again to get a new one.",
    },
    unsubscribe: {
      title: "Unsubscribe",
      text: "Press the button to remove your address from the waitlist. We delete it right away.",
      button: "Unsubscribe",
      done: "Your address has been deleted. Sorry to see you go.",
      invalid: "This link is invalid or the address was already removed.",
    },
    error: {
      title: "Something went wrong",
      back: "Back to the form",
    },
    billing: {
      title: "Back to Mirage Browser",
      paid: "Completed the payment? Close this tab and return to the app: your plan updates within a minute. A crypto payment counts once the network confirms it, usually within 30 minutes.",
      cancelled: "Cancelled or closed the payment page? Nothing was charged.",
      stuck:
        "Plan still not updated after an hour? Write to support from your account email. Never send card details to anyone.",
      support: "Contact support",
    },
    pay: {
      title: "Pay for Mirage Browser",
      help: "If the Paddle checkout does not open, return to Mirage Browser and open the payment link again.",
      unavailable:
        "Card checkout is unavailable here. Return to Mirage Browser to see available payment methods.",
    },
    notFound: {
      title: "Page not found",
      text: "The page you're looking for doesn't exist.",
      home: "Go to the home page",
    },
  },
  download: {
    betaLead:
      "Mirage Browser is in public beta. Download it free for your system and check the SHA-256 checksum before you install.",
    stableLead:
      "Download Mirage Browser free for your system and check the SHA-256 checksum before you install.",
    version: "Version",
    checksums: "SHA-256 checksums of every file",
    yours: "Your system",
    platforms: { windows: "Windows", macos: "macOS", linux: "Linux (x64)", "linux-arm64": "Linux (ARM64)" },
    title: "Download",
    metaDescription:
      "Mirage Browser for macOS and Linux, Windows later: when you can get it, supported systems and how to verify a build.",
    lead: "There is nothing to download publicly yet. Mirage Browser is in development. The closed alpha has not started yet: it opens on macOS and Linux, and people from the waitlist get invitations first. Windows follows once its build is signed. Public downloads open with the beta.",
    systems: "Supported systems",
    systemsList: [
      "macOS 12 or later (Apple silicon and Intel): with the closed alpha",
      "Ubuntu 22.04 or later and other modern Linux (x64): with the closed alpha",
      "Windows 10 and 11 (x64): later",
    ],
    warningsTitle: "Why your system may warn you",
    warnings: [
      {
        title: "macOS",
        text: "Release builds will be signed with Developer ID and notarized by Apple, so they open normally. Early alpha builds may be unsigned: right-click the app and choose Open the first time.",
      },
      {
        title: "Antivirus alerts",
        text: "Antidetect browsers change how the browser reports itself, and some antivirus engines flag that by heuristics. Download only from this site or the links in our emails, and compare the SHA-256 checksum.",
      },
      {
        title: "Windows SmartScreen, when the Windows build arrives",
        text: "New Windows apps start without SmartScreen reputation, even when they are signed. If you see “Windows protected your PC”, check that the publisher matches the name on this page, then choose More info → Run anyway.",
      },
    ],
    guidesTitle: "Installation guides",
    verifyTitle: "Verify your download",
    verifyText:
      "Every build comes with its SHA-256 checksum. On macOS and Linux run shasum -a 256 <file> and compare the result.",
  },
  telemetry: {
    title: "What the app reports",
    metaDescription:
      "The complete list of what Mirage Browser sends: opt-in error reports and opt-in product analytics, generated from the code.",
    lead: "Mirage sends two kinds of data, and you control both in Settings → Privacy. This list is generated from the code that validates every event, so it is always complete.",
    crashTitle: "Error reports: only if you turn them on",
    crashText:
      "When the app crashes or hits an error, it sends the error type and message, a stack trace of our own code, the app version, OS and architecture, and a random installation id. Before sending, the app replaces web addresses, file paths in your home folder, IP addresses, proxy credentials, email addresses and long tokens with ***. No crash dumps of memory are sent.",
    analyticsTitle: "Product analytics: only if you agree",
    analyticsText:
      "If you turn analytics on, the app sends the events below in batches with the app version, platform, update channel, plan and the random installation id. Times are rounded down to the hour. Events have no free text and no identifiers of profiles, sites or accounts.",
    event: "Event",
    meaning: "What it means",
    props: "Properties",
    none: "none",
    events: {
      "app.first_run": "The app was opened for the first time after installation.",
      "app.started": "The app was started.",
      "profile.created":
        "Profiles were created, and how: quickly, custom, from a template, by import or in bulk; count is a range.",
      "profile.launched": "A profile was launched, and with which browser core.",
      "core.launch_failed":
        "The browser core failed to start, and the broad reason. Used to stop a bad update rollout.",
      "account.signed_in": "Someone signed in to a Mirage account in the app.",
      "cloud.enabled": "Cloud sync was turned on.",
      "plan.changed": "The plan changed from one tier to another.",
      "automation.used": "Automation was used: local API, SDK, CLI or MCP.",
      "app.recovered":
        "After a crash of the whole app, the user answered the Recovery window: how many profiles were open (a range) and whether none, some or all were opened again.",
      "onboarding.source":
        "The first-run answer to which browser you are moving from, or starting from scratch: one of the listed choices, never free text.",
      "update.installed": "An app update was installed from the stable or beta channel.",
    } satisfies Record<TelemetryEventName, string>,
  },
  security: {
    title: "Security: what we can and cannot see",
    metaDescription:
      "How Mirage Browser encrypts profiles on your device, what our servers see, who holds the keys and what happens if you lose them.",
    lead: "Mirage is built so that a breach of our servers, or a request to us, does not expose your profiles. Here is exactly what leaves your computer, in what form, and who can read it.",
    tableTitle: "Where your data goes",
    data: "Data",
    leaves: "Leaves your computer",
    form: "In what form",
    reader: "Who can read it",
    rows: [
      [
        "Profile names, tags, notes",
        "Cloud profiles only",
        "Encrypted on your device",
        "Members of the workspace",
      ],
      [
        "Fingerprints and proxy settings",
        "Cloud profiles only",
        "Encrypted on your device",
        "Members who can view the profile",
      ],
      [
        "Cookies and site storage",
        "Cloud profiles only",
        "Encrypted on your device",
        "Members who can run the profile",
      ],
      [
        "Black Box recordings",
        "No, they stay on your device",
        "Encrypted on your device",
        "Only you, on that device",
      ],
      [
        "Sites you visit, page contents",
        "Never through Mirage",
        "Directly or through your proxy",
        "Nobody at Mirage",
      ],
      ["Email, sign-in methods", "Yes, for an account", "Plain text", "Mirage"],
      ["Card details", "Only to the payment partner", "—", "The payment partner, never Mirage"],
      ["Sizes, revisions, times, ids", "Yes, for sync", "Plain text", "Mirage"],
    ] as [string, string, string, string][],
    keysTitle: "Who holds the keys",
    keys: [
      "Every profile has its own key. It is wrapped with your workspace's key, which is wrapped for each member. Our servers store only wrapped keys and ciphertext.",
      "Signing in and unlocking your keys are separate: your login password is never used to derive a key, so we cannot derive one either.",
      "A new computer is approved from one you already trust: it shows a code that you confirm on the trusted one.",
      "When you turn on the cloud you save a 24-word recovery key. It is the last way back if you lose every trusted computer.",
      "When someone leaves a team, the workspace key is replaced, so they cannot read what is written after.",
    ],
    cannotTitle: "What we cannot do",
    cannot: [
      "Read or hand over your cloud profiles, proxies or cookies: we do not have the keys.",
      "Restore your encrypted data if you lose every trusted computer and the recovery key. Local profiles on your computer are not affected.",
      "See which sites you open: browsing traffic never goes through us.",
    ],
    limitsTitle: "Honest limits",
    limits: [
      "Team members who can open a profile can also decrypt it. Hiding proxies or fingerprints from a role is an interface rule, not encryption.",
      "We see how many profiles you have, their sizes and when they change, because sync needs it.",
      "An independent audit of the cryptography is planned before the public release.",
    ],
    moreTitle: "More",
    privacy: "Privacy Policy",
    telemetry: "What the app reports",
    cloudGuide: "Cloud sync guide",
    report: "Found a vulnerability? Write to",
  },
  footer: {
    tagline:
      "Multi-profile browser for teams: isolated profiles, end-to-end encryption, controlled automation.",
    telegram: "News and chat in Telegram",
    about: "About",
    legal: "Legal",
    product: "Product",
    contact: "Contact",
    rights: "Mirage Browser",
    trademarks:
      "Firefox is a trademark of the Mozilla Foundation. Other product names are trademarks of their owners. Mirage Browser is not affiliated with or endorsed by them.",
    draft: "Draft",
    version: "Version",
    updated: "Updated",
    draftNote: "This document is a draft and may change before the public beta.",
    consentText:
      "This site counts visits without cookies. May we also use Google Analytics, which sets cookies, to see how visitors use the site?",
    consentAllow: "Allow",
    consentDeny: "No thanks",
    consentSettings: "Cookie settings",
  },
  legal: {
    privacy: "Privacy Policy",
    aup: "Acceptable Use Policy",
    terms: "Terms of Service",
    refunds: "Refund Policy",
    dpa: "Data Processing Addendum",
    "open-source": "Open Source",
  } satisfies Record<LegalDoc, string>,
  legalDescriptions: {
    privacy:
      "What personal data Mirage Browser collects, why, how long it is kept and how to get it deleted.",
    aup: "What you may and may not do with Mirage Browser, and what happens when the rules are broken.",
    terms: "The terms for using Mirage Browser, its cloud service and paid plans.",
    refunds: "When and how Mirage Browser refunds payments for plans and add-ons.",
    dpa: "How Mirage Browser processes personal data in team workspaces on behalf of organisations (GDPR Article 28).",
    "open-source":
      "Open-source components of Mirage Browser, their licences and where to get the source code of the browser core.",
  } satisfies Record<LegalDoc, string>,
};

export type Strings = typeof en;
/** The waitlist pages every language carries; billing and 404 pages stay in English and Russian. */
export type WaitlistPages = Pick<Strings["pages"], "checkEmail" | "confirm" | "unsubscribe" | "error">;

const ru: Strings = {
  meta: {
    title: "Mirage Browser: антидетект-браузер с зашифрованными профилями",
    description: `Изолированные браузерные профили для команд и автоматизации. Облачная синхронизация со сквозным шифрованием, ${count("ru", FREE_PROFILES, { one: "профиль", few: "профиля", many: "профилей", other: "профиля" })} бесплатно, API и MCP для ИИ-агентов.`,
    ogLocale: "ru_RU",
  },
  nav: {
    features: "Возможности",
    pricing: "Тарифы",
    faq: "Вопросы",
    download: "Скачать",
    telemetry: "Что отправляет приложение",
    roadmap: "Роадмап",
    support: "Поддержка",
    docs: "Документация",
    docsShort: "Документация",
    security: "Безопасность",
    join: "В лист ожидания",
    downloadFree: "Скачать бесплатно",
    language: "Язык",
    languageName: "Русский",
    skip: "К содержимому",
  },
  hero: {
    badge: "В разработке · скоро закрытая альфа",
    title: "Антидетект-браузер для сотен профилей. Ключи только у вас.",
    agentQa:
      "ИИ-агент помогает тестировать ваш продукт. Вы решаете, какие сайты и действия ему разрешить, а результат проверяете по снимку экрана.",
    agentGuide: "Как контролировать действия агента в браузере",
    lead: `Mirage Browser — антидетект-браузер для команд и автоматизации: изолированные профили на ядре на базе Firefox, облачная синхронизация со сквозным шифрованием, бесплатный тариф на ${count("ru", FREE_PROFILES, { one: "профиль", few: "профиля", many: "профилей", other: "профиля" })}, API и MCP-сервер для ИИ-агентов с первого дня.`,
    primary: "Записаться в лист ожидания",
    secondary: "Посмотреть тарифы",
    note: "Сначала macOS и Linux, Windows позже. Для регистрации достаточно почты.",
  },
  features: {
    title: "Для команд, которые ведут много клиентов, магазинов и проектов",
    items: [
      {
        title: "Мы не можем прочитать ваши профили",
        text: "Cookies, отпечатки, прокси и заметки шифруются на вашем устройстве до отправки в облако. На наших серверах только шифротекст, ключей у нас нет.",
      },
      {
        title: "Бесплатный тариф, на котором можно работать",
        text: `${count("ru", FREE_PROFILES, { one: "профиль", few: "профиля", many: "профилей", other: "профиля" })}, из них ${FREE_CLOUD_PROFILES} в облаке, API и MCP. Вы платите за масштаб, а не за базовые функции.`,
      },
      {
        title: "Автоматизация с первого дня",
        text: "Локальный API, Playwright, SDK и CLI на любом тарифе. Запускайте, управляйте и закрывайте профили из своих скриптов.",
      },
      {
        title: "ИИ-агенты под контролем",
        text: "Подключайте агентов через MCP с политикой на профиль: разрешённые сайты, действия только с вашего подтверждения, без доступа к паролям.",
      },
      {
        title: "Синхронизатор на уровне ядра",
        text: "Повторяйте действия одного окна в десятках профилей. Встроен в ядро браузера, а не сделан расширением.",
      },
      {
        title: "«Чёрный ящик» сессий",
        text: "Смотрите, что происходило в профиле: зашифрованная запись страниц, кликов и сетевых ошибок, хранится там, где вы выберете.",
      },
    ],
  },
  how: {
    title: "От установки до рабочего профиля за минуту",
    steps: [
      {
        title: "Установите, аккаунт не нужен",
        text: "Mirage работает офлайн с первого запуска. Локальные профили не покидают ваш компьютер.",
      },
      {
        title: "Создайте и запустите профиль",
        text: "Возьмите шаблон или готовый отпечаток: экран, шрифты, WebGL и часовой пояс согласованы между собой и с прокси.",
      },
      {
        title: "Подключите облако, когда понадобится",
        text: "Войдите, чтобы синхронизировать профили между компьютерами и делиться ими с командой. Они шифруются ещё на вашем устройстве.",
      },
    ],
  },
  who: {
    title: "Для кого",
    items: [
      {
        title: "Агентства",
        text: "Аккаунты клиентов разделены, роли на папки, профили передаются без пересылки паролей.",
      },
      {
        title: "E-commerce и маркетплейсы",
        text: "Стабильный отдельный браузер для каждого магазина и аккаунта продавца.",
      },
      {
        title: "Арбитраж и медиабаинг",
        text: "Кампании каждого клиента отдельно, свой прокси на профиль и синхронизатор для однотипной работы.",
      },
      {
        title: "Автоматизация и ИИ-агенты",
        text: "Playwright, SDK, CLI и MCP с политиками, которые держат агентов в заданных рамках.",
      },
      {
        title: "Тестирование и QA",
        text: "Смотрите на сайт так, как его видят посетители с других устройств, языков и регионов.",
      },
    ],
  },
  compare: {
    title: "Дешевле для команд и без мелкого шрифта",
    lead: "Пример: 100 облачных профилей для команды из трёх человек, в месяц.",
    product: "Продукт",
    price: "Цена в месяц",
    mirage: ["Mirage Browser", "$29 (Team: 300 облачных профилей, 3 места включены)"],
    note: "Цены конкурентов — с их публичных страниц тарифов на декабрь 2026 года, могут измениться.",
  },
  pricing: {
    title: "Тарифы",
    metaDescription: `Тарифы и лимиты Mirage Browser: бесплатный тариф на ${count("ru", FREE_PROFILES, { one: "профиль", few: "профиля", many: "профилей", other: "профиля" })}, Pro с профилями без лимита, Team и Agency, места, аддоны, оплата криптовалютой.`,
    lead: `Free — ${count("ru", FREE_PROFILES, { one: "профиль", few: "профиля", many: "профилей", other: "профиля" })} и всё, что нужно для работы в одиночку. Платите за масштаб: больше профилей, облака, людей и параллельных браузеров. Цены предварительные и фиксируются перед публичной бетой.`,
    perMonth: "/ мес",
    yearly: "при оплате за год",
    onRequest: "По запросу",
    rows: {
      profiles: "Профили, локальные и облачные",
      cloud: "из них в облаке (E2E)",
      members: "Мест включено",
      creations: "Новых профилей в месяц",
      workspaces: "Рабочие пространства",
      api: "Параллельные браузеры API/MCP",
      storage: "Облачное хранилище",
      syncUpload: "Загрузка в облако за месяц",
      maxProfile: "Самый большой облачный профиль",
      syncWindows: "Окна синхронизатора",
      trash: "Корзина хранит удалённые профили",
      roles: "Свои роли и права",
    },
    unlimited: "Без лимита",
    days: "{n} дн.",
    yes: "Да",
    no: "Нет",
    trial: `После подтверждения почты Team можно включить на ${trialDays("ru")} в «Настройки → Тариф и оплата»: один раз на адрес, без карты. Облако в пробе — ${TRIAL_GB} ГБ, как на Pro.`,
    allLimits: "Все лимиты, аддоны и оплата",
    addonsTitle: "Аддоны",
    addonsLead: "Добавьте ёмкость к платному тарифу, не переходя на следующий.",
    addon: "Аддон",
    addonPrice: "Цена",
    addonPlans: "Тарифы",
    addons: {
      cloud_profiles_50: `+${count("ru", PACK_PROFILES, { one: "облачный профиль", few: "облачных профиля", many: "облачных профилей", other: "облачного профиля" })} и +${PACK_GB} ГБ хранилища`,
      api_browsers_50: "+50 параллельных браузеров API/MCP",
      workspace_1: "+1 командное рабочее пространство",
      seat_1: "+1 место (человек во всех ваших командных пространствах)",
    },
    addonCap: "На {plan} до {n} штук: при {n} штуках {next} уже дешевле.",
    limitsTitle: "Все лимиты по тарифам",
    payForTitle: "За что вы платите",
    payForLead:
      "На Free есть всё, что нужно для работы в одиночку. Платные тарифы дают место для роста, а с Team появляются коллеги и свои роли.",
    payFor: [
      {
        title: "Профили",
        text: "На Free до {free} профилей. На платных тарифах профили на вашем компьютере без лимита.",
      },
      {
        title: "Облако",
        text: "Облачный профиль зашифрован сквозным шифрованием и синхронизируется между вашими устройствами и командой. Тарифы различаются числом облачных профилей и гигабайтами.",
      },
      {
        title: "Люди",
        text: "Место — один человек во всех ваших командных пространствах, до {devices} устройств одновременно. Дополнительные места — аддон.",
      },
      {
        title: "Автоматизация",
        text: "Параллельные браузеры, которые одновременно запускают API, SDK, Playwright или ИИ-агент через MCP.",
      },
    ],
    freeAll:
      "На любом тарифе: локальный API, SDK, CLI, Playwright, MCP, синхронизатор окон, шаблоны, расширения, самопроверка, импорт из других браузеров и ассистент с вашим ключом ИИ.",
    groups: {
      profiles: "Профили",
      cloud: "Облако",
      team: "Команда",
      automation: "Автоматизация",
      history: "История",
    },
    payTitle: "Как устроена оплата",
    steps: [
      {
        title: "Начните бесплатно",
        text: "Каждый новый аккаунт начинает с Free. Когда будете готовы, включите {trial} дней тарифа Team в приложении, без карты. Когда они закончатся, аккаунт сам вернётся на Free, ничего не списывается.",
      },
      {
        title: "Выберите тариф в приложении",
        text: "В «Настройки → Тариф и оплата» выберите тариф, год или 3 месяца и аддоны. Нужен аккаунт Mirage с подтверждённой почтой.",
      },
      {
        title: "Оплатите криптовалютой",
        text: "Оплата идёт через NOWPayments в USDT или другой монете. Тариф включается, когда сеть подтвердит платёж, обычно в течение 30 минут. Оплата картой появится позже.",
      },
      {
        title: "Продлевайте, когда решите",
        text: "Тариф не продлевается сам, если вы не включили продление с баланса Mirage. За {reminder} дней до конца мы начинаем присылать напоминания. Оплатите ещё раз — новый период начнётся там, где заканчивается текущий.",
      },
      {
        title: "Меняйте тариф",
        text: "Повышение действует сразу, вы доплачиваете новую цену за вычетом неиспользованной части текущего периода. Понижение начинается, когда закончится оплаченный период.",
      },
      {
        title: "Если не оплатить",
        text: "После окончания тариф действует ещё {grace} дня. Затем аккаунт переходит на Free: сразу ничего не удаляется, облачные профили сверх нового лимита можно скачать ещё {overlimit} дней.",
      },
    ],
    card: {
      choose: {
        title: "Выберите тариф в приложении",
        text: "В «Настройки → Тариф и оплата» выберите тариф, аддоны и период: месяц или год картой, 3 месяца или год криптовалютой. Нужен аккаунт Mirage с подтверждённой почтой.",
      },
      pay: {
        title: "Оплатите картой или криптовалютой",
        text: "Карту принимает Paddle: он продаёт тариф как продавец (merchant of record), добавляет налог с продаж или НДС вашей страны и присылает квитанцию. Криптовалюта идёт через NOWPayments в USDT или другой монете и засчитывается, когда сеть подтвердит платёж, обычно в течение 30 минут.",
      },
      extend: {
        title: "Продление",
        text: "Тариф, оплаченный картой, продлевается сам в конце каждого периода, пока вы не выключите продление в приложении; в кабинете покупателя Paddle можно сменить карту и скачать счета. Тариф, оплаченный криптовалютой, продлевается только с баланса Mirage, если вы это включили; за {reminder} дней до конца мы начинаем присылать напоминания.",
      },
      refundsText:
        "Первый платёж возвращаем в течение 14 дней: на карту, с которой он пришёл, или в USDT за вычетом комиссии сети. Подробнее — в",
    },
    payStatus: "Оплата откроется с публичной бетой. До этого ничего не списывается.",
    refunds: "Политике возвратов",
    refundsText: "Первый платёж возвращаем в течение 14 дней, в USDT за вычетом комиссии сети. Подробнее — в",
  },
  faq: {
    title: "Вопросы",
    items: [
      {
        q: "Это законно?",
        a: "Да. Вести несколько аккаунтов, тестировать сайты и защищать приватность — законно. Мошенничество, захват чужих аккаунтов, спам и другие злоупотребления запрещены Правилами использования, за их нарушение мы закрываем аккаунты.",
      },
      {
        q: "На каком движке работает Mirage?",
        a: "На ядре на базе Firefox из открытого проекта Camoucat (ранее Camoufox). Значения отпечатка меняются внутри движка, а не скриптами на странице. Ядро на Chromium, сделанное так же, в разработке.",
      },
      {
        q: "Вы видите, что я делаю в профилях?",
        a: "Нет. Трафик сайтов идёт напрямую или через ваш прокси, не через нас, а облачные профили зашифрованы сквозным шифрованием. Отчёты о падениях отправляются, только если вы их включите, и перед отправкой очищаются от адресов, путей и данных прокси на вашем устройстве.",
      },
      {
        q: "Нужен ли аккаунт?",
        a: "Нет. Приложение полностью работает офлайн с локальными профилями. Аккаунт нужен только для облачной синхронизации и команд.",
      },
      {
        q: "Можно ли переехать с Dolphin или другого браузера?",
        a: "Да. Mirage переносит профили из Dolphin Anty и AdsPower с прокси, cookies, папками и тегами и заранее показывает, что изменится, если движок другой.",
      },
      {
        q: "Когда можно попробовать?",
        a: "Закрытая альфа сначала открывается для листа ожидания. Запишитесь, и мы пришлём приглашение на почту.",
      },
    ],
  },
  waitlist: {
    title: "Лист ожидания",
    lead: "Приглашения в альфу получают сначала из листа ожидания. Одно письмо для подтверждения, дальше только новости о запуске. Отписаться можно в любой момент.",
    email: "Почта",
    emailPlaceholder: "you@example.com",
    useCase: "Для чего вам Mirage? (необязательно)",
    useCaseNone: "Не хочу говорить",
    useCases: {
      agency: "Агентство: аккаунты клиентов",
      ecommerce: "E-commerce и маркетплейсы",
      affiliate: "Арбитраж трафика и партнёрский маркетинг",
      automation: "Автоматизация и ИИ-агенты",
      privacy: "Приватность",
      qa: "Тестирование и QA",
      other: "Другое",
    },
    submit: "Записаться",
    sending: "Отправляем…",
    share: "Отправить ссылку другу",
    shareCopied: "Ссылка скопирована",
    consent: "Записываясь, вы соглашаетесь получать письма о Mirage Browser. Подробнее — в",
    privacyLink: "Политике конфиденциальности",
    platform: "Для какой системы нужна сборка?",
    platforms: {
      macos: {
        name: "macOS",
        requirement: "12 и новее, Apple silicon и Intel",
        note: "Альфа-сборка для macOS в виде DMG. Ссылка и контрольная сумма SHA-256 придут вместе с приглашением.",
      },
      linux: {
        name: "Linux",
        requirement: "Ubuntu 22.04 и новее, x64",
        note: "Альфа-сборка для Linux в виде AppImage или DEB. Ссылка и контрольная сумма SHA-256 придут вместе с приглашением.",
      },
      windows: {
        name: "Windows",
        requirement: "10 и 11, x64 · позже",
        note: "Windows выйдет после macOS и Linux, когда сборка будет подписана. Мы напишем, когда она будет готова; ставить пока нечего.",
      },
    },
    success: "Проверьте почту: мы отправили ссылку для подтверждения.",
    errors: {
      invalid: "Похоже, в адресе почты ошибка.",
      bot: "Проверка на бота не прошла. Обновите страницу и попробуйте снова.",
      check_again: "Проверка на бота не прошла. Пройдите её ещё раз над кнопкой и отправьте форму снова.",
      check_first:
        "Остался один шаг: пройдите проверку на бота над кнопкой. После этого форма отправится сама.",
      check_blocked:
        "Проверка на бота не завершилась. Если она не повторится сама, отключите блокировщик на этой странице и обновите её или напишите нам: {contact}.",
      mail_failed: "Не получилось отправить письмо. Попробуйте через несколько минут.",
      not_configured: "Лист ожидания откроется совсем скоро. Загляните через день-два.",
      network: "Ошибка сети. Попробуйте ещё раз.",
    },
  },
  support: {
    title: "Поддержка",
    metaDescription:
      "Как получить помощь по Mirage Browser: центр помощи, почта поддержки, чат сообщества и сроки ответа.",
    lead: "Большинство ответов есть в центре помощи. Если вашего нет, напишите нам: письмо с данными ниже обычно решается за один ответ.",
    helpTitle: "Центр помощи",
    helpText: "Проблемы с запуском, ложные срабатывания антивирусов, где хранятся данные.",
    commonTitle: "Частые проблемы",
    helpLink: "Открыть центр помощи",
    channelsTitle: "Каналы и сроки ответа",
    channel: "Канал",
    who: "Для кого",
    response: "Ответ",
    rows: {
      email: ["Почта поддержки", "Все", "1 рабочий день на Pro и выше, 3 рабочих дня на Free"],
      chat: ["Чат сообщества в Telegram", "Все", "Без гарантии: отвечают сообщество и команда"],
    },
    write: "Написать в поддержку",
    includeTitle: "Что написать",
    include: [
      "Версию приложения и операционную систему. Они подставятся сами, если открыть эту страницу из приложения.",
      "Что вы делали, что ожидали и что произошло.",
      "Точный текст ошибки или снимок экрана, на котором скрыты почта, прокси и названия аккаунтов.",
    ],
    never:
      "Поддержка никогда не просит пароли, cookies, логины прокси и ключ восстановления. Не отправляйте их тем, кто просит от нашего имени.",
    otherTitle: "Другие вопросы",
    privacy: "Ваши персональные данные: доступ, выгрузка, удаление",
    abuse: "Жалоба на злоупотребление Mirage Browser",
  },
  roadmap: {
    title: "Роадмап",
    metaDescription:
      "Что мы делаем в Mirage Browser и что будет дальше. Голосуйте за функции, которые нужны вам в первую очередь.",
    lead: "Что уже сделано, над чем работаем сейчас и что рассматриваем. Метка на карточке показывает, к какому выпуску функция запланирована. Голосуйте за то, что нужно вам раньше: от голосов зависит порядок работы.",
    statuses: {
      built: "Готово",
      in_progress: "В работе",
      planned: "Запланировано",
      considering: "Рассматриваем",
      shipped: "Вышло",
    },
    stages: { alpha: "Альфа", beta: "Бета", v1: "1.0", later: "Позже" },
    builtNote:
      "Работа закончена, но открытой загрузки пока нет. Каждая функция откроется не позже выпуска, указанного на метке.",
    shippedEmpty: "Пока пусто: первые функции выйдут с закрытой альфой.",
    vote: "Голосовать",
    voted: "Ваш голос",
    votesLabel: "голосов",
    signInTitle: "Подтвердите почту, чтобы голосовать",
    signInText:
      "Одно письмо со ссылкой, один раз на устройство. Мы храним только необратимый код адреса, чтобы одна почта считалась один раз.",
    signInSubmit: "Прислать ссылку",
    signInSuccess: "Проверьте почту: откройте ссылку из письма на этом устройстве, чтобы голосовать.",
    signedIn: "На этом устройстве можно голосовать.",
    forget: "Забыть меня",
    forgotten: "Ваши голоса и запись о вас удалены.",
    suggest: "Чего-то не хватает? Напишите нам:",
    errors: {
      invalid: "Адрес почты выглядит неправильно.",
      bot: "Проверка на бота не прошла. Обновите страницу и попробуйте снова.",
      mail_failed: "Не удалось отправить письмо. Попробуйте через несколько минут.",
      not_configured: "Голосование откроется вместе с листом ожидания. Загляните чуть позже.",
      network: "Ошибка сети. Попробуйте снова.",
      expired: "Срок ссылки истёк. Запросите новую ниже.",
      session: "Это устройство больше не подтверждено. Запросите новую ссылку ниже.",
    },
  },
  pages: {
    checkEmail: {
      title: "Проверьте почту",
      text: "Мы отправили ссылку для подтверждения, она действует 7 дней. Не видите письма? Загляните в спам или запишитесь снова через 10 минут, чтобы получить новое.",
    },
    confirm: {
      title: "Подтвердите почту",
      text: "Нажмите кнопку, чтобы подтвердить место в листе ожидания.",
      button: "Подтвердить",
      confirmed: "Готово! Вы в листе ожидания. Напишем, когда откроется альфа.",
      already: "Этот адрес уже подтверждён.",
      expired: "Срок ссылки истёк. Запишитесь снова, чтобы получить новую.",
      invalid: "Ссылка недействительна. Запишитесь снова, чтобы получить новую.",
    },
    unsubscribe: {
      title: "Отписаться",
      text: "Нажмите кнопку, чтобы удалить адрес из листа ожидания. Мы удалим его сразу.",
      button: "Отписаться",
      done: "Адрес удалён. Жаль, что уходите.",
      invalid: "Ссылка недействительна или адрес уже удалён.",
    },
    error: {
      title: "Что-то пошло не так",
      back: "Вернуться к форме",
    },
    billing: {
      title: "Вернитесь в Mirage Browser",
      paid: "Оплатили? Закройте вкладку и вернитесь в приложение: тариф обновится в течение минуты. Оплата криптой засчитывается, когда её подтвердит сеть, обычно в течение 30 минут.",
      cancelled: "Отменили или закрыли страницу оплаты? Ничего не списано.",
      stuck:
        "Тариф не обновился и через час? Напишите в поддержку с почты аккаунта. Никому не присылайте данные карты.",
      support: "Написать в поддержку",
    },
    pay: {
      title: "Оплата Mirage Browser",
      help: "Если окно оплаты Paddle не открылось, вернитесь в Mirage Browser и откройте ссылку на оплату ещё раз.",
      unavailable:
        "Оплата картой здесь недоступна. Вернитесь в Mirage Browser, чтобы увидеть доступные способы оплаты.",
    },
    notFound: {
      title: "Страница не найдена",
      text: "Такой страницы нет.",
      home: "На главную",
    },
  },
  download: {
    betaLead:
      "Mirage Browser в открытой бете. Скачайте бесплатно для своей системы и сверьте контрольную сумму SHA-256 перед установкой.",
    stableLead:
      "Скачайте Mirage Browser бесплатно для своей системы и сверьте контрольную сумму SHA-256 перед установкой.",
    version: "Версия",
    checksums: "Контрольные суммы SHA-256 всех файлов",
    yours: "Ваша система",
    platforms: { windows: "Windows", macos: "macOS", linux: "Linux (x64)", "linux-arm64": "Linux (ARM64)" },
    title: "Скачать",
    metaDescription:
      "Mirage Browser для macOS и Linux, Windows позже: когда можно будет скачать, поддерживаемые системы и как проверить сборку.",
    lead: "Публично скачать пока нечего. Mirage Browser в разработке. Закрытая альфа ещё не началась: она откроется для macOS и Linux, первыми приглашения получат люди из листа ожидания. Windows выйдет, когда её сборка будет подписана. Публичные загрузки откроются с бетой.",
    systems: "Поддерживаемые системы",
    systemsList: [
      "macOS 12 и новее (Apple silicon и Intel): с закрытой альфой",
      "Ubuntu 22.04 и новее и другие современные Linux (x64): с закрытой альфой",
      "Windows 10 и 11 (x64): позже",
    ],
    warningsTitle: "Почему система может предупреждать",
    warnings: [
      {
        title: "macOS",
        text: "Релизные сборки будут подписаны Developer ID и заверены Apple, они откроются как обычно. Ранние альфа-сборки могут быть без подписи: в первый раз нажмите на приложение правой кнопкой и выберите «Открыть».",
      },
      {
        title: "Антивирусы",
        text: "Антидетект-браузер меняет то, как браузер сообщает о себе, и некоторые антивирусы помечают это эвристикой. Скачивайте только с этого сайта или по ссылкам из наших писем и сверяйте контрольную сумму SHA-256.",
      },
      {
        title: "Windows SmartScreen, когда выйдет сборка для Windows",
        text: "Новые приложения для Windows начинают без репутации SmartScreen, даже если подписаны. Если увидите «Система Windows защитила ваш компьютер», проверьте, что издатель совпадает с указанным на этой странице, и выберите «Подробнее» → «Выполнить в любом случае».",
      },
    ],
    guidesTitle: "Инструкции по установке",
    verifyTitle: "Проверка загрузки",
    verifyText:
      "К каждой сборке прилагается контрольная сумма SHA-256. На macOS и Linux выполните shasum -a 256 <файл> и сравните результат.",
  },
  telemetry: {
    title: "Что отправляет приложение",
    metaDescription:
      "Полный список того, что отправляет Mirage Browser: отчёты об ошибках и аналитика, обе только с вашего согласия. Сгенерирован из кода.",
    lead: "Mirage отправляет два вида данных, оба управляются в «Настройки → Приватность». Список сгенерирован из кода, который проверяет каждое событие, поэтому он всегда полный.",
    crashTitle: "Отчёты об ошибках: только если вы их включите",
    crashText:
      "При падении или ошибке приложение отправляет тип и текст ошибки, стек вызовов нашего кода, версию приложения, ОС и архитектуру и случайный id установки. Перед отправкой адреса сайтов, пути в домашней папке, IP-адреса, логины и пароли прокси, почтовые адреса и длинные токены заменяются на ***. Дампы памяти не отправляются.",
    analyticsTitle: "Продуктовая аналитика: только с вашего согласия",
    analyticsText:
      "Если вы включите аналитику, приложение отправляет события ниже пакетами вместе с версией приложения, платформой, каналом обновлений, тарифом и случайным id установки. Время округляется вниз до часа. В событиях нет свободного текста и идентификаторов профилей, сайтов или аккаунтов.",
    event: "Событие",
    meaning: "Что значит",
    props: "Свойства",
    none: "нет",
    events: {
      "app.first_run": "Приложение впервые открыто после установки.",
      "app.started": "Приложение запущено.",
      "profile.created":
        "Созданы профили и способ: быстро, вручную, из шаблона, импортом или массово; количество — диапазоном.",
      "profile.launched": "Запущен профиль и с каким ядром браузера.",
      "core.launch_failed":
        "Ядро браузера не запустилось, и общая причина. Нужно, чтобы остановить неудачный выпуск обновления.",
      "account.signed_in": "В приложении выполнен вход в аккаунт Mirage.",
      "cloud.enabled": "Включена облачная синхронизация.",
      "plan.changed": "Тариф сменился с одного на другой.",
      "automation.used": "Использована автоматизация: локальный API, SDK, CLI или MCP.",
      "app.recovered":
        "После падения всего приложения пользователь ответил в окне «Восстановление»: сколько профилей было открыто (диапазон) и открыты ли снова ни один, часть или все.",
      "onboarding.source":
        "Ответ на первом запуске, с какого браузера вы переходите или начинаете с нуля: один из вариантов списка, без свободного текста.",
      "update.installed": "Установлено обновление приложения из канала stable или beta.",
    },
  },
  security: {
    title: "Безопасность: что мы видим и чего нет",
    metaDescription:
      "Как Mirage Browser шифрует профили на вашем устройстве, что видят наши серверы, у кого ключи и что будет, если их потерять.",
    lead: "Mirage устроен так, что взлом наших серверов или запрос к нам не раскрывает ваши профили. Ниже — что именно покидает ваш компьютер, в каком виде и кто может это прочитать.",
    tableTitle: "Куда уходят данные",
    data: "Данные",
    leaves: "Покидают компьютер",
    form: "В каком виде",
    reader: "Кто может прочитать",
    rows: [
      [
        "Имена, теги, заметки профилей",
        "Только облачные профили",
        "Зашифрованы на вашем устройстве",
        "Участники пространства",
      ],
      [
        "Отпечатки и настройки прокси",
        "Только облачные профили",
        "Зашифрованы на вашем устройстве",
        "Участники с правом просмотра профиля",
      ],
      [
        "Cookies и хранилище сайтов",
        "Только облачные профили",
        "Зашифрованы на вашем устройстве",
        "Участники с правом запуска профиля",
      ],
      [
        "Записи «Чёрного ящика»",
        "Нет, они остаются на вашем устройстве",
        "Зашифрованы на вашем устройстве",
        "Только вы, на этом устройстве",
      ],
      [
        "Посещённые сайты, содержимое страниц",
        "Никогда через Mirage",
        "Напрямую или через ваш прокси",
        "Никто в Mirage",
      ],
      ["Почта, способы входа", "Да, для аккаунта", "Открыто", "Mirage"],
      ["Данные карты", "Только платёжному партнёру", "—", "Платёжный партнёр, не Mirage"],
      ["Размеры, ревизии, время, id", "Да, для синхронизации", "Открыто", "Mirage"],
    ],
    keysTitle: "У кого ключи",
    keys: [
      "У каждого профиля свой ключ. Он обёрнут ключом рабочего пространства, а тот — для каждого участника. На наших серверах только обёрнутые ключи и шифротекст.",
      "Вход и разблокировка ключей разделены: из пароля входа ключ не выводится никогда, поэтому и мы не можем его вывести.",
      "Новый компьютер одобряется с уже доверенного: он показывает код, который вы подтверждаете на доверенном.",
      "При включении облака вы сохраняете recovery-ключ из 24 слов. Это последний способ вернуть доступ, если потеряны все доверенные компьютеры.",
      "Когда участник уходит из команды, ключ пространства меняется, и записанное после этого он прочитать не сможет.",
    ],
    cannotTitle: "Чего мы не можем",
    cannot: [
      "Прочитать или передать кому-то ваши облачные профили, прокси и cookies: ключей у нас нет.",
      "Восстановить зашифрованные данные, если потеряны все доверенные компьютеры и recovery-ключ. Локальных профилей на вашем компьютере это не касается.",
      "Видеть, какие сайты вы открываете: трафик браузера не идёт через нас.",
    ],
    limitsTitle: "Честные ограничения",
    limits: [
      "Участник команды, который может открыть профиль, может и расшифровать его. Скрыть прокси или отпечаток от роли — правило интерфейса, а не шифрование.",
      "Мы видим, сколько у вас профилей, их размер и время изменений: это нужно синхронизации.",
      "Независимый аудит криптографии запланирован до публичного релиза.",
    ],
    moreTitle: "Подробнее",
    privacy: "Политика конфиденциальности",
    telemetry: "Что отправляет приложение",
    cloudGuide: "Руководство по облаку",
    report: "Нашли уязвимость? Напишите на",
  },
  footer: {
    tagline:
      "Мультипрофильный браузер для команд: изолированные профили, сквозное шифрование, управляемая автоматизация.",
    telegram: "Новости и чат в Telegram",
    about: "О проекте",
    legal: "Документы",
    product: "Продукт",
    contact: "Связь",
    rights: "Mirage Browser",
    trademarks:
      "Firefox — товарный знак Mozilla Foundation. Другие названия продуктов — товарные знаки их владельцев. Mirage Browser не связан с ними и не одобрен ими.",
    draft: "Черновик",
    version: "Версия",
    updated: "Обновлено",
    draftNote: "Документ — черновик и может измениться до публичной беты.",
    consentText:
      "Сайт считает визиты без cookies. Можно также включить Google Analytics? Он ставит cookies, чтобы видеть, как посетители пользуются сайтом.",
    consentAllow: "Разрешить",
    consentDeny: "Нет, спасибо",
    consentSettings: "Настройки cookies",
  },
  legal: {
    privacy: "Политика конфиденциальности",
    aup: "Правила использования",
    terms: "Условия обслуживания",
    refunds: "Политика возвратов",
    dpa: "Соглашение об обработке данных",
    "open-source": "Открытый код",
  },
  legalDescriptions: {
    privacy: "Какие персональные данные собирает Mirage Browser, зачем, сколько хранит и как их удалить.",
    aup: "Что можно и нельзя делать с Mirage Browser и что бывает при нарушении правил.",
    terms: "Условия использования Mirage Browser, облачного сервиса и платных тарифов.",
    refunds: "Когда и как Mirage Browser возвращает деньги за тарифы и аддоны.",
    dpa: "Как Mirage Browser обрабатывает персональные данные в командных пространствах по поручению организаций (ст. 28 GDPR).",
    "open-source":
      "Открытые компоненты Mirage Browser, их лицензии и где взять исходный код браузерного ядра.",
  },
};

// Partial languages translate what their pages read; the rest stays English.
export const STRINGS: Record<Locale, Strings> = {
  en,
  ru,
  uk: { ...en, ...UK_STRINGS, ...UK_EXTRA, pages: { ...en.pages, ...UK_PAGES } },
  pt: { ...en, ...PT_STRINGS, ...PT_MAIN, pages: { ...en.pages, ...PT_PAGES } },
  es: { ...en, ...ES_STRINGS, ...ES_MAIN, pages: { ...en.pages, ...ES_PAGES } },
};

/** Path prefix of a locale: English lives at the root. */
