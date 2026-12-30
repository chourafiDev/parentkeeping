import type { Post } from "./types";

// Quotes CareScout 2025 medians, VA pension rates from Dec 1, 2026, the IRS
// $3,100 household-wage threshold for 2027 and KFF's 2024 waiting lists.
// Recheck every December (next: December 2027).
export const twentyFourHourCare: Post = {
  slug: "24-hour-care-at-home",
  title: "24-Hour Home Care for an Elderly Parent: Options, Costs and Who Pays",
  seo: {
    title: "24-Hour Home Care for an Elderly Parent: Costs and Options",
    description:
      "How 24-hour home care for an elderly parent works: live-in vs shift care, what it costs, what Medicare and Medicaid pay, and when a move makes more sense.",
  },
  category: "Costs",
  tags: ["24-hour care", "Live-in care", "Home care costs"],
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-30",
  cover: {
    file: "24-hour-home-care-elderly-parent.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter and a home caregiver talking with her elderly mother in the living room, planning 24-hour home care",
    title: "24-hour home care for an elderly parent",
  },
  sources: [
    "CareScout 2025 Cost of Care Survey, Business Wire",
    "CareScout 2025 median cost tables (PDF)",
    "Fact Sheet 79B, U.S. Department of Labor",
    "Domestic Service Final Rule Fact Sheet, U.S. Department of Labor",
    "Home health services, Medicare.gov",
    "Hospice, CMS",
    "Hospice care coverage requirements, SSA POMS",
    "Medicaid HCBS waiting lists, KFF",
    "Veterans pension rates, VA",
    "Topic 756, Household Employees, IRS",
  ],
  body: [
    {
      type: "p",
      text: "24-hour home care means someone is with your parent at home around the clock, either through caregivers working in shifts or one caregiver who lives in. Paid by the hour at the 2025 national median of $35, round-the-clock care costs about $840 a day, or roughly $25,000 a month (CareScout). Most families combine paid help, family time and whatever programs their parent qualifies for.",
    },
    {
      type: "p",
      text: "Searches for 24-hour care peak from November to January, often after a holiday visit shows how much Mom or Dad has changed. This guide explains the options, what they cost, who pays, and when a move might make more sense.",
    },

    { type: "h2", text: "Does your parent need 24-hour care?" },
    { type: "p", text: "Round-the-clock care is usually needed when your parent can't safely be alone at any point in the day or night. Common signs:" },
    {
      type: "ul",
      items: [
        "**Night-time needs:** getting up several times a night, needing help to the bathroom, or confusion that gets worse in the evening",
        "Falls, or being unable to get up after one",
        "Wandering, or leaving the stove on or the door open",
        "Needing hands-on help with most daily tasks: moving, toileting, eating",
        "A recent hospital stay with a slow recovery",
        "A worn-out family caregiver who has been covering the nights",
      ],
    },
    {
      type: "p",
      text: "If your parent sleeps through the night and is safe alone for a few hours, part-time care or overnight-only care may be enough. Ask their doctor for an assessment; it also helps if you later apply for Medicaid or insurance benefits.",
    },

    { type: "h2", text: "The 4 ways to set up 24-hour care at home" },
    {
      type: "table",
      head: ["Option", "How it works", "Best for", "Watch out for"],
      rows: [
        ["Shift care", "Two or three caregivers each work an 8- to 12-hour shift; someone is always awake", "Parents who need help during the night", "The most expensive option"],
        ["Live-in care", "One caregiver lives in the home, with a private room, sleep time and breaks", "Parents who mostly sleep through the night", "Not true “awake” care; needs a spare bedroom"],
        ["Family plus paid care", "Family covers some shifts (often evenings or weekends); paid caregivers cover the rest", "Families who live nearby and can share the schedule", "Burnout if the family share is too big. Plan regular breaks with [in-home respite care](/blogs/guides/respite-care)."],
        ["Overnight-only care", "A caregiver covers the night; family or day services cover the day", "Parents whose biggest risk is at night", "Days still need a plan"],
      ],
    },

    { type: "h2", text: "Shift care vs live-in care: the key difference" },
    {
      type: "p",
      text: "With shift care, every caregiver is awake and working for their whole shift. With live-in care, the caregiver lives at the home and is off duty for sleep and breaks.",
    },
    {
      type: "p",
      text: "This matters for cost and for the law. Under federal wage rules, a live-in domestic worker employed by a family may be exempt from overtime, but must still be paid at least minimum wage for all hours worked (U.S. Department of Labor). Families and live-in workers can agree to exclude sleep time, meal time and other off-duty periods from paid hours, but if that time is interrupted by a call to duty, it counts as work (U.S. Department of Labor). A caregiver who works 24-hour shifts but doesn't live in the home isn't a live-in worker and must be paid overtime. Many states have stricter rules, so check yours.",
    },
    {
      type: "p",
      text: "If your parent wakes several times a night, a live-in arrangement usually doesn't work: the caregiver can't rest, and those hours have to be paid. Choose shift care or overnight care instead.",
    },

    { type: "h2", text: "What 24-hour home care costs" },
    {
      type: "p",
      text: "CareScout's 2025 survey puts the national median for a non-medical home care worker at $35 an hour, ranging from $24 in Mississippi to $46 in Wyoming (CareScout). At that median:",
    },
    {
      type: "table",
      head: ["Schedule", "Per day", "Per month (approx.)", "Per year"],
      rows: [
        ["24 hours, paid hourly (shift care)", "$840", "$25,480", "$305,760"],
        ["12 hours (overnight or day only)", "$420", "$12,740", "$152,880"],
        ["8 hours (one overnight shift)", "$280", "$8,493", "$101,920"],
      ],
      note: "Yearly figures use 52 weeks; monthly figures are the yearly cost divided by 12.",
    },
    {
      type: "p",
      text: "Live-in care is usually quoted as a flat daily rate, often well below 24 times the hourly rate because sleep and break time aren't paid. Ask local agencies for both prices. If your parent needs a nurse, not an aide, CareScout's 2025 median for private duty nursing is $90 an hour.",
    },
    { type: "p", text: "How it compares with moving (2025 national medians, CareScout):" },
    {
      type: "ul",
      items: [
        "**Assisted living:** $6,200 a month",
        "**Nursing home, semi-private room:** $315 a day (about $9,600 a month)",
        "**Nursing home, private room:** $355 a day (about $10,800 a month)",
      ],
    },
    {
      type: "p",
      text: "Round-the-clock shift care at home costs more than twice as much as a private nursing home room at these national medians. That's why many families use 24-hour home care for a period (after a hospital stay, or at the end of life) rather than for years.",
    },

    { type: "h2", text: "Who pays for 24-hour home care?" },
    {
      type: "p",
      text: "**Medicare doesn't.** [Medicare only covers part-time home health care](/blogs/guides/does-medicare-cover-home-health-care): its home health benefit covers part-time skilled care for people who are homebound. It doesn't pay for 24-hour care at home, or for personal care like bathing and dressing when that's the only care needed (Medicare.gov).",
    },
    {
      type: "p",
      text: "**The one Medicare exception is hospice.** If your parent is on hospice, Medicare can cover continuous home care, but only during brief periods of crisis and only as needed to keep them at home (CMS). It requires at least 8 hours of mostly nursing care in a 24-hour day (SSA POMS). Ask the hospice team about it when symptoms get hard to manage.",
    },
    { type: "p", text: "Other ways families pay:" },
    {
      type: "ul",
      items: [
        "**Medicaid.** For parents with low income and savings who need a nursing-home level of care, every state's Medicaid program covers some home care, and many let the family choose and even hire a relative. Few programs cover a full 24 hours a day, and many have waiting lists: more than 710,000 people were waiting in 2024, for an average of 40 months (KFF). Apply early.",
        "**Veterans' benefits.** From December 1, 2026, the VA's Aid and Attendance pension pays up to $30,141 a year for a veteran with no dependents, or $35,730 with one dependent. The VA subtracts your parent's countable income from that maximum ([VA](https://www.va.gov/pension/veterans-pension-rates/)). Veteran Directed Care gives some veterans a budget to hire their own helpers, including family.",
        "**Long-term care insurance.** Check the daily benefit, the waiting period and whether it pays for home care.",
        "**Your parent's own money,** including savings, pensions and sometimes home equity.",
        "**Family time.** Every shift a family member covers is a shift nobody pays for. If one family member covers many hours and your parent wants to pay them, put it in a written caregiver agreement first. Our [guide to getting paid for caring for an elderly parent](/blogs/guides/get-paid-caring-for-parent) explains how.",
      ],
    },

    { type: "h2", text: "How to set up 24-hour care, step by step" },
    {
      type: "ol",
      items: [
        "**Get an assessment.** Ask your parent's doctor what level of care they need, day and night. A geriatric care manager or the local Area Agency on Aging (Eldercare Locator: 1-800-677-1116) can help too.",
        "**Choose the model:** shift care if there are real night-time needs, live-in if your parent mostly sleeps through, or a mix with family.",
        "**Choose agency or private hire.** Agencies cost more but handle background checks, payroll, insurance and replacements when a caregiver is sick. Hiring directly costs less, but your parent becomes the employer. In 2027, a household that pays a worker $3,100 or more in cash wages generally owes Social Security and Medicare taxes ([IRS](https://www.irs.gov/taxtopics/tc756)).",
        "**Write one care plan everyone uses:** medications, routines, mobility, what to do in an emergency, and who to call. Shift changes are where things get missed, so a shared log helps.",
        "**Build the schedule** for every hour of the week, including who covers when a caregiver cancels.",
        "**Split the cost and the work fairly** between siblings, and write the split down. Revisit it every few months.",
      ],
    },

    { type: "h2", text: "When moving makes more sense" },
    {
      type: "p",
      text: "Staying home is what most parents want, and it's worth fighting for. But consider assisted living, memory care or a nursing home if:",
    },
    {
      type: "ul",
      items: [
        "Round-the-clock care costs far more than your parent's money can sustain",
        "Your parent needs two people for transfers, or skilled nursing every day",
        "Caregivers keep leaving and the schedule keeps breaking down",
        "The family caregivers are [burning out](/blogs/guides/caregiver-burnout)",
      ],
    },
    {
      type: "p",
      text: "There's no failure in choosing a move. It often lets you go back to being a son or daughter instead of a full-time scheduler. Compare [in-home care vs assisted living](/blogs/guides/in-home-care-vs-assisted-living) on cost and care before you decide.",
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "How much does 24-hour home care cost?",
          a: "At the 2025 national median of $35 an hour, round-the-clock care paid by the hour costs about $840 a day, or about $25,000 a month. Live-in care, paid as a daily rate, usually costs less. Prices vary widely by state.",
        },
        {
          q: "Does Medicare pay for 24-hour care at home?",
          a: "No. Medicare's home health benefit covers only part-time skilled care. The exception is hospice continuous home care, which Medicare covers only during brief periods of medical crisis.",
        },
        {
          q: "Does Medicaid pay for 24-hour home care?",
          a: "Some state Medicaid programs pay for many hours of home care for people who qualify, but few cover a full 24 hours a day, and many have waiting lists. Your state Medicaid office or Area Agency on Aging can tell you what's available.",
        },
        {
          q: "What's the difference between 24-hour care and live-in care?",
          a: "With 24-hour shift care, caregivers rotate so someone is always awake. With live-in care, one caregiver lives in the home and has time off for sleep and breaks.",
        },
        {
          q: "How many caregivers do you need for 24-hour care?",
          a: "Usually two or three for daily shifts, and more to cover a full week, days off and sick days. A live-in arrangement typically needs a second caregiver for the live-in's days off.",
        },
        {
          q: "Is 24-hour home care cheaper than a nursing home?",
          a: "Usually not. Round-the-clock shift care at home costs more than twice as much as a private nursing home room at national median prices. Live-in care or a family-plus-paid mix can close the gap.",
        },
        {
          q: "Can family members be paid to provide 24-hour care?",
          a: "Sometimes. Some Medicaid programs and VA programs let a relative be the paid caregiver. If your parent pays a family member from their own money, put it in a written caregiver agreement reviewed by an elder-law attorney.",
        },
      ],
    },

    {
      type: "cta",
      title: "Round-the-clock care needs one plan everyone follows.",
      text: [
        "The Parentkeeping Family Care System puts Mom or Dad's medications, routines and care team in one binder, with a shared Google Sheet for the weekly schedule, care hours and each sibling's share of the cost, a Family Caregiver Agreement Template and a Family Meeting Kit. One price, no app, no subscription.",
      ],
      button: { label: "See the Family Care System", href: "/products/family-care-system" },
    },
    {
      type: "cta",
      title: "Just need the care notes in one place for every caregiver?",
      text: ["Start with the Medical Binder for an Elderly Parent."],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not legal, tax or financial advice. Costs and program rules vary by state and change over time, so check with the agencies and professionals involved in your parent's care.",
    },
  ],
};
