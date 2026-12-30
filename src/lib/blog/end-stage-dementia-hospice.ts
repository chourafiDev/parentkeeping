import type { Post } from "./types";

// Dementia group, post 4 (follows The 7 Stages of Dementia). Sensitive topic: keep the tone calm.
// Hospice eligibility: Medicare guidelines for dementia via CAPC. Costs: Medicare.gov hospice page.
export const endStageDementiaHospice: Post = {
  slug: "end-stage-dementia-hospice",
  title: "End-Stage Dementia and Hospice: Signs, Eligibility and How to Get Support",
  seo: {
    title: "End-Stage Dementia: Signs and When to Call Hospice",
    description:
      "How to recognize end-stage dementia, when a parent with dementia qualifies for hospice, what Medicare covers, and how to give comfort and care for yourself in the final months.",
  },
  category: "Dementia care",
  tags: ["Dementia", "Hospice", "End of life"],
  publishedAt: "2026-12-19",
  cover: {
    file: "end-stage-dementia-hospice.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter gently holding her elderly mother's hand at her bedside in a softly lit room, comfort care for end-stage dementia",
    title: "End-stage dementia and hospice",
  },
  sources: [
    "Hospice care, Medicare.gov",
    "Medicare Hospice Benefit Guidelines for Dementia, Center to Advance Palliative Care",
    "Palliative Care in Advanced Dementia, American Family Physician, American Academy of Family Physicians, 2019",
    "24/7 Helpline, Alzheimer's Association",
  ],
  body: [
    { type: "p", text: "You've cared for Mom through years of changes. Now she sleeps most of the day, barely eats, and hasn't said your name in months. Someone mentions hospice, and the word stops you cold." },
    { type: "p", text: "Hospice isn't giving up. It's a team whose whole job is comfort, for your parent and for you. This guide explains the signs of end-stage dementia, when a person with dementia qualifies for hospice, what Medicare covers, and how to care for your parent and yourself in this last stage. It follows our guide to the [7 stages of dementia](/blogs/guides/stages-of-dementia) and is part of our [complete guide to caring for elderly parents at home](/blogs/guides/caring-for-elderly-parents-at-home)." },
    { type: "h2", text: "Signs of end-stage dementia" },
    { type: "p", text: "End-stage dementia is [stage 7](/blogs/guides/stages-of-dementia#stage-7-severe-dementia-late-stage) on the Global Deterioration Scale. Every person is different, but common signs include:" },
    {
      type: "ul",
      items: [
        "Speaking only a few words, or none at all",
        "No longer able to walk, and later unable to sit up without support",
        "Needing help with every part of daily care, including eating",
        "Trouble swallowing, coughing or choking with food or drinks",
        "Eating and drinking very little, and losing weight",
        "Sleeping most of the day",
        "Frequent infections, such as pneumonia or urinary infections",
        "Pressure sores from spending most of the day in bed or a chair",
      ],
    },
    { type: "p", text: "These changes can unfold over months or even years. They don't always mean death is days away. Your parent's doctor or a hospice nurse can help you understand where your parent is." },
    { type: "h2", text: "What is hospice care?" },
    { type: "p", text: "Hospice is care focused on comfort, not cure. A team of a doctor, nurses, aides, a social worker, a chaplain and volunteers comes to wherever your parent lives: at home, in assisted living or in a nursing home. They manage pain and symptoms, provide equipment and supplies, and support the family, including grief support after your parent dies." },
    { type: "h2", text: "When does a person with dementia qualify for hospice?" },
    { type: "p", text: "Under Medicare, a person qualifies for hospice when their hospice doctor and regular doctor certify a life expectancy of 6 months or less, and they choose comfort care instead of treatment to cure the illness." },
    { type: "p", text: "Because dementia progresses so unpredictably, hospices use specific guidelines. According to the Center to Advance Palliative Care, the Medicare guidelines for advanced dementia look for two things (the [American Academy of Family Physicians](https://www.aafp.org/afp/2019/0401/p456) describes the same two):" },
    {
      type: "ul",
      items: [
        "**Very advanced decline.** The person cannot dress, bathe or use the toilet without help, has bladder and bowel incontinence, speaks only a single intelligible word or less on an average day, and cannot walk without help.",
        "**At least one serious complication in the past year,** such as aspiration pneumonia, a kidney infection, a blood infection (septicemia), multiple deep pressure sores, repeated fevers after antibiotics, or eating so little that it can't sustain life.",
      ],
    },
    { type: "p", text: "You don't have to work this out yourself. Ask your parent's doctor for a hospice referral, or call a hospice directly and ask for an evaluation. It's free and doesn't commit you to anything. If your parent doesn't qualify yet, ask about **palliative care**, which offers comfort-focused support at any stage." },
    { type: "h2", text: "What Medicare covers for hospice" },
    { type: "p", text: "Medicare Part A covers hospice for people who qualify. According to [Medicare.gov](https://www.medicare.gov/coverage/hospice-care), your parent pays:" },
    {
      type: "table",
      head: ["What", "What your parent pays"],
      rows: [
        ["Hospice care from a Medicare-approved hospice", "Nothing"],
        ["Prescriptions for pain and symptom control", "Up to $5 each"],
        ["Inpatient respite care, so the family can rest", "5% of the Medicare-approved amount"],
        ["Room and board in a nursing home or assisted living", "Not covered by hospice"],
      ],
    },
    { type: "p", text: "Hospice is covered for two 90-day periods, then an unlimited number of 60-day periods, as long as the hospice doctor recertifies that your parent is still terminally ill. Your parent can also leave hospice at any time and come back later." },
    { type: "p", text: "If your parent lives in a nursing home, Medicaid or private funds still pay for room and board. Our guide on [how to pay for nursing home care](/blogs/guides/how-to-pay-for-nursing-home-care) explains the options." },
    { type: "h2", text: "How to comfort your parent in end-stage dementia" },
    { type: "p", text: "Even when words are gone, your parent can still feel comfort, touch and love." },
    {
      type: "ul",
      items: [
        "**Touch.** Hold their hand, stroke their hair, gently apply lotion.",
        "**Sound.** Play music they loved, read aloud, or simply talk to them in a calm voice.",
        "**Mouth care.** Keep lips and mouth moist with swabs or lip balm, especially when they eat and drink very little.",
        "**Positioning.** Turn and reposition regularly to prevent sores. The hospice team will show you how.",
        "**Food and drink.** Offer small amounts of soft foods and thickened drinks if they can swallow safely, but don't force it. As the body slows down, needing less food is natural. Ask the hospice team about swallowing safety.",
        "**Watch for pain.** Your parent may not be able to say they hurt. Grimacing, moaning, restlessness or pulling away can be signs of pain. Tell the hospice nurse.",
      ],
    },
    { type: "h2", text: "Decisions to make ahead of time" },
    { type: "p", text: "At this stage your parent can no longer make medical decisions, so it helps to have these in place:" },
    {
      type: "ul",
      items: [
        "A health care proxy and [power of attorney](/blogs/guides/power-of-attorney-for-elderly-parent)",
        "An advance directive or living will, if your parent made one",
        "A POLST or similar medical order, which you can complete with the doctor, covering choices like hospital transfers, feeding tubes and resuscitation",
      ],
    },
    { type: "p", text: "Talk with siblings early so everyone understands your parent's wishes and the plan." },
    { type: "h2", text: "Take care of yourself" },
    { type: "p", text: "This is one of the hardest stretches of caregiving. Many families feel grief long before the end, guilt at feeling relief, and deep exhaustion. All of it is normal." },
    {
      type: "ul",
      items: [
        "Use hospice respite care so you can rest for a few days.",
        "Accept the hospice social worker and chaplain's support.",
        "Let others take shifts. Our guide to [respite care](/blogs/guides/respite-care) has more options.",
        "Watch for the signs of [caregiver burnout](/blogs/guides/caregiver-burnout).",
        "Call the [Alzheimer's Association 24/7 Helpline](https://www.alz.org/help-support/resources/helpline) at 800-272-3900 any time you need to talk.",
      ],
    },
    { type: "p", text: "For the day-to-day care that comes before this stage, see our [10 tips for dementia caregivers](/blogs/guides/dementia-caregiver-tips)." },
    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "When is it time for hospice for someone with dementia?",
          a: "When the person can no longer walk, speak more than a word or two, or care for themselves, and has had serious complications like pneumonia, infections or major weight loss. A hospice evaluation can tell you if your parent qualifies.",
        },
        {
          q: "Does Medicare pay for hospice for dementia?",
          a: "Yes. Medicare Part A covers hospice care for people who qualify, at no cost for covered hospice services. It does not cover room and board in a nursing home.",
        },
        {
          q: "Can my parent get hospice at home?",
          a: "Yes. Most hospice care happens wherever the person lives, including at home, in assisted living or in a nursing home.",
        },
        {
          q: "What if my parent lives longer than 6 months on hospice?",
          a: "They can keep hospice care as long as the hospice doctor recertifies that they're still terminally ill.",
        },
        {
          q: "Is hospice the same as palliative care?",
          a: "No. Palliative care focuses on comfort at any stage of illness. Hospice is palliative care for the final months of life.",
        },
      ],
    },

    {
      type: "cta",
      title: "Keep everything the care team needs in one place",
      text: [
        "Hospice nurses, doctors and family members will all need the same information: medications, allergies, advance directives, the health care proxy, and contact numbers. Keep it together in the Parentkeeping Medical Binder by your parent's bed, so whoever is on shift has everything at hand.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not medical advice. Your parent's doctor and hospice team know their situation best, so lean on them for decisions about care and comfort.",
    },
  ],
};
