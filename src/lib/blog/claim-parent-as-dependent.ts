import type { Post } from "./types";

// Money and legal group, post 4. IRS figures for the 2026 tax year (returns filed in 2027):
// $5,300 gross income limit, $500 ODC, 50% dependent care credit, $6,000 senior deduction.
// Update every December for the new tax year.
export const claimParentAsDependent: Post = {
  slug: "claim-parent-as-dependent",
  title: "Can I Claim My Parent as a Dependent? 2026 Rules and Tax Breaks for Caregivers",
  seo: {
    title: "Can I Claim My Parent as a Dependent? (2026 Tax Rules)",
    description:
      "Yes, if your parent earned under $5,300 in 2026 and you paid over half their support. See the IRS tests, the $500 credit, head of household, medical deductions and the bigger 2026 care credit.",
  },
  category: "Costs",
  tags: ["Taxes", "Dependents", "Paying for care"],
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-30",
  cover: {
    file: "claim-parent-as-dependent.webp",
    width: 888,
    height: 500,
    alt: "Adult daughter in a green sweater working on taxes at a laptop at the kitchen table while her elderly father holds a cup of tea beside her, claiming a parent as a dependent",
    title: "Can I claim my parent as a dependent?",
  },
  sources: [
    "Internal Revenue Bulletin 2025-45 (Rev. Proc. 2025-32: 2026 inflation-adjusted items), IRS",
    "I am a caregiver for my aging parent. May I file as head of household?, IRS",
    "Topic no. 502, Medical and dental expenses, IRS",
    "Publication 501, Dependents, Standard Deduction, and Filing Information, IRS",
    "Publication 502, Medical and Dental Expenses, IRS",
    "Understanding the Credit for Other Dependents, IRS",
    "About Form 2120, Multiple Support Declaration, IRS",
    "Child and Dependent Care Credit information, IRS",
    "Check your eligibility for the new enhanced deduction for seniors, IRS, 27 February 2026",
  ],
  body: [
    { type: "p", text: "You pay Mom's rent, her groceries, and half her prescriptions. Come tax time, a simple question: can any of that help on my taxes? Often, yes. If your parent qualifies as your dependent, you may get a tax credit, a better filing status, and a deduction for medical costs you paid." },
    { type: "p", text: "This guide explains the IRS rules for claiming a parent as a dependent on your 2026 return (the one you file in 2027), and the tax breaks that come with it. It's part of our [complete guide to caring for elderly parents at home](/blogs/guides/caring-for-elderly-parents-at-home)." },
    { type: "p", text: "**This is general information, not tax advice.** Rules have exceptions, so check with a tax professional or the IRS for your situation." },
    { type: "h2", text: "The short answer" },
    { type: "p", text: "You can usually claim your parent as a dependent for 2026 if:" },
    {
      type: "ul",
      items: [
        "Their gross income was less than **$5,300**,",
        "You paid **more than half** of their total support for the year, and",
        "They're not anyone else's dependent and meet a few basic IRS tests.",
      ],
    },
    { type: "p", text: "Your parent does not have to live with you." },
    { type: "h2", text: "The IRS tests, explained" },
    { type: "p", text: "A parent is claimed as a “qualifying relative.” They must pass all of these:" },
    { type: "h3", text: "1. Gross income test" },
    { type: "p", text: "For 2026, the [IRS sets the gross income limit](https://www.irs.gov/irb/2025-45_IRB) for a qualifying relative at $5,300. Gross income means income that's taxable: pension payments, taxable interest, wages, rental income, and any taxable part of Social Security." },
    { type: "p", text: "Social Security that isn't taxable usually doesn't count. Many parents whose main income is Social Security pass this test even if they get more than $5,300 a year in benefits. Check how much of their Social Security is taxable." },
    { type: "h3", text: "2. Support test" },
    { type: "p", text: "You must provide more than half of your parent's total support for the year. Support includes housing, food, utilities, medical and dental care, clothing, transportation and other necessities." },
    { type: "p", text: "Count the value of everything spent on your parent's support, from all sources, including their own Social Security if they spend it on themselves. Then add up what you paid. If yours is more than half, you pass." },
    { type: "p", text: "**Tip:** If your parent lives with you, you can count the fair rental value of their room as support you provide." },
    { type: "h3", text: "3. Relationship or household test" },
    { type: "p", text: "Parents, stepparents and parents-in-law count as relatives who don't have to live with you. They can live in their own home, in assisted living or in a nursing home." },
    { type: "h3", text: "4. Other tests" },
    { type: "p", text: "Your parent can't file a joint return with a spouse (with limited exceptions), can't be someone else's qualifying child, and must be a U.S. citizen, national or resident, or a resident of Canada or Mexico." },
    { type: "h2", text: "What you get: the tax breaks" },
    { type: "h3", text: "The $500 credit for other dependents" },
    { type: "p", text: "A parent doesn't qualify for the child tax credit, but they can qualify you for the [credit for other dependents](https://www.irs.gov/newsroom/understanding-the-credit-for-other-dependents), worth up to $500 per qualifying dependent. Recent tax law made it permanent. It phases out at higher incomes." },
    { type: "h3", text: "Head of household filing status" },
    { type: "p", text: "If you're single, head of household gives you a bigger standard deduction and lower tax rates than filing as single. Normally the person must live with you, but parents are the exception. The [IRS explains](https://www.irs.gov/faqs/irs-procedures/for-caregivers) that you can file as head of household if you're unmarried, can claim your parent as a dependent, and paid more than half the cost of keeping up a home that was your parent's main home for the year, even if your parent didn't live with you. That can include paying more than half the cost of a nursing home or assisted living." },
    { type: "h3", text: "Deducting your parent's medical expenses" },
    { type: "p", text: "If you itemize, you can include medical expenses you paid for your parent with your own. You can deduct the part of total medical expenses that's more than 7.5% of your adjusted gross income ([IRS Topic 502](https://www.irs.gov/taxtopics/tc502))." },
    { type: "p", text: "This can include doctor and hospital bills, prescriptions, dental care, hearing aids, medical equipment, and in some cases the medical part of nursing home or long-term care costs." },
    { type: "p", text: "Here's a helpful exception: according to [IRS Publication 502](https://www.irs.gov/publications/p502), you can include medical expenses you paid for a parent who would have been your dependent except that their gross income was too high. So even if your parent fails the $5,300 test, you may still be able to deduct their medical bills that you paid." },
    { type: "h3", text: "The bigger child and dependent care credit (new for 2026)" },
    { type: "p", text: "If you pay for care for a parent who can't care for themselves, so that you can work, you may qualify for the child and dependent care credit. Generally, your parent must have lived with you for more than half the year." },
    { type: "p", text: "It got better for 2026. The [IRS says the credit](https://www.irs.gov/credits-deductions/individuals/child-and-dependent-care-credit-information) can now be up to 50% of qualifying care expenses, up from 35%, worth up to $1,500 for one qualifying person. Adult day programs and in-home aides can count." },
    { type: "p", text: "**Most working caregivers will get less than the maximum.** The full 50% is only for incomes of $15,000 or less. Above that, the rate falls gradually to 35%, then falls again above $75,000 ($150,000 for married couples filing jointly), but never below 20%. On the $3,000 of expenses you can count for one person, 35% is $1,050 and 20% is $600. The credit can lower the tax you owe to zero, but you can't get any of it back as a refund." },
    { type: "h2", text: "Don't forget your parent's own return" },
    { type: "p", text: "If your parent files their own return, they may get a new deduction. For tax years 2025 through 2028, people 65 and older may claim an [extra $6,000 deduction](https://www.irs.gov/newsroom/check-your-eligibility-for-the-new-enhanced-deduction-for-seniors), on top of the usual senior standard deduction. It phases out above $75,000 of income for single filers." },
    { type: "h2", text: "What if siblings share the cost?" },
    { type: "p", text: "If no single sibling pays more than half of Mom's support, but together you pay more than half, you can use a **multiple support agreement** ([IRS Form 2120](https://www.irs.gov/forms-pubs/about-form-2120)). One sibling who paid more than 10% can claim the parent, and the others agree in writing not to. You can take turns year to year." },
    { type: "p", text: "**One catch:** if a multiple support agreement is the only reason you can claim your parent, you can't use them to file as head of household ([IRS Publication 501](https://www.irs.gov/publications/p501))." },
    { type: "p", text: "Write down who pays what. Our [Caregiver Agreement Template](/products/caregiver-agreement-template) helps families put care and money arrangements on paper." },
    { type: "h2", text: "Paying a family caregiver? Different rules" },
    { type: "p", text: "If you pay a relative to care for your parent, that money is usually taxable income for the caregiver. See our guide to [getting paid for caring for a parent](/blogs/guides/get-paid-caring-for-parent) for how that works." },
    { type: "p", text: "Paying for a parent's care yourself? Our guides on [how to pay for assisted living](/blogs/guides/how-to-pay-for-assisted-living) and [how to pay for nursing home care](/blogs/guides/how-to-pay-for-nursing-home-care) cover the other ways families cover the bills." },
    { type: "h2", text: "Keep the right records" },
    { type: "p", text: "The IRS can ask you to prove the support you provided. Through the year, keep:" },
    {
      type: "ul",
      items: [
        "Receipts for rent, groceries, utilities and other bills you paid",
        "Medical bills and pharmacy receipts",
        "Your parent's income statements (Social Security, pension, interest)",
        "Any multiple support agreement",
      ],
    },
    { type: "p", text: "Store it all in the Parentkeeping [Medical Binder](/products/medical-binder) alongside your parent's medical records, so tax time takes an afternoon, not a week." },
    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "Can I claim my parent as a dependent if they get Social Security?",
          a: "Often, yes. Only the taxable part of Social Security counts toward the $5,300 gross income limit for 2026, and many retirees owe no tax on their benefits.",
        },
        {
          q: "Does my parent have to live with me?",
          a: "No. Parents can live in their own home, in assisted living or in a nursing home.",
        },
        {
          q: "Can I claim a parent in a nursing home?",
          a: "Yes, if they pass the income and support tests. You may also be able to file as head of household and deduct some nursing home medical costs.",
        },
        {
          q: "How much is claiming a parent worth?",
          a: "It depends on your income. Benefits can include the $500 credit for other dependents, head of household status, medical expense deductions and the dependent care credit.",
        },
        {
          q: "Can two siblings both claim Mom?",
          a: "No. Only one person can claim her each year, but siblings can use a multiple support agreement and take turns.",
        },
      ],
    },

    {
      type: "cta",
      title: "Tax time in an afternoon",
      text: [
        "Keep a year of receipts, medical bills and your parent's income statements in one place, right next to their medical records. The Parentkeeping Medical Binder gives every paper a home, so you can prove the support you gave when it's time to file.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not tax advice. Figures are for the 2026 tax year and change every year. Check with a tax professional or the IRS for your situation.",
    },
  ],
};
