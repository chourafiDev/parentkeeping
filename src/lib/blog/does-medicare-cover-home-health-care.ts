import type { Post } from "./types";

// Care options and paying-for-care groups. Hour limits (under 8 a day, 28 a week, up to 35
// short-term) and the Jimmo rule are from Medicare.gov and CMS.
export const medicareHomeHealth: Post = {
  slug: "does-medicare-cover-home-health-care",
  title: "Does Medicare Cover Home Health Care? What's Covered, Who Qualifies and What It Won't Pay For",
  seo: {
    title: "Does Medicare Cover Home Health Care? (2027 Guide)",
    description:
      "Medicare pays 100% for part-time skilled home health care if your parent is homebound. See who qualifies, the 28-hour weekly limit, and what Medicare won't cover, like 24-hour or personal care.",
  },
  category: "Costs",
  tags: ["Medicare", "Home health care", "Paying for care"],
  publishedAt: "2026-12-23",
  cover: {
    file: "does-medicare-cover-home-health-care.webp",
    width: 888,
    height: 500,
    alt: "Home health nurse checking an elderly mother's blood pressure on the sofa while her adult daughter in a green sweater sits beside them, Medicare home health care",
    title: "Does Medicare cover home health care?",
  },
  sources: [
    "Home health services, Medicare.gov",
    "Medicare and Home Health Care (publication 10969), Medicare.gov",
    "Jimmo Settlement, CMS",
    "Home health services, CMS",
  ],
  body: [
    { type: "p", text: "Dad's coming home from the hospital after a fall. The discharge nurse mentions “home health.” A few days later a nurse is at the door, and you're wondering: who's paying for this, and how long will it last?" },
    { type: "p", text: "The short answer: yes, Medicare covers home health care, and it often costs nothing. But it covers a specific kind of care, for a limited number of hours, and only if your parent qualifies. Many families find this out the hard way. This guide explains the rules in plain language. It's part of our [complete guide to caring for elderly parents at home](/blogs/guides/caring-for-elderly-parents-at-home)." },
    { type: "p", text: "**This is general information, not medical or insurance advice.** For your parent's situation, check Medicare.gov or call 1-800-MEDICARE." },
    { type: "h2", text: "“Home health care” vs “home care”: the key difference" },
    { type: "p", text: "These two sound the same but aren't:" },
    {
      type: "ul",
      items: [
        "**Home health care** is skilled medical care at home: a nurse, a physical therapist, an occupational or speech therapist. A doctor orders it. Medicare covers this.",
        "**Home care** (also called custodial or personal care) is help with daily life: bathing, dressing, meals, housekeeping, companionship. Medicare doesn't cover this when it's the only care your parent needs.",
      ],
    },
    { type: "p", text: "Most confusion, and most surprise bills, come from mixing these up." },
    { type: "h2", text: "Who qualifies for Medicare home health care" },
    { type: "p", text: "Your parent must meet all of these:" },
    {
      type: "ul",
      items: [
        "**They're homebound.** Leaving home is hard, takes a lot of effort, or isn't recommended because of an illness or injury. They can still go to doctor's appointments, adult day care, religious services or a short outing such as a haircut.",
        "**They need skilled care** part-time or now and then: skilled nursing, physical therapy or speech therapy (continued occupational therapy can also count).",
        "**A doctor or nurse practitioner has seen them in person** and certifies they need home health care.",
        "**They have a care plan** that the provider sets up and reviews regularly.",
        "**A Medicare-certified home health agency** provides the care.",
      ],
    },
    { type: "p", text: "**Their condition doesn't have to be improving.** Since the [2013 Jimmo settlement](https://www.cms.gov/medicare/settlements/jimmo), Medicare has made clear that skilled care is covered when it's needed to maintain your parent's condition or slow decline, not just to help them get better. That matters a lot for Parkinson's, dementia, MS and other long-term conditions." },
    { type: "h2", text: "What Medicare covers at home" },
    {
      type: "ul",
      items: [
        "**Skilled nursing,** part-time or now and then: wound care, injections, IV or tube feeding, checking on a serious illness, teaching you and your parent how to manage their care",
        "**Physical, occupational and speech therapy**",
        "**Medical social services:** help with emotional, social and practical concerns about the illness",
        "**Home health aide visits** (help with bathing, dressing and so on), but only while your parent is also getting skilled nursing or therapy",
        "**Medical equipment and supplies** such as a walker, wheelchair or hospital bed",
        "**Comfort (palliative) care,** even if your parent isn't terminally ill",
      ],
    },
    { type: "h2", text: "How many hours does Medicare cover?" },
    { type: "p", text: "This is the part that surprises families. Skilled nursing and aide visits combined are generally limited to **fewer than 8 hours a day and 28 hours a week.** For a short time, a doctor can approve up to 35 hours a week ([Medicare.gov](https://www.medicare.gov/coverage/home-health-services))." },
    { type: "p", text: "In practice, most families see a nurse or therapist a few times a week for an hour or so, not someone in the house all day." },
    { type: "h2", text: "What Medicare won't pay for" },
    { type: "p", text: "Medicare doesn't cover:" },
    {
      type: "ul",
      items: [
        "[24-hour care at home](/blogs/guides/24-hour-care-at-home)",
        "Meals delivered to the home",
        "Homemaker services such as shopping, cleaning and laundry, when they aren't part of the care plan",
        "Personal care (bathing, dressing, toileting) when that's the only care your parent needs",
      ],
    },
    { type: "p", text: "When the nursing or therapy ends, the aide visits usually end too. That's often when families need a plan for the hours Medicare doesn't cover. See [in-home care vs assisted living](/blogs/guides/in-home-care-vs-assisted-living) to compare costs, and [respite care](/blogs/guides/respite-care) for ways to get a break." },
    { type: "h2", text: "What it costs" },
    { type: "p", text: "For covered home health services, your parent pays **nothing**. For covered medical equipment, they pay 20% of the Medicare-approved amount after the Part B deductible." },
    { type: "p", text: "Before providing anything Medicare won't cover, the agency should tell your parent and give them a written notice called an **Advance Beneficiary Notice (ABN)** ([Medicare's home health booklet, PDF](https://www.medicare.gov/publications/10969-medicare-and-home-health-care.pdf)). Don't sign one without reading it: it means you may have to pay." },
    { type: "p", text: "**Medicare Advantage plans** must cover home health care too, but they may require you to use agencies in their network and get approval first. Call the plan before care starts." },
    { type: "h2", text: "How to get home health care started" },
    {
      type: "ol",
      items: [
        "**Ask the doctor or hospital discharge planner.** Say: “Does Dad qualify for Medicare home health care?” They'll arrange the in-person visit and the referral. If your parent is in the hospital now, our [hospital discharge checklist](/blogs/guides/hospital-discharge-checklist-elderly-parent) has the other questions to ask.",
        "**Choose a Medicare-certified agency.** You can choose the agency yourself. Compare agencies with Medicare's [Care Compare tool](https://www.medicare.gov/care-compare/).",
        "**Be there for the first visit.** The nurse will assess your parent and write up the care plan. Share medications, recent hospital stays and what's hard at home.",
        "**Keep the paperwork together.** The care plan, visit notes, medication changes and any Medicare letters all belong in one place.",
      ],
    },
    { type: "h2", text: "If care is cut off too soon" },
    { type: "p", text: "If the agency says Medicare will stop paying, it must give your parent written notice. You can appeal. If your parent still needs skilled care to maintain their condition, say so and point to the Jimmo rule above." },
    { type: "h2", text: "When your parent needs more than Medicare covers" },
    { type: "p", text: "If your parent needs help every day or around the clock, look at:" },
    {
      type: "ul",
      items: [
        "**Medicaid home and community-based services,** if they qualify financially (see our [Medicaid spend-down guide](/blogs/guides/medicaid-spend-down-look-back))",
        "**VA benefits** such as Aid and Attendance for veterans",
        "**Long-term care insurance,** if they have a policy",
        "**Paying privately,** or a mix of family care and hired help",
      ],
    },
    { type: "p", text: "If your parent is nearing the end of life, Medicare's hospice benefit covers more support at home. See [end-stage dementia and hospice](/blogs/guides/end-stage-dementia-hospice)." },
    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "Does Medicare cover home health care after a hospital stay?",
          a: "Yes, if your parent is homebound and needs skilled nursing or therapy. A hospital stay isn't required, though; a doctor can order home health care straight from the office.",
        },
        {
          q: "How long will Medicare pay for home health care?",
          a: "There's no fixed limit on how long. Your parent can keep getting care as long as they still qualify and the doctor keeps renewing the care plan.",
        },
        {
          q: "Does Medicare pay for a caregiver at home?",
          a: "Not for a caregiver who only helps with bathing, dressing or meals. Aide visits are covered only while your parent also gets skilled care.",
        },
        {
          q: "Does Medicare cover 24-hour home care?",
          a: "No. Medicare covers part-time care only.",
        },
        {
          q: "Do I need a Medicare-certified agency?",
          a: "Yes. Original Medicare only pays agencies that are Medicare-certified.",
        },
      ],
    },

    {
      type: "cta",
      title: "Keep it all in one binder",
      text: [
        "Home health care comes with a lot of paper: a care plan, visit schedules, medication changes, therapy goals and Medicare notices. The Parentkeeping Medical Binder gives every page a home, so you're ready for each nurse visit, doctor's appointment or appeal.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not medical or insurance advice. Medicare rules change, so check Medicare.gov or call 1-800-MEDICARE for your parent's situation.",
    },
  ],
};
