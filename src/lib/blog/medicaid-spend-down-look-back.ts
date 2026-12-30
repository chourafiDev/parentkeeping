import type { Post } from "./types";

// Paying-for-care cluster, post 2 (under How to Pay for Assisted Living).
// Uses the 2027 spousal impoverishment standards (CMS bulletin, 24 Nov 2026). Update every January.
export const medicaidSpendDown: Post = {
  slug: "medicaid-spend-down-look-back",
  title: "Medicaid Spend Down and the 5-Year Look-Back: A Family Guide",
  seo: {
    title: "Medicaid Spend Down and 5-Year Look-Back Rules Explained",
    description:
      "How Medicaid spend down works, what your parent can spend money on, how the 60-month look-back and penalty work, and what a spouse at home can keep in 2027.",
  },
  category: "Costs",
  tags: ["Medicaid", "Look-back period", "Paying for care"],
  publishedAt: "2026-12-16",
  cover: {
    file: "medicaid-spend-down-look-back.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter and her elderly mother organizing financial records into folders at the kitchen table, planning a Medicaid spend down",
    title: "Medicaid spend down and the 5-year look-back",
  },
  sources: [
    "2027 SSI and Spousal Impoverishment Standards, CMS informational bulletin, 24 November 2026",
    "42 U.S. Code § 1396p, Legal Information Institute, Cornell Law School",
    "Medicaid: Divestment, Wisconsin Department of Health Services",
    "Medicaid Eligibility Handbook, 17.2 Divestment, Wisconsin Department of Health Services",
    "Transfer of Assets policy, Utah Medicaid manual",
  ],
  body: [
    { type: "p", text: "Dad needs [nursing home care](/blogs/guides/how-to-pay-for-nursing-home-care), his savings will last about a year, and someone at the hospital just said the words “spend down.” Then a friend warned you about a “look-back” that could block Medicaid if anyone moved money. It's confusing, and the stakes are high." },
    { type: "p", text: "This guide explains, in plain language, how Medicaid spend down works, what your parent can spend money on, how the 5-year look-back and its penalty work, and what a spouse at home can keep. It builds on our guide to [how to pay for assisted living](/blogs/guides/how-to-pay-for-assisted-living) and our [complete guide to caring for elderly parents at home](/blogs/guides/caring-for-elderly-parents-at-home)." },
    { type: "p", text: "**This is general information, not legal advice.** Medicaid rules vary by state, so check with your state Medicaid office or an elder law attorney before acting." },
    { type: "h2", text: "What is Medicaid spend down?" },
    { type: "p", text: "Medicaid for long-term care has strict asset limits. For a single person, the limit in many states is around $2,000 in countable assets. Spend down simply means using savings above the limit on allowed expenses until your parent qualifies." },
    { type: "p", text: "The key word is **allowed**. Spending money the right way keeps your parent eligible. Giving it away can trigger a penalty, because of the look-back." },
    { type: "h2", text: "What counts, and what doesn't" },
    {
      type: "table",
      head: ["Usually countable", "Usually exempt"],
      rows: [
        ["Checking and savings accounts", "The home, if your parent, a spouse or a dependent lives there (up to a state equity limit)"],
        ["Investments, stocks, bonds, CDs", "One car"],
        ["Cash value of life insurance above a small amount", "Personal belongings and furniture"],
        ["Second homes and other property", "A prepaid, irrevocable funeral plan"],
        ["Retirement accounts (rules vary by state)", "Burial plots"],
      ],
    },
    { type: "p", text: "For 2027, the home equity limit runs from $780,000 to $1,172,000, depending on the state, according to [Medicaid.gov](https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf)." },
    { type: "h2", text: "Smart ways to spend down" },
    { type: "p", text: "These spend your parent's money on things that benefit them, at fair value, so they don't count as gifts:" },
    {
      type: "ul",
      items: [
        "**Pay for care.** Nursing home, assisted living or home care bills while you wait to qualify.",
        "**Pay off debts.** Mortgage, credit cards, car loans and medical bills.",
        "**Fix up the home.** Repairs, a new roof, or safety changes like grab bars and a walk-in shower. Our [home safety checklist for seniors](/blogs/guides/home-safety-checklist-for-seniors) lists the most useful ones.",
        "**Buy needed items.** Hearing aids, glasses, dental work, a wheelchair, a mobility scooter, clothing.",
        "**Replace the car** with a reliable one, if it's needed for your parent's transport.",
        "**Prepay funeral costs** with an irrevocable funeral trust.",
        "**Pay family caregivers, properly.** A relative can be paid for care at a fair rate, but only with a written agreement signed before the care is given. Without one, Medicaid may treat those payments as gifts. Our [Caregiver Agreement Template](/products/caregiver-agreement-template) is built for exactly this, and our guide to [getting paid for caring for a parent](/blogs/guides/get-paid-caring-for-parent) explains how it works. You can also read a [sample caregiver contract](/pages/sample-caregiver-agreement) for free.",
      ],
    },
    { type: "p", text: "Keep every receipt. Medicaid will ask where the money went. If you pay some of the bills yourself, you may be able to [claim your parent as a dependent](/blogs/guides/claim-parent-as-dependent)." },
    { type: "h2", text: "The 5-year look-back, explained" },
    { type: "p", text: "When your parent applies for long-term care Medicaid, the state reviews their finances for the previous five years. Under [federal law](https://www.law.cornell.edu/uscode/text/42/1396p), transfers of non-exempt income or assets made during the 60 months before the month of application must be reviewed. California has its own, different rules." },
    { type: "p", text: "The state is looking for gifts and sales below fair value: money given to children or grandchildren, a house sold to a relative for $1, or large cash withdrawals with no explanation." },
    { type: "h3", text: "How the penalty works" },
    { type: "p", text: "If the state finds a gift, it doesn't deny Medicaid forever. It imposes a **penalty period**: a stretch of months when Medicaid won't pay for long-term care. [Wisconsin's Medicaid program](https://www.dhs.wisconsin.gov/medicaid/divestment.htm) explains what is and isn't covered during one." },
    { type: "p", text: "The length is usually the amount given away divided by the state's average monthly cost of nursing home care, often called the “penalty divisor.” For example, if your parent gave away $60,000 and your state's divisor is $10,000, the penalty is about 6 months." },
    { type: "p", text: "The hard part: the penalty starts only when your parent has already spent down and would otherwise qualify. That's often when they have the least money left to cover those months. As the Utah Medicaid manual puts it, Medicaid will not pay for long-term care services during the penalty period." },
    { type: "h3", text: "Common look-back mistakes" },
    {
      type: "ul",
      items: [
        "Giving grandchildren generous birthday or holiday checks for years",
        "Adding a child's name to the house deed",
        "Paying a family member for care with no written agreement",
        "Withdrawing cash without keeping records",
        "“Lending” money to a child with no repayment terms",
      ],
    },
    { type: "p", text: "Some transfers are allowed, such as to a spouse or a disabled child, and some states allow transferring the home to a child who lived there and gave care. These have strict rules, so get advice first." },
    { type: "h2", text: "If your parent is married: what the spouse at home can keep" },
    { type: "p", text: "Medicaid has protections so the spouse who stays home isn't left with nothing. For 2027, [Medicaid.gov](https://www.medicaid.gov/federal-policy-guidance/downloads/cib11242026.pdf) sets the community spouse resource allowance between $33,744 and $168,720, depending on the state, and a maximum monthly maintenance needs allowance of $4,218. The home and one car are usually protected too." },
    { type: "h2", text: "A step-by-step plan" },
    {
      type: "ol",
      items: [
        "**Get a power of attorney in place now.** You'll need legal authority to manage money and file applications if your parent can't. See our guide to [power of attorney for an elderly parent](/blogs/guides/power-of-attorney-for-elderly-parent).",
        "**Gather five years of records.** Bank and investment statements, tax returns, deeds, insurance policies and receipts.",
        "**List countable and exempt assets** using the [table above](#what-counts-and-what-doesnt).",
        "**Talk to an elder law attorney** before any gift, transfer or deed change. Planning early, ideally more than five years before care is needed, gives the most options.",
        "**Spend down on allowed expenses** and keep every receipt.",
        "**Apply as soon as your parent qualifies.** Applying late can mean months of private payments you didn't need to make.",
      ],
    },
    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "What is the Medicaid look-back period?",
          a: "In most states, it's the 60 months (five years) before your parent applies for long-term care Medicaid. The state reviews all transfers and gifts during that time.",
        },
        {
          q: "Can my parent give money to family before applying?",
          a: "Gifts during the look-back period can trigger a penalty. Get advice from an elder law attorney first.",
        },
        {
          q: "Can I be paid for caring for my parent during spend down?",
          a: "Often yes, at a fair rate and with a written caregiver agreement signed in advance. Without one, payments may count as gifts.",
        },
        {
          q: "Does the look-back apply to home care?",
          a: "It applies to long-term care Medicaid, which in many states includes waiver programs for care at home. Check your state's rules.",
        },
        {
          q: "Will Medicaid take the house?",
          a: "Usually not while your parent or a spouse lives there. But after death, states can try to recover costs from the estate, including the home. Ask an elder law attorney about your state's rules.",
        },
      ],
    },

    {
      type: "cta",
      title: "Keep the records in one place",
      text: [
        "Medicaid applications live or die on paperwork. Keep statements, receipts, legal documents and your [caregiver agreement](/products/caregiver-agreement-template) together in the Parentkeeping Medical Binder, so you can answer every question the caseworker asks.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not legal or financial advice. Medicaid rules, asset limits and look-back rules vary by state and change every year, so check with your state Medicaid office or an elder law attorney before moving any money.",
    },
  ],
};
