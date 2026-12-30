import type { Post } from "./types";

// Cluster post 14, daily care and health group with Dementia Distraction Techniques.
// Long-term target: "dementia care at home". Recheck the Alzheimer's Facts and Figures numbers each spring.
export const dementiaCaregiverTips: Post = {
  slug: "dementia-caregiver-tips",
  title: "10 Tips for Dementia Caregivers: Caring for a Parent With Dementia at Home",
  seo: {
    title: "10 Tips for Dementia Caregivers (With a Daily Routine)",
    description:
      "Caring for a parent with dementia at home? These 10 practical tips cover routines, communication, bathing, sundowning, safety and caring for yourself, with a sample daily schedule.",
  },
  category: "Dementia care",
  tags: ["Dementia", "Daily routine", "Caregiver support"],
  publishedAt: "2026-12-15",
  cover: {
    file: "dementia-caregiver-tips.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter helping her elderly mother with dementia fold laundry together at the kitchen table, a calm daily routine for dementia caregivers",
    title: "10 tips for dementia caregivers",
  },
  sources: [
    "2026 Alzheimer's Disease Facts and Figures report, Alzheimer's Association, 21 April 2026",
    "24/7 Helpline, Alzheimer's Association",
  ],
  body: [
    { type: "p", text: "Some days Mom knows exactly who you are. Other days she asks when her own mother is coming to visit. Caring for a parent with dementia means learning a new way to talk, plan and keep your patience, often while you're grieving the parent you used to know." },
    { type: "p", text: "You're far from alone. The [Alzheimer's Association reports](https://www.alz.org/news/2026/facts-figures-report-brain-health) that nearly 13 million family members and friends provided more than 19 billion hours of unpaid care last year. These 10 tips come from what works for families day to day, and they're part of our [complete guide to caring for elderly parents at home](/blogs/guides/caring-for-elderly-parents-at-home). Not sure what's coming next? See the [7 stages of dementia](/blogs/guides/stages-of-dementia)." },
    { type: "h2", text: "1. Build a steady daily routine" },
    { type: "p", text: "Routine is the most powerful tool you have. When meals, bathing, walks and bedtime happen at about the same time each day, your parent doesn't have to remember what comes next. That lowers anxiety and resistance. Keep the order the same even when the exact times slip. See the [sample daily routine](#a-sample-daily-routine) below." },
    { type: "h2", text: "2. Keep communication simple" },
    {
      type: "ul",
      items: [
        "Approach from the front, make eye contact, and say their name.",
        "Use short sentences with one idea each.",
        "Ask one question at a time, and offer two choices instead of open questions: “Tea or juice?” not “What would you like?”",
        "Give them time to answer. Silence is fine.",
        "Your tone and face say more than your words. Stay calm and warm.",
      ],
    },
    { type: "h2", text: "3. Don't argue or correct. Redirect." },
    { type: "p", text: "If Dad insists he has to get to work, telling him he retired 20 years ago usually upsets him more. Respond to the feeling instead: “You've always worked so hard. Let's have a coffee first.” Then gently move to something else. Our guide to [dementia distraction techniques](/blogs/guides/dementia-distraction-techniques) has many more ideas that work." },
    { type: "h2", text: "4. Break tasks into small steps" },
    { type: "p", text: "“Get dressed” is a dozen steps. Hand over one item at a time, in order, and let your parent do every part they still can. Doing things for them is faster, but doing things with them protects their dignity and the skills they still have." },
    { type: "h2", text: "5. Make bathing and dressing easier" },
    { type: "p", text: "Bathing is often the hardest part of the day. Warm the bathroom first, keep your parent covered with a towel for privacy, and use a shower chair and hand-held shower. If daily showers are a battle, a sponge bath on some days is fine. For dressing, lay out a simple outfit in the order it goes on, and choose elastic waists and slip-on shoes." },
    { type: "h2", text: "6. Plan around sundowning" },
    { type: "p", text: "Many people with dementia get more confused, restless or upset in the late afternoon and evening. This is often called sundowning. To ease it:" },
    {
      type: "ul",
      items: [
        "Schedule appointments, bathing and outings for the morning.",
        "Open curtains and keep the house bright in the late afternoon.",
        "Limit caffeine and sugar later in the day, and keep naps short.",
        "Make evenings calm: quiet music, a familiar TV show, a simple task like folding towels.",
      ],
    },
    { type: "h2", text: "7. Keep meals simple and watch hydration" },
    { type: "p", text: "People with dementia can forget to eat or drink, or forget they just did. Serve meals at set times, one or two foods at a time, and try finger foods if utensils get hard. Offer water, juice or soup through the day. Tell their doctor about weight loss or trouble swallowing. Low fluids raise the risk of a [UTI in elderly adults](/blogs/guides/uti-in-elderly)." },
    { type: "h2", text: "8. Make the home safe, and plan for wandering" },
    { type: "p", text: "Lock away medicines, cleaning products, sharp tools and car keys. Add night lights, remove tripping hazards, and consider stove knob covers. If your parent might wander, add door alarms or chimes and have them wear a medical ID bracelet with your phone number. Our [home safety checklist for seniors](/blogs/guides/home-safety-checklist-for-seniors) walks you through every room, with a [dementia section](/blogs/guides/home-safety-checklist-for-seniors#extra-steps-for-a-parent-with-dementia)." },
    { type: "h2", text: "9. Take charge of medications" },
    { type: "p", text: "As dementia progresses, your parent will need help taking the right pills at the right time. Keep one up-to-date medication list, use a locked or supervised weekly pill organizer, and hand over each dose yourself. Bring the list to every appointment. Our guide to [managing multiple medications](/blogs/guides/manage-multiple-medications) shows how to set this up." },
    { type: "h2", text: "10. Take care of yourself" },
    { type: "p", text: "Dementia care is a marathon, and caregivers who never rest burn out. Build breaks into the week, not just into emergencies:" },
    {
      type: "ul",
      items: [
        "Line up regular [respite care](/blogs/guides/respite-care), even a few hours a week.",
        "Join a dementia caregiver support group, in person or online.",
        "Call the [Alzheimer's Association 24/7 Helpline](https://www.alz.org/help-support/resources/helpline) at 800-272-3900 for free, confidential advice any time, day or night.",
        "Know the warning signs of [caregiver burnout](/blogs/guides/caregiver-burnout), and act early.",
      ],
    },
    { type: "h2", text: "A sample daily routine" },
    { type: "p", text: "Adapt this to your parent's own habits. What matters is that the order stays the same." },
    {
      type: "table",
      head: ["Time", "Activity"],
      rows: [
        ["8:00", "Wake up, toilet, wash, get dressed"],
        ["8:30", "Breakfast and morning medications"],
        ["9:30", "Outing, walk or appointment (mornings are usually best)"],
        ["11:00", "Simple activity: folding laundry, sorting photos, gardening"],
        ["12:30", "Lunch and a drink"],
        ["1:30", "Short rest"],
        ["2:30", "Music, a familiar show, or a visit from a friend"],
        ["4:00", "Snack and a drink, curtains open, lights on"],
        ["5:30", "Dinner and evening medications"],
        ["7:00", "Quiet time: calm music, a photo album, warm drink without caffeine"],
        ["8:30", "Bedtime routine: toilet, wash, night lights on"],
      ],
    },
    { type: "h2", text: "Plan ahead while you can" },
    { type: "p", text: "In the early stages, your parent can still make decisions. Use that time to set up a [power of attorney](/blogs/guides/power-of-attorney-for-elderly-parent) and health care proxy, and talk about their wishes for later care. As needs grow, compare options like more help at home or memory care. Our guide to [in-home care vs assisted living](/blogs/guides/in-home-care-vs-assisted-living) can help, and our guide to [end-stage dementia and hospice](/blogs/guides/end-stage-dementia-hospice) covers the last stage." },
    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "What is the most important tip for dementia caregivers?",
          a: "Keep a steady routine. Predictable days reduce confusion, anxiety and resistance more than almost anything else.",
        },
        {
          q: "How do I handle my parent asking the same question over and over?",
          a: "Answer calmly each time, as if it's the first. If it continues, redirect to an activity, or write the answer on a card they can look at.",
        },
        {
          q: "When should a person with dementia stop living alone?",
          a: "When they can't manage safety on their own: leaving the stove on, wandering, missing medications, or not eating. See our [10 signs your elderly parent needs help](/blogs/guides/signs-elderly-parent-needs-help).",
        },
        {
          q: "Where can dementia caregivers get support?",
          a: "Your local Alzheimer's Association chapter, caregiver support groups, your Area Agency on Aging, and the 24/7 Helpline at 800-272-3900.",
        },
      ],
    },

    {
      type: "cta",
      title: "Keep a record for the doctor",
      text: [
        "Changes in dementia can be slow, and appointments are short. Note new behaviors, sleep problems, falls, eating changes and medication side effects, with dates. The Parentkeeping Medical Binder gives you one place for medications, doctors, symptoms and legal documents, so you walk into every appointment prepared and any helper can step in.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    { type: "signup", magnet: "medication-list" },
    {
      type: "small",
      text: "General information only, not medical advice. Every person with dementia is different, so check with the doctors and professionals involved in your parent's care.",
    },
  ],
};
