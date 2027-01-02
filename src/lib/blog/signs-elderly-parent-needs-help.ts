import type { Post } from "./types";

// Seasonal: searches peak in December and January (holiday visits).
// Quotes the CDC falls figure and the FBI 2025 internet crime report (via AARP).
export const signsParentNeedsHelp: Post = {
  slug: "signs-elderly-parent-needs-help",
  title: "10 Signs Your Elderly Parent Needs Help (A Holiday Visit Checklist)",
  seo: {
    title: "10 Signs Your Elderly Parent Needs Help: Holiday Visit Checklist",
    description:
      "Visiting Mom or Dad this season? Here are 10 signs your elderly parent needs help, what each one means, and what to do next, without starting a fight.",
  },
  category: "Getting started",
  tags: ["Warning signs", "Holiday visits", "Getting started"],
  publishedAt: "2026-12-10",
  cover: {
    file: "signs-elderly-parent-needs-help.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter noticing changes while visiting her elderly father at home over the holidays, signs an elderly parent needs help",
    title: "10 signs your elderly parent needs help",
  },
  sources: ["Older Adult Falls Data, CDC", "New FBI Report: $20.9 Billion Lost to Internet Crimes in 2025, AARP"],
  body: [
    {
      type: "p",
      text: "On the phone, Mom is always “fine.” Then you walk into her kitchen for the holidays and see three-week-old milk in the fridge and a stack of unopened mail on the counter.",
    },
    {
      type: "p",
      text: "Holiday visits are often the first time adult children see how their parents really live. One odd moment means nothing. A pattern is a sign your elderly parent needs help, and catching it early gives you time to plan instead of reacting to a crisis.",
    },
    { type: "p", text: "Below are the 10 signs to look for, where to look during your visit, what each one can mean, and what to do next." },

    { type: "h2", text: "Quick checklist for your visit" },
    {
      type: "table",
      head: ["#", "Sign", "Where to look"],
      rows: [
        ["1", "Not eating well, weight loss", "Fridge, pantry, how clothes fit"],
        ["2", "Unopened mail, late bills", "Kitchen counter, desk, mailbox"],
        ["3", "Medication mix-ups", "Pill bottles, pill box, bathroom cabinet"],
        ["4", "Falls, bruises, unsteady walking", "Arms and legs, how they move around the house"],
        ["5", "Changes in hygiene", "Hair, clothes, laundry pile, bathroom"],
        ["6", "The house slipping", "Clutter, dishes, burnt pans, yard"],
        ["7", "Memory loss beyond normal forgetting", "Conversations, calendar, repeated questions"],
        ["8", "Driving problems", "Dents and scrapes on the car, a ride along"],
        ["9", "Pulling away from people", "Calendar, phone, what they talk about"],
        ["10", "Scams and money pressure", "Mail, phone calls, new “friends,” gift cards"],
      ],
    },

    { type: "h2", text: "1. They're not eating well" },
    {
      type: "p",
      text: "Open the fridge. Expired food, very little food, or a pile of the same frozen meals can mean cooking has become too hard. Loose clothes or a belt on a new notch point to weight loss.",
    },
    { type: "p", text: "**What it can mean:** trouble shopping or cooking, low appetite from depression or medication, dental pain, or early memory problems." },
    {
      type: "p",
      text: "**What to do:** cook a meal together and watch how they manage. Ask about grocery delivery or a meal service. If they've lost weight without trying, tell their doctor.",
    },

    { type: "h2", text: "2. The mail is piling up" },
    {
      type: "p",
      text: "Unopened envelopes, late notices or shut-off warnings are one of the clearest early signs. Paying bills takes planning and memory, and those skills often slip before anything else.",
    },
    { type: "p", text: "**What it can mean:** confusion about money, poor eyesight, or simply feeling overwhelmed." },
    {
      type: "p",
      text: "**What to do:** offer to “help sort the mail” together. Set up automatic payments for the big bills. This is also the moment to ask whether a [power of attorney](/blogs/guides/power-of-attorney-for-elderly-parent) is in place, while your parent can still sign one.",
    },

    { type: "h2", text: "3. Their medications are a mess" },
    {
      type: "p",
      text: "Look at the pill bottles. Are some empty while others are full? Are there pills from two different pharmacies, or old prescriptions mixed with new ones? A pill box with Tuesday still full on Friday tells you a lot.",
    },
    { type: "p", text: "**What it can mean:** missed doses, double doses, or drugs that interact. Taking the wrong medicine can cause dizziness, confusion and falls." },
    {
      type: "p",
      text: "**What to do:** make one up-to-date list of every medicine, dose and time. Our guide on [how to manage multiple medications](/blogs/guides/manage-multiple-medications) walks through it, and our [free printable medication list](/pages/free-medication-list) gives you the page to fill in. Bring the list to their next appointment and ask the doctor or pharmacist to review it.",
    },

    { type: "h2", text: "4. They've fallen, or they move like they might" },
    {
      type: "p",
      text: "Watch how your parent gets out of a chair and walks across the room. Holding onto walls and furniture, shuffling, or unexplained bruises are warning signs. Ask directly, “Have you fallen this year?” Many older adults don't mention it.",
    },
    { type: "p", text: "Falls are common. The CDC reports that over 14 million adults age 65 and older, or 1 in 4, report falling every year." },
    { type: "p", text: "**What it can mean:** weak legs, balance or vision problems, medication side effects, or hazards at home." },
    {
      type: "p",
      text: "**What to do:** walk through the house with our [home safety checklist](/blogs/guides/home-safety-checklist-for-seniors) to clear rugs and clutter, add night lights and grab bars, and ask their doctor about a fall risk check.",
    },

    { type: "h2", text: "5. Changes in hygiene and clothing" },
    {
      type: "p",
      text: "The same outfit three days running, unwashed hair, body odor or a huge laundry pile can mean bathing and dressing have become hard. A slippery tub or stiff joints are often the reason, not carelessness.",
    },
    { type: "p", text: "**What it can mean:** fear of falling in the shower, pain, low energy, depression or memory loss." },
    {
      type: "p",
      text: "**What to do:** a shower chair and grab bars solve a lot. If it's more than that, a few hours a week of in-home help with bathing is often the first paid help families bring in. See [what in-home care costs](/blogs/guides/cost-of-in-home-care).",
    },

    { type: "h2", text: "6. The house is slipping" },
    {
      type: "p",
      text: "Dirty dishes, clutter in walkways, burnt pots, a dead light bulb nobody replaced, a yard that used to be neat. Your parent may still say everything is under control.",
    },
    { type: "p", text: "**What it can mean:** the physical work of keeping a home has become too much, or planning and memory are slipping." },
    {
      type: "p",
      text: "**What to do:** fix what you can during the visit, then line up regular help: a cleaner, a neighbor's teenager for the yard, or a home care aide.",
    },

    { type: "h2", text: "7. Memory loss that goes beyond normal forgetting" },
    {
      type: "p",
      text: "Everyone forgets a name sometimes. Watch for asking the same question several times in an hour, getting lost on a familiar drive, missing appointments, or trouble following a conversation.",
    },
    {
      type: "p",
      text: "**What it can mean:** sudden confusion can be a medical problem, like [an infection](/blogs/guides/uti-in-elderly) or a medication issue, and needs a doctor quickly. Slow, steady changes can be a sign of the [early stages of dementia](/blogs/guides/stages-of-dementia#stage-3-mild-cognitive-impairment).",
    },
    {
      type: "p",
      text: "**What to do:** write down what you saw and when, and share it with their doctor. If dementia is diagnosed, our guide to [distraction techniques for dementia caregivers](/blogs/guides/dementia-distraction-techniques) helps with hard moments.",
    },

    { type: "h2", text: "8. Driving has become risky" },
    {
      type: "p",
      text: "Walk around the car. New dents and scrapes are a quiet clue. Better still, let your parent drive you somewhere and watch for drifting between lanes, missed stop signs or getting lost.",
    },
    { type: "p", text: "**What it can mean:** slower reactions, poor vision, or confusion." },
    {
      type: "p",
      text: "**What to do:** don't take the keys over dinner. Suggest an eye exam and a driving assessment, and set up other ways to get around before driving stops. Our guide to [when an elderly parent should stop driving](/blogs/guides/when-should-elderly-parent-stop-driving) sorts the warning signs by how urgent they are.",
    },

    { type: "h2", text: "9. They're pulling away from people" },
    {
      type: "p",
      text: "Ask what they did last week. If the answer is “nothing,” or they've dropped church, clubs or friends they loved, pay attention. Isolation and low mood often go together.",
    },
    { type: "p", text: "**What it can mean:** loneliness, depression, hearing loss that makes conversation tiring, or no longer being able to get places." },
    {
      type: "p",
      text: "**What to do:** set a regular call schedule, look at senior center programs, and check whether hearing aids or transportation would help.",
    },

    { type: "h2", text: "10. Signs of scams or money pressure" },
    {
      type: "p",
      text: "Look for gift cards, wire receipts, many new magazine subscriptions or charity mail, a new online “friend,” or a parent who suddenly won't talk about money.",
    },
    {
      type: "p",
      text: "Older adults are a top target. Americans age 60 and older reported about $7.7 billion in losses in the FBI's 2025 internet crime report, about 60% more than in 2024.",
    },
    { type: "p", text: "**What it can mean:** your parent is being targeted, is lonely, or is having trouble judging risk." },
    {
      type: "p",
      text: "**What to do:** stay calm, since shame makes people hide it. Turn on bank alerts, put them on the Do Not Call list, and report fraud at [ic3.gov](https://www.ic3.gov) or to the National Elder Fraud Hotline (1-833-372-8311).",
    },

    { type: "h2", text: "What to do after the visit" },
    { type: "p", text: "You've noticed a few signs. Here is a calm order of steps." },
    {
      type: "ol",
      items: [
        "**Write down what you saw.** Note each sign and the date. Specifics help when you talk to your parent, your siblings and the doctor.",
        "**Talk to your siblings before you talk to your parent.** Agree on what you saw and who does what, so your parent doesn't hear three different plans.",
        "**Book a doctor visit and go along.** Many signs above, from confusion to falls, have medical causes that can be treated.",
        "**Get the paperwork in one place.** Medications, doctors, insurance, and legal documents. You can [put a binder together yourself](/blogs/guides/how-to-make-a-medical-binder) in a weekend, or use our [Medical Binder](/products/medical-binder), which has the pages ready to fill in. Either way, whoever is helping can find things fast.",
        "**Match the help to the need.** Start small and add more as needed:",
      ],
    },
    {
      type: "table",
      head: ["Level of need", "What help looks like"],
      rows: [
        ["A few tasks are slipping", "Family check-ins, grocery delivery, automatic bill pay, [respite care](/blogs/guides/respite-care)"],
        ["Daily tasks are hard", "A home care aide a few hours a week"],
        ["Safety risk most of the day", "Full-time or [24-hour care at home](/blogs/guides/24-hour-care-at-home)"],
        ["Needs care around the clock and home isn't safe", "[Assisted living](/blogs/guides/in-home-care-vs-assisted-living) or memory care"],
      ],
    },
    {
      type: "p",
      text: "If a family member will provide paid care, a written caregiver agreement protects everyone. Our guide on [getting paid for caring for a parent](/blogs/guides/get-paid-caring-for-parent) explains why.",
    },

    { type: "h2", text: "How to bring it up without a fight" },
    {
      type: "p",
      text: "Pick a quiet moment, not the holiday dinner table. Lead with one specific thing you noticed and how you feel: “I saw the mail piling up and I got worried.” Ask what would make things easier for them, and let them choose.",
    },
    {
      type: "p",
      text: "Avoid “you can't” and “you have to.” Our list of [8 things not to say to your aging parents](/blogs/guides/things-not-to-say-to-aging-parents) has better words for this talk. Expect more than one conversation. When they're ready to talk, our list of [questions to ask your aging parents](/blogs/guides/questions-to-ask-aging-parents) helps you cover one area at a time.",
    },

    { type: "h2", text: "When it can't wait" },
    { type: "p", text: "Call their doctor the same day, or 911 in an emergency, if you see:" },
    {
      type: "ul",
      items: [
        "sudden confusion or a sudden change in behavior",
        "a fall with a head injury, or a fall they can't get up from",
        "not eating or drinking for more than a day or two",
        "wandering or getting lost",
        "signs of abuse or someone taking their money",
      ],
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "How do I know when my elderly parent can no longer live alone?",
          a: "When safety risks happen most days: falls, missed medications, leaving the stove on, wandering, or not eating. One sign alone is usually a reason for more help, not a move.",
        },
        {
          q: "What if my parent refuses help?",
          a: "Start with the smallest change they'll accept, like a cleaner or grocery delivery, and build from there. Involve their doctor, whose advice they may take more easily than yours. See our full guide: [when an elderly parent refuses help](/blogs/guides/elderly-parent-refuses-help).",
        },
        {
          q: "What should I do first?",
          a: "Write down what you saw, talk with your siblings, and book a doctor visit. Then get their medical and legal papers in one place.",
        },
      ],
    },

    {
      type: "cta",
      title: "Start with one organized place",
      text: [
        "You don't need to fix everything this holiday. Start by getting the facts in one place. Download our [free caregiver checklists](/pages/caregiver-checklists) to use on your visit, and use the Parentkeeping Medical Binder to keep medications, doctors and documents together as your parent's needs change.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not medical, legal or financial advice. If you're worried about your parent's health or safety, talk to their doctor.",
    },
  ],
};
