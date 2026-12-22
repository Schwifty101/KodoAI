// -----------------------------------------------------------------------------
// PERSONAL INJURY FIRMS (/legal-intake)
// The offer for injury firms with 5 to 25 attorneys: four stages, bought one at
// a time on a monthly retainer. Prices and terms must match
// https://sobanahmad.dev/law-firms, so change both together.
// Only list something under "in use" if a client uses it today.
// Shape and rendering: src/lib/solutions/types.ts.
// -----------------------------------------------------------------------------

import type { Solution } from "@/lib/solutions/types";

export const legalIntake: Solution = {
  slug: "legal-intake",
  updated: "2026-12-22",
  navLabel: "LEGAL",
  meta: {
    title: "AI Intake & Operations for Personal Injury Firms | KodoAI",
    description:
      "KodoAI builds and runs AI operations for personal injury firms with 5 to 25 attorneys, from first contact to signed retainer. From $2,500 a month.",
  },

  teaser: {
    eyebrow: "// PERSONAL INJURY FIRMS",
    title: "FROM FIRST CONTACT TO SIGNED RETAINER",
    body: "For injury firms with 5 to 25 attorneys and 75 or more inquiries a month. We build and run the system that takes each inquiry to a signed retainer, then the stages after that. From $2,500 a month.",
    capabilities: ["SIGN", "PREPARE", "SETTLE", "COMMAND"],
    cta: "SEE THE STAGES AND PRICES",
  },

  hero: {
    eyebrow: "// PERSONAL INJURY FIRMS, 5 TO 25 ATTORNEYS",
    title: "RUN LIKE AN ENTERPRISE INJURY FIRM",
    titleSub: "BEFORE YOU ARE ONE",
    ambient: "INJURY",
    lead: "Your firm gets 75 or more inquiries a month, and when nobody calls one of them back, you are the only person who would notice. KodoAI builds and runs the system that takes each one from first contact to a signed retainer, then the stages after that.",
    primaryCta: "BOOK A CALL",
    secondaryCta: "SEE THE PRICES",
    secondaryHref: "#retainers",
  },

  scenes: {
    eyebrow: "// YOU WILL KNOW IF THIS IS YOUR FIRM",
    heading: { lead: ["THEY HAD ALREADY"], tail: "PICKED YOU.", tailAccent: false },
    items: [
      {
        title: "Monday morning",
        description:
          "Somebody was hurt on Saturday and filled in your form. Your team calls back on Monday. They signed with another firm on Sunday night.",
      },
      {
        title: "The retainer that went out Thursday",
        description:
          "It is still unsigned. Your intake person thinks the case manager is chasing it. The case manager thinks intake is.",
      },
      {
        title: "Your best paralegal is on the phones",
        description:
          "Your intake person just quit. So the person you pay to move cases is asking strangers for the date of their accident.",
      },
      {
        title: "The bigger ad budget",
        description:
          "You approved it in the spring. The phone rings more. The number of signed cases has barely moved, and the agency says the leads are fine.",
      },
      {
        title: "The question nobody can answer",
        description:
          "You ask how many cases you wanted and lost last month. Somebody opens a spreadsheet that was last right in March.",
      },
      {
        title: "Your week off",
        description: "You spend it answering texts, because you are the only one who knows where everything is.",
      },
    ],
  },

  capabilitiesEyebrow: "// THE ROAD TO ENTERPRISE",
  capabilitiesHeading: { lead: ["FOUR STAGES."], tail: "ONE AT A TIME.", tailAccent: false },
  capabilities: [
    {
      num: "01",
      title: "Sign",
      description:
        "Calls, forms and referrals land in one list. Each person is screened with your questions, followed up and brought to a signed retainer.",
    },
    {
      num: "02",
      title: "Prepare",
      description:
        "Records and bills are requested, chased and filed. Clients hear where their case stands without calling you.",
    },
    {
      num: "03",
      title: "Settle",
      description:
        "The demand is drafted from the file for an attorney to correct and approve. Liens and deadlines are tracked.",
    },
    {
      num: "04",
      title: "Command",
      description: "You open one screen and see leads, signed cases, stalled files and what each source brought in.",
    },
  ],

  orchestration: {
    eyebrow: "// STATUS, DECEMBER 2026",
    heading: { lead: ["WHAT ALREADY RUNS"], tail: "AT A LAW FIRM.", tailAccent: false },
    columns: { stage: "Stage", whatHappens: "In use at AR&CO today", controlPoint: "What we would build for you" },
    rows: [
      {
        stage: "Sign",
        whatHappens: "Client intake, conflict pre-screening, booking and rebooking, follow-up on unsigned retainers and payments",
        controlPoint: "Your screening questions, e-signature and calls",
      },
      {
        stage: "Prepare",
        whatHappens: "Documents, case timelines and WhatsApp scheduling",
        controlPoint: "Requests for medical records and bills",
      },
      {
        stage: "Settle",
        whatHappens: "Not in use there",
        controlPoint: "Demand drafts, settlement figures and lien tracking",
      },
      {
        stage: "Command",
        whatHappens: "Reports and a full activity log",
        controlPoint: "Cost per signed case and net fee, by source",
      },
    ],
  },

  proof: {
    eyebrow: "// AR&CO LAW ASSOCIATES",
    heading: { lead: ["UP TO TWO WEEKS OF PAPERWORK,"], tail: "NOW 20 MINUTES.", tailAccent: true },
    body: "AR&CO is a litigation firm. It argues constitutional cases, handles international arbitration and lists accident claims among its work. Its clients are large companies. Signing one up took 1 to 2 weeks. With their documents ready, they now do it themselves in 15 to 20 minutes, and 10 to 15 staff work in a system we built in six weeks.",
    cta: { label: "READ THE CASE STUDY", href: "/case-study/law-firm-operations-automation" },
  },

  pricing: {
    eyebrow: "// THE RETAINERS",
    heading: { lead: ["WHAT YOU PAY,"], tail: "AND WHAT YOU KEEP.", tailAccent: false },
    intro: "Three-month minimum, then month to month. No setup fee. We take on at most four new firms each quarter.",
    plans: [
      {
        name: "Foundation",
        price: "$2,500 a month",
        amount: 2500,
        audience: "Fixing intake first",
        description: "The Sign stage, built, run and improved.",
      },
      {
        name: "Growth",
        price: "$4,500 a month",
        amount: 4500,
        audience: "Growing the caseload",
        description: "The Sign stage, then a new stage each quarter and the owner's dashboard.",
      },
      {
        name: "Enterprise",
        price: "From $8,000 a month",
        amount: 8000,
        startingPrice: true,
        audience: "Several offices or teams",
        description: "All four stages, scoped across every office.",
      },
    ],
    terms: [
      {
        title: "If the first stage misses, you stop paying",
        description:
          "We agree a date and a set of tests for your first stage in writing. If it misses either one, billing stops until it passes. If it still has not passed 30 days later, you can leave at once and we help you hand everything over.",
      },
      {
        title: "It belongs to you",
        description:
          "The code, the data and the accounts are in your firm's name from day one. If you cancel, you keep all of it.",
      },
    ],
    note: "US dollars. Third-party software and AI usage are billed to your own accounts.",
  },

  fit: {
    eyebrow: "// IS THIS YOUR FIRM?",
    intro:
      "Count inquiries, not people. A firm with six attorneys and 120 inquiries a month has this problem. A firm with thirty attorneys and 40 inquiries a month probably does not.",
    industries: [
      {
        title: "You have the volume",
        description: "75 or more people contact your firm each month, and you already pay for the ads or referrals that bring them.",
      },
      {
        title: "You have tried to fix it",
        description:
          "Another intake hire covered one shift. The software needed somebody to run it. The answering service put the follow-up back on your desk.",
      },
      {
        title: "Your attorneys keep the decisions",
        description:
          "They decide on conflicts, on which cases to take and on every engagement. The system gathers, checks, reminds and records.",
      },
    ],
    notRightFit:
      "If you get fewer than 40 inquiries a month, or one good intake hire would solve it, we will tell you so on the call.",
  },

  faq: {
    eyebrow: "// FAQ",
    intro: "What injury firm owners ask before they start.",
    headingTop: "Questions,",
    headingBottom: "Answered",
    items: [
      {
        q: "What does AI automation for a personal injury firm cost?",
        a: "Our retainers are $2,500 a month for intake, $4,500 a month to add a new stage each quarter, and from $8,000 a month for several offices. There is a three-month minimum and no setup fee. Third-party software and AI usage are billed to your own accounts.",
      },
      {
        q: "Have you built this for a law firm before?",
        a: "Yes. AR&CO Law Associates works in a system we built in six weeks. It is a litigation firm whose work includes accident claims, constitutional cases and international arbitration. Its clients are large companies, and signing one up took 1 to 2 weeks. With their documents ready, they now do it in 15 to 20 minutes. The injury-specific parts, such as chasing records, are built for your firm.",
      },
      {
        q: "Does it work with our case management software?",
        a: "The connection is built for your firm, whether you run Clio, Filevine, CASEpeer or something else. We check what your software lets another system read and write before you commit, and you get the answer in writing.",
      },
      {
        q: "Can it answer the phone?",
        a: "Yes, that can be built into the Sign stage. Callers are told they are not speaking to a human, and anything the system cannot answer goes to a person at your firm.",
      },
      {
        q: "Does AI decide which cases we take?",
        a: "No. It asks your questions, checks your records for a possible conflict and puts the file in front of an attorney. The attorney decides on conflicts, on the case and on the engagement.",
      },
      {
        q: "How do you handle client data and state bar rules?",
        a: "The data and the accounts stay in your firm's name. Before anything is built, we agree with you who can open what, where the data is kept and what your state bar's rules on client data, advertising and AI require. Automated texts and calls go only to people who agreed to them.",
      },
      {
        q: "What happens if we leave?",
        a: "You keep the code, the data, the accounts and written instructions for running the system. Another developer can take it over.",
      },
    ],
  },

  cta: {
    heading: { lead: ["HOW MANY INQUIRIES", "LAST MONTH?"], tail: "HOW MANY SIGNED?", tailAccent: true },
    body: "Bring those two numbers to a 15-minute call. We work out where the rest went and which stage to fix first.",
    label: "BOOK A CALL",
  },
};
