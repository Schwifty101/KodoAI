import type { Solution } from "@/lib/solutions/types";

// Examples describe possible custom work, not an existing product or client results.
export const medSpa: Solution = {
  slug: "med-spa",
  navLabel: "MED SPA",
  meta: {
    title: "Custom AI Systems for Med Spas | KodoAI",
    description: "Custom AI systems for med spa inquiry, booking and follow-up workflows, shaped around your team's needs and existing tools.",
  },
  teaser: {
    eyebrow: "// MED SPA OPERATIONS",
    title: "MED SPA INQUIRY AND BOOKING",
    body: "We build custom AI systems for med spas that want to improve the handoff between an inquiry and a booking. The work depends on your team's workflow and the tools you use.",
    capabilities: ["INQUIRY COORDINATION", "BOOKING HANDOFFS", "FOLLOW-UP", "REBOOKING"],
    cta: "EXPLORE MED SPA WORKFLOWS",
  },
  hero: {
    eyebrow: "// CUSTOM AI SYSTEMS FOR MED SPAS",
    title: "FROM INQUIRY",
    titleSub: "TO BOOKING",
    ambient: "MEDSPA",
    lead: "We build custom AI systems for med spas that want to improve the handoff between an inquiry and a booking. Depending on your workflow, we can help coordinate inquiries, support follow-up and connect the tools your team uses.",
    primaryCta: "DISCUSS YOUR WORKFLOW",
    secondaryCta: "EXPLORE THE WORKFLOW",
  },
  capabilitiesEyebrow: "// WORKFLOWS WE CAN EXPLORE",
  capabilitiesHeading: { lead: ["YOUR WORKFLOW."], tail: "YOUR SYSTEM.", tailAccent: false },
  capabilities: [
    { num: "01", title: "Inquiry Coordination", description: "Help your team organize inquiries from the channels relevant to your practice." },
    { num: "02", title: "Booking Handoffs", description: "Support the handoff from an inquiry to your team's existing booking process." },
    { num: "03", title: "Follow-up", description: "Help staff follow up on inquiries according to your process and permissions." },
    { num: "04", title: "Staff Handoffs", description: "Route questions or exceptions to a member of your team when appropriate." },
    { num: "05", title: "Capacity", description: "Support repetitive booking-related work so staff can focus on work that needs their attention." },
    { num: "06", title: "Rebooking", description: "Support rebooking follow-up around your practice's existing processes and permissions." },
  ],
  orchestration: {
    eyebrow: "// AN EXAMPLE WORKFLOW",
    heading: { lead: ["FROM INQUIRY"], tail: "TO HANDOFF.", tailAccent: false },
    columns: { stage: "Stage", whatHappens: "Possible support", controlPoint: "What to consider" },
    rows: [
      { stage: "Inquiry", whatHappens: "Organize inquiries from selected channels", controlPoint: "Available channels and permissions" },
      { stage: "Context", whatHappens: "Capture the information needed for a follow-up", controlPoint: "Collect only what is needed" },
      { stage: "Handoff", whatHappens: "Route an inquiry to the right staff member", controlPoint: "Your team's responsibilities" },
      { stage: "Booking", whatHappens: "Support the existing booking process", controlPoint: "Your tools and booking rules" },
      { stage: "Follow-up", whatHappens: "Help staff follow up when appropriate", controlPoint: "Your process and permissions" },
      { stage: "Rebooking", whatHappens: "Support a return-visit workflow", controlPoint: "Staff oversight and existing tools" },
    ],
  },
  flow: {
    eyebrow: "// ONE POSSIBLE FLOW",
    heading: { lead: ["YOUR INQUIRIES."], tail: "A CLEAR HANDOFF.", tailAccent: false },
    intro: "The right flow depends on your practice. This example shows where a custom system could support your team, subject to the channels and tools available.",
    caption: "Example flow from inquiry channels through coordination and staff handoff to booking and follow-up.",
    source: { label: "// INQUIRY CHANNELS", items: ["Phone calls", "Web forms", "Messages"] },
    stages: [
      { num: "01", title: "Inquiry", caption: "// THE FIRST CONTACT", nodes: [
        { title: "Calls", detail: "A practice may want support coordinating phone inquiries." },
        { title: "Messages", detail: "A practice may want to organize inquiries from its existing messaging channels." },
      ] },
      { num: "02", title: "Coordination", caption: "// THE HANDOFF", nodes: [
        { title: "Inquiry details", detail: "Capture the business information needed for a staff follow-up." },
        { title: "Staff handoff", detail: "Route questions and exceptions according to the practice's process." },
      ] },
      { num: "03", title: "Booking", caption: "// WORK WITH YOUR TOOLS", nodes: [
        { title: "Booking workflow", detail: "Support the practice's existing booking process where the tools allow it." },
        { title: "Follow-up", detail: "Help staff coordinate follow-up according to the practice's permissions." },
      ] },
    ],
    loop: { label: "REBOOKING", detail: "A practice can also explore follow-up for rebooking within its own processes and permissions." },
    record: { eyebrow: "// STAFF HANDOFF", title: "Inquiry Details", detail: "The information shared with staff depends on the workflow and the tools involved." },
    core: { eyebrow: "// YOUR PRACTICE", steps: ["Staff review", "Booking", "Follow-up"], detail: "Your team remains responsible for clinical judgment and treatment decisions." },
  },
  fit: {
    eyebrow: "// WHO THIS IS FOR",
    intro: "For med spa owners and operators considering improvements to inquiry, booking or follow-up workflows.",
    industries: [
      { title: "Inquiry to Booking", description: "Coordinate the handoff between the channels where inquiries arrive and the team responsible for booking." },
      { title: "Capacity", description: "Explore ways to support repetitive booking-related work and route exceptions to staff." },
      { title: "Rebooking", description: "Support follow-up around return visits using the practice's existing process and permissions." },
    ],
    notRightFit: "If your existing tools already meet the need, a custom system may not be necessary.",
  },
  testimonials: {
    eyebrow: "// WORKFLOWS TO EXPLORE",
    heading: { lead: ["START WITH"], tail: "YOUR WORKFLOW.", tailAccent: false },
    quoted: false,
    label: "Examples of workflows to explore",
    items: [
      { quote: "How do inquiries move from your channels to the person responsible for following up?", name: "INQUIRY", role: "Coordinate the handoff", location: "inquiry to booking" },
      { quote: "What information does your team need before it can respond to an inquiry?", name: "CONTEXT", role: "Support staff follow-up", location: "inquiry details" },
      { quote: "Which booking-related tasks could your existing tools already handle?", name: "CAPACITY", role: "Review the current process", location: "booking workflow" },
      { quote: "How does your team handle a booking question that needs a person?", name: "HANDOFF", role: "Keep staff in control", location: "team review" },
      { quote: "What follow-up fits your practice's process for return visits?", name: "REBOOKING", role: "Explore follow-up", location: "return visits" },
    ],
  },
  faq: {
    eyebrow: "// FAQ",
    intro: "Questions about custom work for med spas.",
    headingTop: "Questions,",
    headingBottom: "Answered",
    items: [
      { q: "Does the system make clinical decisions?", a: "No. Clinical judgment, diagnosis and treatment decisions remain with your qualified team." },
      { q: "Do we have to replace our booking software?", a: "Not necessarily. We look at your existing workflow and tools. Whether a connection is possible depends on the systems and access involved." },
      { q: "Is this an off-the-shelf platform?", a: "No. We build custom systems around the workflow and needs of each practice." },
      { q: "Can you help with follow-up and rebooking?", a: "We can explore follow-up and rebooking support that fits your process, permissions and existing tools." },
      { q: "What should we share when contacting you?", a: "Tell us about your business and the workflow you want to improve. Please do not send patient records or medical details." },
      { q: "What does a project cost?", a: "Scope and cost depend on the workflow, systems and work involved. We can discuss your needs before proposing a project." },
    ],
  },
  cta: {
    heading: { lead: ["WANT TO DISCUSS"], tail: "YOUR WORKFLOW?", tailAccent: true },
    body: "Tell us about your practice and the inquiry or booking workflow you want to improve.",
    label: "DISCUSS YOUR WORKFLOW",
  },
};
