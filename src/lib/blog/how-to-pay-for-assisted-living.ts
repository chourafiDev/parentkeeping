import type { Post } from "./types";

// Opens the paying-for-care cluster (pillar's money and legal group).
// Next in this cluster: Medicaid spend down and look-back, how to pay for nursing home care.
// Recheck CareScout medians each spring and KFF's Medicaid assisted living survey when it updates.
export const payForAssistedLiving: Post = {
  slug: "how-to-pay-for-assisted-living",
  title: "How to Pay for Assisted Living: Medicare, Medicaid and 8 Other Options",
  seo: {
    title: "How to Pay for Assisted Living (Does Medicare or Medicaid Pay?)",
    description:
      "Medicare doesn't pay for assisted living, and Medicaid only covers the care, not rent. Here's what each program pays, plus VA benefits, insurance, home equity and a step-by-step plan.",
  },
  category: "Costs",
  tags: ["Assisted living", "Medicaid", "Paying for care"],
  publishedAt: "2026-12-15",
  cover: {
    file: "how-to-pay-for-assisted-living.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter and her elderly father reviewing bills and benefit papers at the dining table, planning how to pay for assisted living",
    title: "How to pay for assisted living",
  },
  sources: [
    "CareScout Releases 2025 Cost of Care Survey Results, Genworth / CareScout, 2 March 2026",
    "Long-term care coverage, Medicare.gov",
    "What Services Does Medicaid Cover in Assisted Living Facilities?, KFF, March 2025 (updated August 2025)",
    "VA Aid and Attendance benefits and Housebound allowance, US Department of Veterans Affairs",
  ],
  body: [
    { type: "p", text: "You've toured the community, Mom liked the garden, and then you saw the monthly price. For most families, that's the moment the real question starts: how do we actually pay for this?" },
    { type: "p", text: "The short answer: most families combine several sources. This guide explains what Medicare and Medicaid really cover, the other options families use, and a step-by-step plan to make the numbers work. It's part of our [complete guide to caring for elderly parents at home](/blogs/guides/caring-for-elderly-parents-at-home), and a companion to our comparison of [in-home care vs assisted living](/blogs/guides/in-home-care-vs-assisted-living). If your parent needs more medical care, see [how to pay for nursing home care](/blogs/guides/how-to-pay-for-nursing-home-care)." },
    { type: "h2", text: "How much does assisted living cost?" },
    { type: "p", text: "The national median for assisted living was $6,200 a month in 2025, according to the [CareScout Cost of Care Survey](https://investor.genworth.com/news-events/press-releases/detail/1054/carescout-releases-2025-cost-of-care-survey-results). That's about $74,400 a year. Prices vary a lot by state and by how much care your parent needs, and many communities charge more as care needs rise." },
    { type: "h2", text: "Does Medicare pay for assisted living?" },
    { type: "p", text: "**No.** Medicare doesn't pay for assisted living rent, meals or everyday help with bathing and dressing. [Medicare.gov is clear](https://www.medicare.gov/coverage/long-term-care) that you pay all costs for most long-term care, whether it happens at home, in assisted living or in a nursing home." },
    { type: "p", text: "Medicare still covers your parent's medical care while they live in assisted living: doctor visits, hospital stays, prescriptions through Part D, and short-term skilled care after an illness or injury." },
    { type: "h2", text: "Does Medicaid pay for assisted living?" },
    { type: "p", text: "**Partly.** Medicaid can pay for the care, but not the rent." },
    {
      type: "ul",
      items: [
        "**Room and board are not covered.** [KFF explains](https://www.kff.org/medicaid/what-services-does-medicaid-cover-in-assisted-living-facilities/) that federal law bars states from using Medicaid funds for assisted living room and board.",
        "**Care services often are.** In KFF's 2024 survey, 41 of 47 responding states covered some services for assisted living residents, most often personal care such as help with bathing, dressing and medications. Most states do this through home and community-based services waivers.",
        "**Some states help with rent too.** Many states add a supplement to Supplemental Security Income (SSI) for assisted living residents, or cap what communities can charge Medicaid residents.",
        "**Not every community accepts Medicaid.** Only a handful of states require it. Ask each community directly, and ask what happens if your parent runs out of money and switches to Medicaid later.",
      ],
    },
    { type: "p", text: "Medicaid has strict income and asset limits, and waiver programs can have waiting lists. Most states also look back at gifts and asset transfers made in the years before applying, so talk to your state Medicaid office or an elder law attorney before moving money. See [Medicaid spend down and the 5-year look-back](/blogs/guides/medicaid-spend-down-look-back) for how it works." },
    { type: "h2", text: "8 other ways families pay for assisted living" },
    { type: "h3", text: "1. Your parent's income and savings" },
    { type: "p", text: "Social Security, pensions, retirement accounts and savings are where most families start. Add up monthly income first: it often covers more of the bill than people expect." },
    { type: "h3", text: "2. Selling or renting the house" },
    { type: "p", text: "For many parents, the home is their biggest asset. Selling it can fund several years of care. Renting it out can cover part of the monthly fee while keeping the house in the family. A reverse mortgage is usually not a good fit, because it typically comes due once the owner has lived away from the home for a year." },
    { type: "h3", text: "3. Long-term care insurance" },
    { type: "p", text: "If your parent has a long-term care policy, it may pay a daily or monthly amount toward assisted living. Read the benefits section, check the waiting period, and call the insurer early. Claims take time." },
    { type: "h3", text: "4. Life insurance" },
    { type: "p", text: "Some life insurance policies let your parent use part of the death benefit early if they have a chronic illness, borrow against cash value, or sell the policy. Each option has trade-offs, so compare them with a financial adviser." },
    { type: "h3", text: "5. Veterans benefits" },
    { type: "p", text: "If your parent or a late spouse served during wartime, VA Aid and Attendance can add a monthly payment to a VA pension. According to [the VA](https://www.va.gov/pension/aid-attendance-housebound/), your parent must already receive a VA pension and meet at least one need, such as needing another person's help with daily activities like bathing, feeding and dressing. Apply with VA Form 21-2680." },
    { type: "h3", text: "6. Family contributions" },
    { type: "p", text: "Siblings often share the cost. Agree on each person's share in writing, and decide what happens if one person can't pay. If one family member gives hands-on care instead of money, a [caregiver agreement](/products/caregiver-agreement-template) makes the arrangement clear and fair." },
    { type: "h3", text: "7. Tax breaks" },
    { type: "p", text: "Part of assisted living costs may count as a deductible medical expense, especially for a parent who is chronically ill. If you pay for a parent, [you may be able to claim your parent and deduct medical costs](/blogs/guides/claim-parent-as-dependent). Ask a tax professional before filing." },
    { type: "h3", text: "8. Bridge options" },
    { type: "p", text: "While you wait for a house sale or a VA claim, some families use a short-term bridge loan. Use these with care and only with a clear payoff plan." },
    { type: "h2", text: "A step-by-step plan" },
    {
      type: "ol",
      items: [
        "**List your parent's monthly income and all assets.** Include Social Security, pensions, accounts, insurance policies and the home.",
        "**Get real quotes.** Ask two or three communities for the full monthly price at your parent's care level, not the starting rate.",
        "**Work out the gap.** Monthly cost minus monthly income shows how much savings or other sources must cover, and for how long.",
        "**Check every benefit.** VA, long-term care insurance, and your state's Medicaid waiver rules. Your local Area Agency on Aging (Eldercare Locator: 800-677-1116) can point you to programs.",
        "**Get the legal paperwork in place.** A [power of attorney](/blogs/guides/power-of-attorney-for-elderly-parent) lets you manage money if your parent can't.",
        "**Talk to an elder law attorney** before moving or gifting any assets, especially if Medicaid may be needed later.",
        "**Have a plan B.** If money will run out in a few years, choose a community that accepts Medicaid, or look at more help at home instead. Our guide to the [cost of in-home care](/blogs/guides/cost-of-in-home-care) helps you compare.",
      ],
    },
    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "Does Medicare pay for assisted living?",
          a: "No. Medicare covers medical care but not assisted living rent, meals or personal care.",
        },
        {
          q: "Does Medicaid pay for assisted living?",
          a: "Medicaid may pay for care services in assisted living through state waiver programs, but never room and board. Rules and waiting lists vary by state.",
        },
        {
          q: "What happens if my parent runs out of money in assisted living?",
          a: "It depends on the community and the state. Some communities accept Medicaid, and some states protect residents from eviction. Ask before your parent moves in.",
        },
        {
          q: "Can family members be paid to help?",
          a: "Sometimes, through some Medicaid programs. See our guide to [getting paid for caring for a parent](/blogs/guides/get-paid-caring-for-parent).",
        },
      ],
    },

    {
      type: "cta",
      title: "Keep the paperwork in one place",
      text: [
        "Every program on this page asks for the same things: income statements, insurance policies, bank records, medical records, and legal documents. Collect them once in the Parentkeeping Medical Binder, and every application, tour and benefits call gets easier.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not legal, tax or financial advice. Medicaid, VA and tax rules vary by state and change over time, so check with the programs involved and an elder law attorney or tax professional before making decisions.",
    },
  ],
};
