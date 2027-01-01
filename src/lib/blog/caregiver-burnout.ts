import type { Post } from "./types";

// Quotes AARP/NAC "Caregiving in the U.S. 2025" and 2026 respite figures (VA caregiver program 30 days,
// GUIDE $2,500). Recheck when AARP publishes its next survey.
export const caregiverBurnout: Post = {
  slug: "caregiver-burnout",
  title: "Caregiver Burnout: Signs, Symptoms and How to Recover",
  seo: {
    title: "Caregiver Burnout: Signs, Symptoms and How to Recover",
    description:
      "The signs of caregiver burnout, why it builds, and 9 practical ways to recover while you keep caring for Mom or Dad. Includes a free 2-minute self-check.",
  },
  category: "You",
  tags: ["Burnout", "Respite care", "Sharing the work"],
  publishedAt: "2026-12-07",
  updatedAt: "2026-12-30",
  cover: {
    file: "caregiver-burnout-signs-symptoms-recovery.webp",
    width: 2000,
    height: 1125,
    alt: "Tired adult daughter resting at the kitchen table with a cup of tea after caring for her mother, a sign of caregiver burnout",
    title: "Caregiver burnout: signs, symptoms and how to recover",
  },
  sources: [
    "Caregiver Burnout, Cleveland Clinic",
    "Caregiving in the U.S. 2025, AARP and NAC",
    "When siblings become caregivers, Knowable Magazine",
    "National Respite Locator, ARCH",
    "Respite Care, US Department of Veterans Affairs",
    "VA Caregiver Support Program benefits, US Department of Veterans Affairs",
    "9 Steps to Respite Care for Dementia Caregivers, ARCH",
    "GUIDE Model, CMS",
  ],
  body: [
    {
      type: "p",
      text: "Caregiver burnout is the physical, emotional and mental exhaustion that builds when you care for someone for a long time with too little rest or help (Cleveland Clinic). It's not a personal failing. It's what happens when a job built for several people lands on one.",
    },
    {
      type: "p",
      text: "It's also very common. Nearly two-thirds of family caregivers report moderate to high emotional stress, 1 in 5 rate their own health as fair or poor, and nearly 1 in 4 give 40 or more hours of care a week ([AARP and the National Alliance for Caregiving, 2025](https://www.aarp.org/caregiving/basics/caregiving-in-us-survey-2025.html)).",
    },
    { type: "p", text: "This guide covers the signs to watch for, why burnout builds, and nine practical ways to recover while you keep caring for Mom or Dad." },
    {
      type: "cta",
      title: "Not sure where you are?",
      text: ["Take our free 2-minute Caregiver Burnout Quiz. It's scored privately in your browser, and nothing you answer is saved."],
      button: { label: "Take the Burnout Quiz", href: "/pages/caregiver-burnout-quiz" },
    },

    { type: "h2", text: "What is caregiver burnout?" },
    { type: "p", text: "Stress is feeling stretched. Burnout is what comes after stress has gone on too long: you're running on empty, and rest no longer refills the tank." },
    {
      type: "p",
      text: "The Cleveland Clinic describes it as exhaustion that can come with a change in attitude, from positive and caring to negative and unconcerned. That shift is the clearest difference. A stressed caregiver still cares intensely. A burned-out caregiver often feels numb, resentful or simply done, and then feels guilty for feeling that way.",
    },

    { type: "h2", text: "Signs and symptoms of caregiver burnout" },
    { type: "p", text: "The signs look a lot like stress and depression, and they creep in slowly. Most caregivers notice them in hindsight. Watch for these." },
    { type: "h3", text: "In your body" },
    {
      type: "ul",
      items: [
        "Tiredness that a full night's sleep doesn't fix",
        "Trouble falling or staying asleep, often with your mind running through tomorrow's list",
        "Getting sick more often, headaches, stomach trouble or new aches",
        "Eating much more or much less than usual",
      ],
    },
    { type: "h3", text: "In your feelings" },
    {
      type: "ul",
      items: [
        "Irritability, snapping at people you love, then guilt",
        "Feeling hopeless, numb or detached",
        "Resentment toward your parent, your siblings or both",
        "Dread when the phone rings",
      ],
    },
    { type: "h3", text: "In how you live" },
    {
      type: "ul",
      items: [
        "Pulling away from friends and things you used to enjoy",
        "Skipping your own doctor's appointments",
        "Using alcohol, food or scrolling to get through the evening",
        "Feeling that nothing you do is ever enough",
      ],
    },
    {
      type: "p",
      text: "**What is the most common sign?** Exhaustion that rest doesn't fix, together with pulling away from other people. If you recognize both, take it seriously.",
    },

    { type: "h2", text: "How caregiver burnout builds" },
    { type: "p", text: "There are no official medical stages of caregiver burnout. But many caregivers describe it building in a similar way:" },
    {
      type: "ol",
      items: [
        "**All in.** You take on more and more, often with energy and pride. Saying yes feels easy.",
        "**Stretched.** Tiredness sets in. Your own needs start slipping, and small things feel bigger.",
        "**Running on empty.** Rest stops helping. Irritability, resentment and guilt take turns.",
        "**Burned out.** You feel numb or hopeless, your health suffers, and caring starts to feel impossible.",
      ],
    },
    { type: "p", text: "The earlier you act, the easier it is to turn around. If you're at step 2 or 3, this is the time." },

    { type: "h2", text: "Burnout, stress, compassion fatigue or depression?" },
    {
      type: "table",
      head: ["", "What it feels like", "What usually helps"],
      rows: [
        ["Caregiver stress", "Stretched and busy, but still engaged", "Rest, help with tasks"],
        ["Caregiver burnout", "Exhausted and detached; rest doesn't refill you", "Real time off, shared work, support"],
        ["Compassion fatigue", "Worn down by witnessing someone's suffering; harder to feel empathy", "Support, boundaries, talking it through"],
        ["Depression", "Low mood or loss of interest most days for two weeks or more", "A doctor or mental health professional"],
      ],
      note: "They overlap. Burnout can lead to depression, so if low mood lasts, see your doctor.",
    },

    { type: "h2", text: "Why caregiver burnout happens" },
    { type: "p", text: "Burnout isn't caused by caring too much. It's caused by caring alone, without limits, for too long. The most common causes:" },
    {
      type: "ul",
      items: [
        "**Doing it alone.** In a survey of more than 3,300 family caregivers, 43% said their siblings gave no help (Knowable Magazine). The work and the resentment pile up together. [Mixing family and paid care](/blogs/guides/24-hour-care-at-home#the-4-ways-to-set-up-24-hour-care-at-home) can spread it.",
        "**Carrying it all in your head.** Every pill, appointment, refill date and form. This invisible work never switches off, even when you're not “on duty”.",
        "**No clear end.** One-third of caregivers have been caring for five years or more (AARP 2025).",
        "**Money worries.** Nearly half of caregivers have had at least one major financial impact, and they spend about $7,200 a year of their own money on care on average (AARP 2025).",
        "**Role reversal and grief.** Caring for the parent who used to care for you is hard in ways no checklist captures, and harder still with [a parent who refuses help](/blogs/guides/elderly-parent-refuses-help).",
        "**Squeezed from both sides.** 29% of caregivers are also raising children (AARP 2025).",
      ],
    },

    { type: "h2", text: "9 ways to recover while you keep caring" },
    { type: "p", text: "You probably can't stop caring for Mom or Dad. You can change how the care is carried." },
    { type: "h3", text: "1. Name it" },
    {
      type: "p",
      text: "Saying “I'm burned out” out loud, to yourself and to one other person, is the first step. Our [Burnout Quiz](/pages/caregiver-burnout-quiz) can help you put words to it.",
    },
    { type: "h3", text: "2. Get it out of your head" },
    {
      type: "p",
      text: "Write down everything you hold: medications, doctors, appointments, insurance, where the important papers are, the neighbor with a key. Once it's on paper, you don't have to keep it all in your head, and someone else can pick it up. Start with our free [Medication List](/pages/free-medication-list).",
    },
    { type: "signup", magnet: "medication-list" },
    { type: "h3", text: "3. Hand off specific jobs, not “let me know”" },
    {
      type: "p",
      text: "“Let me know if you need anything” puts the work back on you. Name the job: “Can you take Dad's pharmacy refills every month?” A named job with a date gets done far more often than a general offer.",
    },
    { type: "h3", text: "4. Hold one family meeting" },
    {
      type: "p",
      text: "Put every job and every cost on the table, and split them out loud: who takes which job, who pays what, and how you'll count time as well as money. Siblings who live far away can take the phone and paperwork jobs. If you've asked and nothing changes, here's [what to say when siblings won't help](/blogs/guides/siblings-not-helping-with-elderly-parents).",
    },
    { type: "h3", text: "5. Book real time off" },
    {
      type: "p",
      text: "[Respite care](/blogs/guides/respite-care) means someone else takes over for a few hours, a day or a week. Your local Area Agency on Aging knows what's available and how to pay for it; find it through the Eldercare Locator at 1-800-677-1116. The ARCH National Respite Locator lists respite programs by state. If your parent is a veteran enrolled in VA health care, the VA may cover respite at home or in a nursing home if they meet the clinical need and it's available locally ([VA](https://www.va.gov/geriatrics/pages/Respite_Care.asp)). Primary family caregivers in the VA's comprehensive family caregiver program get at least 30 days of respite a year ([VA Caregiver Support](https://www.caregiver.va.gov/support/support_benefits.asp)). If your parent has dementia and Original Medicare, ask their doctor about the GUIDE program, which can cover up to $2,500 a year of respite (CMS).",
    },
    { type: "h3", text: "6. Protect three basics" },
    {
      type: "p",
      text: "Sleep, meals and one daily walk or stretch. Not a wellness overhaul, just three things you don't skip. Burnout makes everything else harder when these go.",
    },
    { type: "h3", text: "7. Keep your own appointments" },
    {
      type: "p",
      text: "Tell your doctor you're a caregiver and how you've been feeling. Ongoing stress affects sleep, blood pressure and mood, and your doctor can check for depression.",
    },
    { type: "h3", text: "8. Find your people" },
    {
      type: "p",
      text: "A caregiver support group (in person or online) puts you with people who get it without explanation. A counselor can help with guilt, grief and resentment. If your parent has dementia, the Alzheimer's Association's free 24/7 Helpline is at 800-272-3900, and our [dementia caregiver tips](/blogs/guides/dementia-caregiver-tips) can make the days easier.",
    },
    { type: "h3", text: "9. Lower the bar on purpose" },
    {
      type: "p",
      text: "The house doesn't need to be spotless. Not every visit needs a home-cooked meal. Pick the few things that truly matter for Mom's care and let the rest be good enough.",
    },

    { type: "h2", text: "Spouse caregiver burnout" },
    {
      type: "p",
      text: "Caring for a husband or wife brings its own weight: you lose your partner's help at home just as the work grows, and you may be older and less healthy yourself. If your parent is caring for your other parent, watch for these signs in them too, and offer specific help, such as one regular day a week when you take over.",
    },

    { type: "h2", text: "When to get help right away" },
    {
      type: "p",
      text: "The Cleveland Clinic advises reaching out immediately if burnout makes you feel resentment toward the person you care for, or you feel you might hurt them. Call your doctor, a counselor or a trusted person today.",
    },
    {
      type: "p",
      text: "**If you're in crisis or thinking about harming yourself, call or text 988** (Suicide & Crisis Lifeline, US), or call 911. In the UK and Ireland, call Samaritans on 116 123. Elsewhere, find a line at [findahelpline.com](https://findahelpline.com).",
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "What is a common sign of caregiver burnout?",
          a: "Exhaustion that rest doesn't fix, together with pulling away from friends and things you used to enjoy. Irritability, resentment and getting sick more often are also common.",
        },
        {
          q: "What are the stages of caregiver burnout?",
          a: "There are no official stages, but many caregivers describe four: all in, stretched, running on empty and burned out. The earlier you act, the easier recovery is.",
        },
        {
          q: "What is one way to prevent caregiver burnout?",
          a: "Share the work before you're exhausted. Write down every job your parent's care involves and hand specific jobs to named people, with dates.",
        },
        {
          q: "How long does it take to recover from caregiver burnout?",
          a: "It varies. Recovery usually starts when something changes in how the care is carried: real time off, shared jobs, or support for you. If you still feel low after a few weeks of changes, see your doctor.",
        },
        {
          q: "Is caregiver burnout the same as depression?",
          a: "No, but they share signs and burnout can lead to depression. If low mood or loss of interest lasts most days for two weeks or more, talk to a doctor.",
        },
        {
          q: "What's the difference between caregiver burnout and compassion fatigue?",
          a: "Burnout comes from the load of the work: too much, for too long, with too little help. Compassion fatigue comes from witnessing someone's suffering and makes it harder to feel empathy. Many family caregivers feel both.",
        },
        {
          q: "Who can I call for help with caregiver burnout?",
          a: "Your own doctor, your local Area Agency on Aging (Eldercare Locator, 1-800-677-1116) for respite and support, and the Alzheimer's Association Helpline (800-272-3900) if your parent has dementia. In a crisis, call or text 988.",
        },
      ],
    },

    {
      type: "cta",
      title: "Start with a 2-minute check-in.",
      text: ["Take the free Caregiver Burnout Quiz and get practical next steps for your result."],
      button: { label: "Take the Burnout Quiz", href: "/pages/caregiver-burnout-quiz" },
    },
    {
      type: "cta",
      title: "Then share the load.",
      text: [
        "The Parentkeeping Family Care System puts Mom or Dad's care in one binder and one shared Google Sheet, with a job board, a cost tracker that shows each sibling's share, and a Family Meeting Kit for the first conversation. One price, no app, no subscription.",
      ],
      button: { label: "See the Family Care System", href: "/products/family-care-system" },
    },
    {
      type: "small",
      text: "General information only, not medical or mental health advice. If you're worried about how you're feeling, talk to your doctor or a mental health professional.",
    },
  ],
};
