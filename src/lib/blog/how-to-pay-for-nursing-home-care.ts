import type { Post } from "./types";

// Paying-for-care cluster, post 3 (completes it with assisted living and Medicaid spend down).
// Medicare SNF figures are for 2027 ($1,776 deductible, $222 a day), read on Medicare.gov
// on Dec 30, 2026. Update every January.
export const payForNursingHome: Post = {
  slug: "how-to-pay-for-nursing-home-care",
  title: "How to Pay for Nursing Home Care: Costs, Medicare, Medicaid and Other Options",
  seo: {
    title: "How to Pay for a Nursing Home (Does Medicare Pay? 2027 Costs)",
    description:
      "A nursing home costs about $9,600 a month. Here's exactly what Medicare pays (and when it stops), how Medicaid works, and every other way families cover the bill.",
  },
  category: "Costs",
  tags: ["Nursing home", "Medicare", "Paying for care"],
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-30",
  cover: {
    file: "how-to-pay-for-nursing-home-care.webp",
    width: 2000,
    height: 1125,
    alt: "Adult son talking with a nurse at the front desk of a nursing home while his elderly father waits in a wheelchair, planning how to pay for nursing home care",
    title: "How to pay for nursing home care",
  },
  sources: [
    "CareScout Releases 2025 Cost of Care Survey Results, Genworth / CareScout, 2 March 2026",
    "CareScout Cost of Care Survey 2025, median cost data tables (PDF)",
    "Skilled nursing facility care, Medicare.gov",
    "Long-term care coverage, Medicare.gov",
    "VA Aid and Attendance benefits and Housebound allowance, US Department of Veterans Affairs",
  ],
  body: [
    { type: "p", text: "Mom had a fall, three days in the hospital, and now the discharge planner says she needs a nursing home. Someone tells you “Medicare covers it.” Someone else says “only for a while.” Both are partly right, and the difference can cost tens of thousands of dollars." },
    { type: "p", text: "This guide explains what a nursing home costs, exactly what Medicare pays and when it stops, how Medicaid works, and the other ways families cover the bill. It's part of our [complete guide to caring for elderly parents at home](/blogs/guides/caring-for-elderly-parents-at-home) and our series on paying for care, with [how to pay for assisted living](/blogs/guides/how-to-pay-for-assisted-living). If your parent has [late-stage dementia](/blogs/guides/stages-of-dementia#stage-7-severe-dementia-late-stage), long-term nursing home care is often part of the plan." },
    { type: "h2", text: "How much does a nursing home cost?" },
    { type: "p", text: "According to the [CareScout 2025 Cost of Care Survey](https://a-us.storyblok.com/f/1018823/x/053cbd4fea/282102.pdf), the national median for a semi-private room was $315 a day, or $114,975 a year. That's about $9,580 a month. A private room costs more. Prices vary widely by state." },
    { type: "h2", text: "Does Medicare pay for nursing home care?" },
    { type: "p", text: "**Only for short-term skilled care, and only after a hospital stay.** Medicare Part A covers care in a skilled nursing facility (SNF) when all of these are true:" },
    {
      type: "ul",
      items: [
        "Your parent had a qualifying **inpatient** hospital stay of at least 3 days in a row. Time under “observation” or in the emergency room doesn't count.",
        "They enter the SNF generally within 30 days of leaving the hospital.",
        "Their doctor says they need daily skilled nursing or therapy, such as rehab after a hip fracture or stroke.",
      ],
    },
    { type: "p", text: "For each benefit period in 2027, your parent pays ([Medicare.gov](https://www.medicare.gov/coverage/skilled-nursing-facility-care)):" },
    {
      type: "table",
      head: ["Days in a skilled nursing facility", "What your parent pays (2027)"],
      rows: [
        ["Days 1 to 20", "$0 a day, after the $1,776 Part A deductible"],
        ["Days 21 to 100", "$222 a day"],
        ["Day 101 and after", "All costs"],
      ],
      note: "In 2026, the deductible was $1,736 and days 21 to 100 cost $217 a day.",
    },
    { type: "p", text: "Two things catch families off guard:" },
    {
      type: "ul",
      items: [
        "**“Up to 100 days” isn't guaranteed.** Coverage stops as soon as your parent no longer needs daily skilled care, which is often well before day 100.",
        "**Medicare never pays for long-term custodial care,** the everyday help with bathing, dressing and eating that most long-term residents need. [Medicare.gov is clear](https://www.medicare.gov/coverage/long-term-care) that you pay all costs for most long-term care.",
      ],
    },
    { type: "p", text: "**Tip:** Ask at the hospital whether your parent is admitted as an inpatient or kept “under observation.” Observation days don't count toward the 3-day stay." },
    { type: "p", text: "Some Medigap supplement plans cover the $222 daily coinsurance for days 21 to 100. Check your parent's plan." },
    { type: "p", text: "If your parent can go home instead, Medicare may pay for nursing and therapy there. See [does Medicare cover home health care](/blogs/guides/does-medicare-cover-home-health-care)." },
    { type: "p", text: "For end-of-life care, see what [Medicare's hospice benefit covers](/blogs/guides/end-stage-dementia-hospice#what-medicare-covers-for-hospice)." },
    { type: "h2", text: "Does Medicaid pay for nursing home care?" },
    { type: "p", text: "**Yes.** For long-term nursing home stays, Medicaid is where most families end up. Unlike assisted living, Medicaid covers the full nursing home bill, including room and board, for people who qualify." },
    { type: "p", text: "The catch is qualifying:" },
    {
      type: "ul",
      items: [
        "**Strict asset limits.** In many states, a single person can keep only around $2,000 in countable assets, plus exempt items like a home (in some cases), one car and a prepaid funeral.",
        "**Most income goes to the nursing home.** Your parent keeps a small monthly personal allowance, and Medicaid pays the rest.",
        "**The 5-year look-back.** Gifts and transfers made in the five years before applying can delay coverage.",
        "**Spouses are protected.** A husband or wife at home can keep a set share of savings and income.",
      ],
    },
    { type: "p", text: "Our guide to [Medicaid spend down and the 5-year look-back](/blogs/guides/medicaid-spend-down-look-back) explains each of these step by step. Also check that the nursing home accepts Medicaid, and ask what happens if your parent starts as private-pay and switches later." },
    { type: "h2", text: "Other ways to pay" },
    { type: "h3", text: "Your parent's savings and income" },
    { type: "p", text: "Most long-term residents start by paying privately from savings, pensions and Social Security, then move to Medicaid once savings run low. Planning this path from day one avoids costly mistakes. If you help pay, [you may be able to claim your parent and deduct medical costs](/blogs/guides/claim-parent-as-dependent)." },
    { type: "h3", text: "Long-term care insurance" },
    { type: "p", text: "If your parent has a policy, it may pay a daily amount toward nursing home care. Call the insurer early, check the waiting period, and ask how long benefits last." },
    { type: "h3", text: "Veterans benefits" },
    { type: "p", text: "Veterans may qualify for care in VA nursing homes (called Community Living Centers) or in community nursing homes the VA contracts with. Wartime veterans and surviving spouses on a VA pension may also qualify for [Aid and Attendance](https://www.va.gov/pension/aid-attendance-housebound/), an extra monthly payment." },
    { type: "h3", text: "The home" },
    { type: "p", text: "Selling or renting the house can fund care. Before selling, ask an elder law attorney how it affects Medicaid. In many states the home is protected while a spouse lives there." },
    { type: "h3", text: "Life insurance" },
    { type: "p", text: "Some policies allow early access to the death benefit for a chronic illness, a loan against cash value, or a sale of the policy. Compare the trade-offs with an adviser." },
    { type: "h3", text: "Family help" },
    { type: "p", text: "If siblings share the cost, put each person's share in writing." },
    { type: "h2", text: "A step-by-step plan" },
    {
      type: "ol",
      items: [
        "**Find out what Medicare will cover first.** Ask the hospital about inpatient status and the expected length of skilled care.",
        "**Ask for the full private-pay rate** and what's included, and confirm whether the home accepts Medicaid.",
        "**Work out how long savings will last** at that rate.",
        "**Get a [power of attorney](/blogs/guides/power-of-attorney-for-elderly-parent) in place** so you can manage money and sign applications.",
        "**Talk to an elder law attorney** before moving or gifting any assets.",
        "**Apply for Medicaid as soon as your parent qualifies,** so you don't pay privately longer than you must.",
      ],
    },
    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "Does Medicare pay for nursing home care?",
          a: "Only short-term skilled care after a qualifying 3-day hospital stay, for up to 100 days per benefit period, with a daily coinsurance from day 21. It never pays for long-term custodial care.",
        },
        {
          q: "How much does a nursing home cost per month?",
          a: "About $9,580 a month for a semi-private room at the 2025 national median. A private room costs more.",
        },
        {
          q: "What happens when Medicare stops paying?",
          a: "Your parent pays privately, uses long-term care insurance, or applies for Medicaid if they qualify.",
        },
        {
          q: "Can a nursing home take my parent's house?",
          a: "The nursing home can't, but after death some states try to recover Medicaid costs from the estate. Ask an elder law attorney about your state.",
        },
        {
          q: "Is a nursing home or assisted living cheaper?",
          a: "Assisted living is usually cheaper, but it isn't built for heavy medical needs, and Medicaid pays less of it. See our guide to [in-home care vs assisted living](/blogs/guides/in-home-care-vs-assisted-living).",
        },
      ],
    },

    {
      type: "cta",
      title: "Have the paperwork ready on admission day",
      text: [
        "A nursing home admission, and later a Medicaid application, will ask for medication lists, doctors, insurance cards, financial statements and legal documents, often within days. Keep them together in the Parentkeeping Medical Binder so you're never hunting for a document while your parent waits.",
        "For the hospital trip that often comes first, the [Emergency Binder](/products/emergency-binder) keeps a one-page summary ready to hand to paramedics.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not legal or financial advice. Medicare amounts change every January, and Medicaid rules vary by state, so check Medicare.gov, your state Medicaid office or an elder law attorney before making decisions.",
    },
  ],
};
