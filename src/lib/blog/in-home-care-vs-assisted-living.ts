import type { Post } from "./types";

// Break-even at CareScout 2025 medians: $6,200 a month ÷ ($35 × 52 ÷ 12) ≈ 41 hours a week.
// Recheck every December with the new survey (next: December 2027), chart included.
export const inHomeVsAssistedLiving: Post = {
  slug: "in-home-care-vs-assisted-living",
  title: "In-Home Care vs Assisted Living: Costs, Pros and Cons, and How to Choose",
  seo: {
    title: "In-Home Care vs Assisted Living: Which Costs Less?",
    description:
      "In-home care costs less until your parent needs about 41 hours of help a week. Compare 2025 costs, care, safety and who pays, then use our checklist to choose.",
  },
  category: "Care options",
  tags: ["Assisted living", "In-home care", "Care options"],
  publishedAt: "2026-12-12",
  cover: {
    file: "in-home-care-vs-assisted-living.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter and her elderly mother comparing in-home care and assisted living brochures at the kitchen table",
    title: "In-home care vs assisted living",
  },
  sources: [
    "CareScout Releases 2025 Cost of Care Survey Results, Genworth / CareScout, 2 March 2026",
    "Long-term care coverage, Medicare.gov",
  ],
  body: [
    {
      type: "p",
      text: "Dad wants to stay in his house. You're worried about him alone at night. Your sister thinks assisted living is the only safe answer. Most families end up at this exact crossroads.",
    },
    {
      type: "p",
      text: "There is no single right answer. The best choice depends on how much help your parent needs, what they want, what you can afford, and how much the family can do. This guide compares in-home care and assisted living side by side, shows where the costs cross over, and gives you a checklist to decide. It's part of our [complete guide to caring for elderly parents at home](/blogs/guides/caring-for-elderly-parents-at-home).",
    },

    { type: "h2", text: "The short answer" },
    {
      type: "ul",
      items: [
        "**In-home care** usually fits a parent who needs help with some daily tasks, is safe alone for parts of the day, and strongly wants to stay home.",
        "**Assisted living** usually fits a parent who needs help across the whole day, is unsafe or isolated alone, or whose care has become more than the family can cover.",
        "**On cost,** at 2025 national medians, home care is cheaper until about 41 hours of help a week. Past that, assisted living usually costs less.",
      ],
    },

    { type: "h2", text: "What's the difference?" },
    {
      type: "p",
      text: "**In-home care** means a caregiver comes to your parent's home. A non-medical aide helps with bathing, dressing, meals, errands and company. You choose the hours, from a few a week up to round-the-clock. Skilled “home health” care from nurses or therapists is a separate, medical service.",
    },
    {
      type: "p",
      text: "**Assisted living** is a residential community. Your parent has their own apartment or room, with meals, housekeeping, activities and staff on site around the clock to help with daily tasks. It is not a nursing home: residents are fairly independent, and most don't need constant medical care.",
    },
    {
      type: "table",
      head: ["", "In-home care", "Assisted living"],
      rows: [
        ["Where", "Your parent's own home", "A residential community"],
        ["Help available", "Only during scheduled hours", "Staff on site 24/7"],
        ["Housing and meals", "Still paid separately", "Included in the monthly fee"],
        ["Social life", "Depends on visitors and outings", "Built in: meals, activities, neighbors"],
        ["Independence and routine", "Highest: nothing changes", "Some change: new home, set meal times"],
        ["Home safety work", "Family must adapt the house", "Built for older adults"],
        ["Best for", "Part-time needs, strong wish to stay home", "All-day needs, isolation, safety worries"],
      ],
    },

    { type: "h2", text: "Cost: where in-home care and assisted living cross over" },
    {
      type: "p",
      text: "According to the [CareScout 2025 Cost of Care Survey](https://investor.genworth.com/news-events/press-releases/detail/1054/carescout-releases-2025-cost-of-care-survey-results), the national median for a non-medical in-home caregiver is $35 an hour, and assisted living is $6,200 a month.",
    },
    { type: "p", text: "That means the cost depends on hours:" },
    {
      type: "ul",
      items: [
        "**20 hours a week** of home care: about $3,033 a month",
        "**About 41 hours a week:** about the same as assisted living",
        "**60 hours a week:** about $9,100 a month",
        "**Round-the-clock hourly care (168 hours):** about $25,480 a month",
      ],
    },
    {
      type: "image",
      file: "in-home-care-vs-assisted-living-cost-chart.webp",
      width: 1344,
      height: 668,
      alt: "Line chart of monthly in-home care cost by hours per week at $35 an hour, crossing the $6,200 assisted living line at about 41 hours a week",
      caption: "CareScout 2025 Cost of Care Survey national medians: $35/hour non-medical caregiver, $6,200/month assisted living. Monthly = hours × rate × 52 ÷ 12. Care costs only; at home, housing, food and utilities come on top.",
    },
    { type: "p", text: "Two things the headline numbers hide:" },
    {
      type: "ol",
      items: [
        "**At home, your parent still pays the house.** Mortgage or rent, utilities, food, repairs and insurance come on top of care. Assisted living's monthly fee covers housing and meals.",
        "**Assisted living fees rise with care needs.** Many communities charge a base rate plus extra for higher levels of care or medication help. Ask for the full price at your parent's level of need, not the starting rate.",
      ],
    },
    {
      type: "p",
      text: "Prices also vary a lot by state. Ask two local agencies and two communities for real quotes, and see our full guide to the [cost of in-home care](/blogs/guides/cost-of-in-home-care) and our guide to [24-hour care at home](/blogs/guides/24-hour-care-at-home) if your parent needs care around the clock.",
    },

    { type: "h2", text: "Who pays?" },
    {
      type: "p",
      text: "**Medicare doesn't pay for long-term custodial care,** the everyday help with bathing, dressing and meals. [Medicare.gov is clear](https://www.medicare.gov/coverage/long-term-care): you pay all costs for non-covered services, including most long-term care, whether it happens at home, in assisted living or in a nursing home. Medicare can cover short-term [skilled home health care](/blogs/guides/does-medicare-cover-home-health-care) after an illness or injury, which is a different service.",
    },
    {
      type: "p",
      text: "**Medicaid rules vary by state.** Many states help pay for in-home care, and some help pay for care services in assisted living, through home and community-based services waivers. Medicaid generally doesn't pay assisted living rent or meals. Some programs can also [pay a family member to provide care](/blogs/guides/get-paid-caring-for-parent).",
    },
    {
      type: "p",
      text: "**Long-term care insurance** often covers both options. Read the policy's benefits section or call the insurer before you decide.",
    },
    {
      type: "p",
      text: "**Veterans benefits** may help with either option if your parent served. Ask the VA about home care and benefits that help with long-term care costs.",
    },
    { type: "p", text: "For every option in detail, see [how to pay for assisted living](/blogs/guides/how-to-pay-for-assisted-living)." },

    { type: "h2", text: "Pros and cons" },
    { type: "h3", text: "In-home care" },
    { type: "p", text: "**Pros**" },
    {
      type: "ul",
      items: [
        "Your parent stays in a familiar home, neighborhood and routine",
        "One-on-one attention during care hours",
        "You can start small and add hours as needs grow",
        "Usually cheapest when needs are part-time",
      ],
    },
    { type: "p", text: "**Cons**" },
    {
      type: "ul",
      items: [
        "No help outside scheduled hours, including nights",
        "Costs climb fast as hours grow",
        "The family often fills the gaps, which can lead to [caregiver burnout](/blogs/guides/caregiver-burnout)",
        "Isolation can get worse if your parent rarely leaves the house",
        "The home may need safety changes such as grab bars, ramps or a first-floor bedroom",
      ],
    },
    { type: "h3", text: "Assisted living" },
    { type: "p", text: "**Pros**" },
    {
      type: "ul",
      items: [
        "Help available day and night",
        "Meals, housekeeping and transportation included",
        "Built-in social life and activities",
        "One predictable monthly bill for housing and care",
      ],
    },
    { type: "p", text: "**Cons**" },
    {
      type: "ul",
      items: [
        "A big move, which can be hard emotionally",
        "Less one-on-one attention than a private aide",
        "Fees rise as care needs grow",
        "Not built for heavy medical needs. A parent who needs constant skilled nursing may need a nursing home instead",
      ],
    },

    { type: "h2", text: "How to choose: a 6-question checklist" },
    {
      type: "p",
      text: "Work through these with your parent and siblings. Mostly “home” answers point to in-home care, mostly “community” answers to assisted living.",
    },
    {
      type: "ol",
      items: [
        "**How many hours of help does your parent need each week?** Under about 40 points to home. Help across most of the day points to a community.",
        "**Is your parent safe alone at night?** Wandering, falls or confusion at night point to a community or overnight care.",
        "**Is your parent lonely?** Real isolation is a health risk, and assisted living's social life is one of its biggest strengths.",
        "**What does your parent want?** A strong wish to stay home matters. People who choose their own care usually do better in it.",
        "**Can the house work?** Stairs, a bathroom upstairs and a long drive to the doctor can make home care harder and more expensive. Our [home safety checklist](/blogs/guides/home-safety-checklist-for-seniors) shows what to fix.",
        "**How much can the family realistically do?** Count real hours, not good intentions. Plan regular breaks with [respite care](/blogs/guides/respite-care) either way.",
      ],
    },
    {
      type: "p",
      text: "Not sure how much help your parent needs yet? Start with our [10 signs your elderly parent needs help](/blogs/guides/signs-elderly-parent-needs-help).",
    },

    { type: "h2", text: "Talking to your parent about it" },
    {
      type: "p",
      text: "Offer choices, not a verdict. Visit a community together for lunch, or try a few weeks of home care before anyone decides anything. Our list of [8 things not to say to aging parents](/blogs/guides/things-not-to-say-to-aging-parents) helps keep the talk calm, and our guide covers what to do [if your parent refuses to move](/blogs/guides/elderly-parent-refuses-help#when-they-refuse-to-move-to-assisted-living).",
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "Is in-home care cheaper than assisted living?",
          a: "For part-time care, yes. At 2025 national medians, home care costs less until about 41 hours a week. For full-time or round-the-clock care, assisted living usually costs less.",
        },
        {
          q: "Does Medicare pay for in-home care or assisted living?",
          a: "Not for long-term help with daily tasks. Medicare can pay for short-term skilled home health care after an illness or injury.",
        },
        {
          q: "Can my parent move from home care to assisted living later?",
          a: "Yes. Many families start with a few hours of home care and move to assisted living as needs grow. Plan for the switch early so it isn't made in a crisis.",
        },
        {
          q: "What's the difference between assisted living and a nursing home?",
          a: "Assisted living helps with daily tasks in a home-like setting. Nursing homes provide 24-hour skilled nursing for people with serious medical needs. See [does Medicare pay for nursing home care](/blogs/guides/how-to-pay-for-nursing-home-care#does-medicare-pay-for-nursing-home-care).",
        },
      ],
    },

    {
      type: "cta",
      title: "Get organized before you decide",
      text: [
        "Whichever you choose, new people will need your parent's medications, doctors, allergies and routines on day one. A home care agency will ask for them. So will an assisted living intake nurse. Keep everything in one place with the Parentkeeping Medical Binder. If a family member will be paid to provide care at home, put it in writing with our [Caregiver Agreement Template](/products/caregiver-agreement-template).",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not medical, legal or financial advice. Costs and program rules vary by state and change over time, so get local quotes and check with the programs involved in your parent's care.",
    },
  ],
};
