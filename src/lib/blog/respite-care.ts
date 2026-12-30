import type { Post } from "./types";

// Seasonal: searches peak in December and January.
// Quotes CareScout 2025 medians, Medicare's hospice respite rules, the GUIDE dementia model and the VA's 30 days.
// Recheck every December (next: December 2027).
export const respiteCare: Post = {
  slug: "respite-care",
  title: "Respite Care for Family Caregivers: What It Is, Costs and Who Pays",
  seo: {
    title: "What Is Respite Care? Costs, Medicare and How to Get It",
    description:
      "Respite care gives family caregivers a break, from a few hours to a few weeks. See the types, 2025 costs, what Medicare, Medicaid and the VA cover, and how to find it.",
  },
  category: "Care options",
  tags: ["Respite care", "Medicare", "Care options"],
  publishedAt: "2026-12-11",
  cover: {
    file: "respite-care-for-family-caregivers.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter taking a quiet break with tea by the window while a respite caregiver sits with her elderly mother, respite care for family caregivers",
    title: "Respite care for family caregivers",
  },
  sources: [
    "CareScout Releases 2025 Cost of Care Survey Results, Genworth / CareScout, 2 March 2026",
    "Hospice care and respite care, Medicare.gov",
    "GUIDE Model, CMS",
    "Hospice, CMS",
    "Respite Care, US Department of Veterans Affairs",
    "VA Caregiver Support Program benefits, US Department of Veterans Affairs",
    "Caregiving Resources for Older Women, Administration for Community Living",
  ],
  body: [
    {
      type: "p",
      text: "You love your mom. You also haven't had a full night's sleep, a dinner out or a weekend away in months. That isn't a character flaw. It's what happens when one person carries care alone, and it's exactly what respite care is for.",
    },
    {
      type: "p",
      text: "Respite care is short-term care for your parent so that you, the family caregiver, can take a break. It can last a few hours, a full day or a few weeks. It's one piece of [caring for an elderly parent at home](/blogs/guides/caring-for-elderly-parents-at-home), and one of the most useful.",
    },
    { type: "p", text: "This guide covers what respite care is, the types, what it costs, who pays for it, and how to set it up." },

    { type: "h2", text: "What is respite care?" },
    {
      type: "p",
      text: "Respite care means someone else safely takes over your parent's care for a set time while you rest, work, run errands, travel or see a doctor yourself. Your parent keeps getting the care they need. You get time back.",
    },
    {
      type: "p",
      text: "It isn't a move. Your parent stays in their routine at home, or goes somewhere for a short, planned stay, then the regular routine picks up again.",
    },
    {
      type: "p",
      text: "Regular breaks are one of the best defenses against [caregiver burnout](/blogs/guides/caregiver-burnout). Many caregivers wait until they are exhausted. Respite works best when it's planned before that point.",
    },

    { type: "h2", text: "Types of respite care" },
    {
      type: "p",
      text: "**In-home respite.** An aide from a home care agency, a trained volunteer, or a trusted friend or relative comes to your parent's home. This is the easiest change for most parents, and it works for a few hours a week or a regular day off.",
    },
    {
      type: "p",
      text: "**Adult day programs.** Your parent spends the day at a center with meals, activities and supervision, then comes home in the evening. Good for parents who are lonely or need watching during your workday.",
    },
    {
      type: "p",
      text: "**Short-term stays.** Your parent stays a few days or weeks in an assisted living community or nursing home that offers respite stays. For longer stays, see [nursing home costs](/blogs/guides/how-to-pay-for-nursing-home-care#how-much-does-a-nursing-home-cost). This is how caregivers manage a vacation, a surgery or a family emergency. A short stay is also a low-pressure way to try assisted living. See [in-home care vs assisted living](/blogs/guides/in-home-care-vs-assisted-living).",
    },
    {
      type: "p",
      text: "**Hospice respite.** If your parent is in hospice, the hospice team can arrange a short inpatient stay so you can rest. Medicare covers it ([see below](#who-pays-for-respite-care)). If your parent has advanced dementia, see [hospice for dementia](/blogs/guides/end-stage-dementia-hospice).",
    },

    { type: "h2", text: "How much does respite care cost?" },
    {
      type: "p",
      text: "Costs depend on the type and where you live. These are the 2025 US national medians from the [CareScout Cost of Care Survey](https://investor.genworth.com/news-events/press-releases/detail/1054/carescout-releases-2025-cost-of-care-survey-results):",
    },
    {
      type: "table",
      head: ["Type of respite", "2025 national median", "Example"],
      rows: [
        ["In-home aide (non-medical)", "$35 an hour", "A 4-hour break: about $140"],
        ["Adult day health care", "$95 a day", "One day a week: about $380 a month"],
        ["Nursing home stay (semi-private room)", "$315 a day", "A 5-night stay: about $1,575"],
        ["Volunteer, friend or family", "Free", "Trade time with a sibling or neighbor"],
      ],
    },
    { type: "p", text: "For a fuller picture of home care pricing, see our guide to the [cost of in-home care](/blogs/guides/cost-of-in-home-care)." },

    { type: "h2", text: "Who pays for respite care?" },
    { type: "p", text: "Most families pay out of pocket, but several programs can help. Check each one." },
    { type: "h3", text: "Does Medicare pay for respite care?" },
    {
      type: "p",
      text: "**In hospice.** Medicare covers short inpatient respite stays for people in hospice when the hospice team arranges it. A stay can last up to 5 consecutive days ([CMS](https://www.cms.gov/medicare/payment/fee-for-service-providers/hospice)). Your parent may pay 5% of the Medicare-approved amount, and that copay can't exceed the inpatient deductible ([Medicare.gov](https://www.medicare.gov/coverage/hospice-care)).",
    },
    {
      type: "p",
      text: "**For dementia, through GUIDE.** If your parent has dementia and Original Medicare, and doesn't live in a nursing home, ask their doctor about Medicare's GUIDE program. Through a participating GUIDE provider, it can cover up to $2,500 a year of respite care ([CMS](https://www.cms.gov/priorities/innovation/innovation-models/guide)).",
    },
    {
      type: "p",
      text: "Outside hospice and GUIDE, Original Medicare doesn't pay for respite care. If your parent has a Medicare Advantage plan, call the plan and ask whether it includes any in-home support or adult day benefits.",
    },
    { type: "h3", text: "Medicaid" },
    {
      type: "p",
      text: "Medicaid rules vary by state. Many states pay for respite care through Medicaid home and community-based services (HCBS) waivers, often for people who would otherwise need nursing home care. Waivers can have waiting lists, so apply early. Some of the same programs can also [pay a family member for care](/blogs/guides/get-paid-caring-for-parent).",
    },
    { type: "h3", text: "Veterans benefits" },
    {
      type: "p",
      text: "If your parent is a veteran, the [VA offers two kinds of respite](https://www.va.gov/geriatrics/pages/Respite_Care.asp): home respite and nursing home respite. Enrolled veterans can get it if they meet the clinical need and it's available locally, and a copay may apply. Primary family caregivers in the VA's comprehensive family caregiver program get at least 30 days of respite a year ([VA Caregiver Support](https://www.caregiver.va.gov/support/support_benefits.asp)).",
    },
    { type: "h3", text: "Local programs" },
    {
      type: "p",
      text: "The National Family Caregiver Support Program gives every state funding for respite care, training and support groups, run through your local Area Agency on Aging. Find yours through the [Eldercare Locator](https://eldercare.acl.gov/home): call or text 800-677-1116 (Monday to Friday, 8 a.m. to 9 p.m. ET).",
    },
    { type: "h3", text: "Long-term care insurance" },
    {
      type: "p",
      text: "If your parent has a long-term care policy, read the benefits section or call the insurer. Many policies include respite or adult day benefits.",
    },

    { type: "h2", text: "How to find respite care" },
    {
      type: "ol",
      items: [
        "**Call your Area Agency on Aging.** Use the Eldercare Locator (800-677-1116). They know local respite programs, adult day centers and funding.",
        "**Search the [ARCH National Respite Locator](https://archrespite.org/caregiver-resources/respitelocator/).** ARCH is a national respite network funded by the federal Administration for Community Living.",
        "**Ask your parent's doctor or hospital social worker.** They often know which agencies are reliable.",
        "**Check condition-specific groups.** If your parent has dementia, local Alzheimer's organizations often run respite programs and [dementia caregiver support](/blogs/guides/dementia-caregiver-tips).",
        "**Ask your own circle.** A sibling taking one Saturday a month is respite too. Put it on the calendar.",
      ],
    },

    { type: "h2", text: "How to plan respite so it actually works" },
    {
      type: "p",
      text: "**Decide what kind of break you need.** A few hours a week for yourself is different from a week away. Write down how often and how long.",
    },
    {
      type: "p",
      text: "**Vet the provider.** Ask if the agency is licensed, how it screens and trains staff, and who to call if the aide doesn't show up. For a short stay, tour the place first.",
    },
    {
      type: "p",
      text: "**Start small.** Try a two-hour visit while you're still home, or a half day at the adult day center. Your parent adjusts to a new face, and you see how it goes.",
    },
    {
      type: "p",
      text: "**Hand over clear instructions.** The person covering for you needs the medication list, doctors' numbers, allergies, daily routine and emergency contacts. Keep these in one place, like our [Medical Binder](/products/medical-binder), so any helper can step in without a 30-minute briefing. If you manage several prescriptions, our guide on [managing multiple medications](/blogs/guides/manage-multiple-medications) helps you build the list.",
    },
    {
      type: "p",
      text: "**Talk to your parent about it.** Frame it as a benefit to them: someone new to talk to, an outing, a change of scene. Avoid making them feel like a burden. Our list of [things not to say to aging parents](/blogs/guides/things-not-to-say-to-aging-parents) helps with the wording.",
    },
    {
      type: "p",
      text: "**Use the time for you.** Sleep, see a friend, go to your own doctor. Spending it all on errands is the most common way respite fails to help.",
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "How long can respite care last?",
          a: "Anywhere from a few hours to several weeks. In-home respite is usually by the hour, adult day by the day, and short-term stays by the night.",
        },
        {
          q: "Can a family member be paid to provide respite?",
          a: "Sometimes. Some Medicaid waiver and state programs let you choose a relative as the paid helper. If a family member is paid, put it in writing with a [caregiver agreement](/products/caregiver-agreement-template).",
        },
        {
          q: "Is respite care the same as 24-hour care?",
          a: "No. Respite is short-term and gives the regular caregiver a break. [24-hour care at home](/blogs/guides/24-hour-care-at-home) is ongoing, around-the-clock care.",
        },
        {
          q: "What if my parent refuses?",
          a: "Start with something small and familiar, like a friend's visit or a half day at a center, and build up. Their doctor recommending it often helps.",
        },
      ],
    },

    {
      type: "cta",
      title: "Take the first break this month",
      text: [
        "You don't need a perfect plan. Pick one block of time this month, line up one helper, and leave clear instructions. Get your parent's medications, doctors and routines in one place with the Parentkeeping Medical Binder, so whoever steps in can care for them the way you do.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not medical, legal or financial advice. Costs and program rules vary by state and change over time, so check with the programs and professionals involved in your parent's care.",
    },
  ],
};
