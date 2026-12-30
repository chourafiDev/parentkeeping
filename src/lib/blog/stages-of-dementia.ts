import type { Post } from "./types";

// Dementia group, with Dementia Distraction Techniques and 10 Tips for Dementia Caregivers.
// Stage lengths: Reisberg's Global Deterioration Scale via the Fisher Center (averages for Alzheimer's).
export const stagesOfDementia: Post = {
  slug: "stages-of-dementia",
  title: "The 7 Stages of Dementia: What to Expect and How to Help at Each Stage",
  seo: {
    title: "7 Stages of Dementia: Symptoms and What to Do at Each Stage",
    description:
      "A clear guide to the 7 stages of dementia, from mild forgetfulness to late-stage care: what each stage looks like, how long it may last, and what families can do at every step.",
  },
  category: "Dementia care",
  tags: ["Dementia", "Stages of dementia", "Planning ahead"],
  publishedAt: "2026-12-18",
  cover: {
    file: "stages-of-dementia.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter walking arm in arm with her elderly mother along an autumn park path, understanding the stages of dementia",
    title: "The 7 stages of dementia",
  },
  sources: [
    "Clinical Stages of Alzheimer's (Global Deterioration Scale, Dr. Barry Reisberg), Fisher Center for Alzheimer's Research Foundation",
    "24/7 Helpline, Alzheimer's Association",
  ],
  body: [
    { type: "p", text: "When a parent is diagnosed with dementia, one of the first questions families ask is: what happens next, and how long do we have? No one can give an exact timeline. But understanding the stages helps you plan ahead, know what's normal, and give the right kind of help at the right time." },
    { type: "p", text: "This guide walks through the 7 stages of dementia, what each one usually looks like, and what you can do at every step. It's part of our [complete guide to caring for elderly parents at home](/blogs/guides/caring-for-elderly-parents-at-home)." },
    {
      type: "image",
      file: "stages-of-dementia-map.webp",
      width: 1344,
      height: 914,
      alt: "Chart of the 7 stages of dementia grouped into four phases: before dementia (stages 1 to 3), early (stage 4, about 2 years), middle (stages 5 and 6, about 1.5 and 2.5 years) and late (stage 7, several years), with what families do at each phase",
      caption: "Global Deterioration Scale (Dr. Barry Reisberg), via the Fisher Center for Alzheimer's Research Foundation. Typical lengths are averages for Alzheimer's disease; every person differs.",
    },
    { type: "h2", text: "Where the 7 stages come from" },
    { type: "p", text: "The 7-stage model is the Global Deterioration Scale, developed by Dr. Barry Reisberg at NYU and published in 1982. According to the [Fisher Center for Alzheimer's Research Foundation](https://www.alzinfo.org/understand-alzheimers/clinical-stages-of-alzheimers/), stages 1 to 3 are pre-dementia stages, and stages 4 to 7 are when dementia progressively sets in." },
    { type: "p", text: "The scale was built around Alzheimer's disease, the most common type of dementia. Other types, such as vascular or Lewy body dementia, can follow a different path. The time ranges below are averages, and every person is different. Doctors often simplify the same journey into three stages: early (mild), middle (moderate) and late (severe)." },
    { type: "h2", text: "Stage 1: No decline" },
    { type: "p", text: "Your parent has no memory problems or other symptoms. Life is normal." },
    { type: "p", text: "**How to help:** Encourage the habits that support brain health: physical activity, social contact, good sleep, and managing blood pressure and diabetes." },
    { type: "h2", text: "Stage 2: Very mild decline" },
    { type: "p", text: "Your parent notices small lapses, such as forgetting names or where they put their keys, but others don't notice. This is often normal aging. The Fisher Center notes this stage can last around 15 years in otherwise healthy people." },
    { type: "p", text: "**How to help:** Reassure them. If they're worried, a check-up can rule out other causes, like vitamin deficiencies, thyroid problems or medication side effects." },
    { type: "h2", text: "Stage 3: Mild cognitive impairment" },
    { type: "p", text: "Now family and close friends start to notice: repeated questions, trouble planning, losing track at work, getting lost on an unfamiliar route. This stage lasts around 7 years on average, and not everyone with mild cognitive impairment goes on to develop dementia." },
    { type: "p", text: "**How to help:**" },
    {
      type: "ul",
      items: [
        "Book a doctor's visit and go along. Write down what you've noticed, with dates.",
        "Start legal planning while your parent can make every decision: a [power of attorney](/blogs/guides/power-of-attorney-for-elderly-parent), a health care proxy and a will.",
        "Keep life active and social.",
      ],
    },
    { type: "h2", text: "Stage 4: Mild dementia (early stage)" },
    { type: "p", text: "This is usually when dementia is diagnosed. Your parent has trouble with complex tasks like paying bills, shopping or planning a meal. They may forget recent events and pull away from challenging situations, sometimes denying anything is wrong. The Fisher Center puts the average at about 2 years." },
    { type: "p", text: "**How to help:**" },
    {
      type: "ul",
      items: [
        "Quietly take over bills and finances, or set up automatic payments.",
        "Simplify the day with a steady routine.",
        "Have the driving conversation, with the doctor's help if needed.",
        "Talk with your parent about their wishes for future care while they can still tell you.",
      ],
    },
    { type: "h2", text: "Stage 5: Moderate dementia (middle stage)" },
    { type: "p", text: "Your parent now needs help with daily life. They may need help choosing clothes for the weather, can't reliably recall their address or phone number, and may be confused about the date. They usually still know close family and can eat and use the toilet on their own. This stage averages about 1.5 years." },
    { type: "p", text: "**How to help:**" },
    {
      type: "ul",
      items: [
        "Lay out clothes and give one step at a time.",
        "Make the home safe. Our [home safety checklist for seniors](/blogs/guides/home-safety-checklist-for-seniors#extra-steps-for-a-parent-with-dementia) has a dementia section.",
        "Start regular outside help, such as adult day programs or in-home care, and book [respite care](/blogs/guides/respite-care) for yourself.",
        "Use the techniques in our [10 tips for dementia caregivers](/blogs/guides/dementia-caregiver-tips).",
      ],
    },
    { type: "h2", text: "Stage 6: Moderately severe dementia (middle to late stage)" },
    { type: "p", text: "Your parent needs help with dressing, bathing and toileting, and may lose bladder or bowel control. They may mix up family members' names or faces, and behavior changes are common: agitation, suspicion, wandering, or restlessness in the late afternoon and evening. This stage averages about 2.5 years." },
    { type: "p", text: "**How to help:**" },
    {
      type: "ul",
      items: [
        "Plan for wandering: door alarms, a medical ID bracelet, and a recent photo on hand.",
        "Respond to the feeling, not the facts. Our guide to [dementia distraction techniques](/blogs/guides/dementia-distraction-techniques) shows how.",
        "Expect care needs to grow toward full-time. Compare options with our guide to [in-home care vs assisted living](/blogs/guides/in-home-care-vs-assisted-living), and look at memory care.",
        "Watch your own health. This is when [caregiver burnout](/blogs/guides/caregiver-burnout) is most common.",
      ],
    },
    { type: "h2", text: "Stage 7: Severe dementia (late stage)" },
    { type: "p", text: "In the final stage, your parent needs care around the clock. Speech shrinks to a few words, and over time they lose the ability to walk, sit up, smile and hold up their head. Swallowing may become difficult. The Fisher Center estimates this stage can last several years." },
    { type: "p", text: "**How to help:**" },
    {
      type: "ul",
      items: [
        "Focus on comfort: gentle touch, familiar music, soft voices, clean and comfortable skin.",
        "Ask about safe eating and drinking, as swallowing changes raise the risk of choking and pneumonia.",
        "Arrange [24-hour care](/blogs/guides/24-hour-care-at-home) at home or in a care facility. Our guide on [how to pay for nursing home care](/blogs/guides/how-to-pay-for-nursing-home-care) explains what Medicare and Medicaid cover.",
        "Ask the doctor about [hospice for dementia](/blogs/guides/end-stage-dementia-hospice). Hospice teams focus on comfort and support the whole family, at home or in a facility.",
      ],
    },
    { type: "h2", text: "Living with uncertainty" },
    { type: "p", text: "It's natural to want a clear timeline, but dementia rarely follows one. Some people stay in one stage for years; others move faster, especially [after an illness](/blogs/guides/uti-in-elderly) or hospital stay. Stages can also overlap. Use them as a guide to plan ahead, not a countdown." },
    { type: "p", text: "You don't have to face any stage alone. The [Alzheimer's Association 24/7 Helpline](https://www.alz.org/help-support/resources/helpline) (800-272-3900) offers free, confidential support any time." },
    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "What are the 7 stages of dementia?",
          a: "No decline, very mild decline, mild cognitive impairment, mild dementia, moderate dementia, moderately severe dementia, and severe dementia. They come from Dr. Barry Reisberg's Global Deterioration Scale.",
        },
        {
          q: "How long does each stage of dementia last?",
          a: "It varies widely. For Alzheimer's, Reisberg's estimates are about 2 years for mild dementia, 1.5 years for moderate, 2.5 years for moderately severe, and several years for severe dementia.",
        },
        {
          q: "What stage of dementia needs 24-hour care?",
          a: "Usually late stage 6 and stage 7, when your parent needs help with all daily care and can't be left alone safely.",
        },
        {
          q: "What are signs that dementia is in its final stage?",
          a: "Very little speech, inability to walk or sit up without help, difficulty swallowing, and needing help with every daily task. A doctor or hospice team can tell you more about your parent's situation.",
        },
        {
          q: "Do all types of dementia follow the 7 stages?",
          a: "Not exactly. The scale was designed for Alzheimer's. Vascular, Lewy body and frontotemporal dementia can progress differently, so ask your parent's doctor what to expect.",
        },
      ],
    },

    {
      type: "cta",
      title: "Track the changes in one place",
      text: [
        "Each stage brings new symptoms, medications and decisions, and doctors need to know what's changed. Note new behaviors, falls, sleep changes and side effects with dates, and keep medication lists, legal documents and care plans in the Parentkeeping Medical Binder. It makes every appointment easier and helps anyone who steps in to care.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    { type: "signup", magnet: "medication-list" },
    {
      type: "small",
      text: "General information only, not medical advice. Dementia progresses differently for every person, so ask your parent's doctor what to expect and when.",
    },
  ],
};
