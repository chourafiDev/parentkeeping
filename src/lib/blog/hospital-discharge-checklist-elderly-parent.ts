import type { Post } from "./types";

// Hospital discharge was only mentioned in passing (Medicare home health, nursing home, medications). This guide covers the
// discharge itself: what to ask, the home, the first days, and the appeal. Payment details stay in those guides.
export const hospitalDischarge: Post = {
  slug: "hospital-discharge-checklist-elderly-parent",
  title: "Bringing an Elderly Parent Home From the Hospital: A Discharge Checklist",
  seo: {
    title: "Hospital Discharge Checklist for an Elderly Parent",
    description:
      "A hospital discharge checklist for an elderly parent: what to ask before you leave, getting the home ready, the first week, and how to appeal if it's too soon.",
  },
  category: "Getting started",
  tags: ["Hospital discharge", "Medicare", "Medications"],
  publishedAt: "2027-01-01",
  cover: {
    file: "hospital-discharge-checklist-elderly-parent.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter helping her elderly father through the front door with his walker as he comes home from the hospital",
    title: "Bringing an elderly parent home from the hospital",
  },
  sources: [
    "Your Discharge Planning Checklist, Medicare.gov",
    "Hospital Discharge Planning: A Guide for Families and Caregivers, Family Caregiver Alliance",
    "Fast appeals, Medicare.gov",
    "Inpatient or outpatient hospital status affects your costs, Medicare.gov",
    "Skilled nursing facility care, Medicare.gov",
    "Leaving the hospital: your discharge plan, MedlinePlus Medical Encyclopedia",
    "Getting your home ready after the hospital, MedlinePlus Medical Encyclopedia",
    "Delirium, MedlinePlus, National Library of Medicine",
  ],
  body: [
    {
      type: "p",
      text: "“Good news, your dad can go home today.” It's 11 a.m., you're at work, and nobody has told you who's going to change the dressing.",
    },
    {
      type: "p",
      text: "Before your parent leaves the hospital, make sure you have five things: written instructions, an updated medication list, the follow-up appointments, any equipment they need, and a phone number that someone answers at night. If one of those is missing, say so before you leave. If you think it isn't safe for them to go yet, you can ask for a review.",
    },
    {
      type: "toc",
      items: [
        { label: "On day one", to: "Start planning on the first day" },
        { label: "What to ask", to: "Questions to ask before discharge" },
        { label: "The checklist", to: "Hospital discharge checklist" },
        { label: "Getting the home ready", to: "Get the home ready" },
        { label: "The first week", to: "The first week at home" },
        { label: "If it feels too soon", to: "What if it's too soon to go home?" },
        { label: "If home isn't the answer yet", to: "If your parent can't go straight home" },
      ],
    },

    { type: "h2", text: "Start planning on the first day" },
    {
      type: "p",
      text: "Discharge can come with a few hours' notice, so don't wait for the news. The Family Caregiver Alliance suggests talking about it [as soon as possible after admission](https://www.caregiver.org/resource/hospital-discharge-planning-guide-families-and-caregivers/). Do these three things early:",
    },
    {
      type: "ol",
      items: [
        "**Find the discharge planner.** It may be a nurse, a social worker or a case manager. Get their name and direct number.",
        "**Ask to be listed as the family caregiver.** In most states, a law called the [CARE Act](https://www.caregiver.org/resource/hospital-discharge-planning-guide-families-and-caregivers/) requires hospitals to record the caregiver's name, tell them about the discharge, and show them how to do medical tasks at home.",
        "**Ask whether your parent is an inpatient.** With Medicare, someone can spend the night in a hospital bed and still be an outpatient “under observation.” It affects what they pay and whether Medicare covers a skilled nursing facility afterward. Medicare suggests [asking every day](https://www.medicare.gov/coverage/inpatient-hospital-care/inpatient-outpatient-status).",
      ],
    },
    {
      type: "p",
      text: "Bring your parent's medication list and a copy of their health care proxy, if they have one. If these aren't in one place yet, here's [how to make a medical binder](/blogs/guides/how-to-make-a-medical-binder).",
    },

    { type: "h2", text: "Questions to ask before discharge" },
    {
      type: "p",
      text: "Ask these while the nurse or planner is in the room, and write down the answers. Your parent may be tired or unwell, so don't rely on them to remember.",
    },
    {
      type: "table",
      head: ["About", "Ask"],
      rows: [
        ["The illness", "What happened, what was done, and what should we expect over the next two weeks?"],
        ["Warning signs", "What should worry us? When do we call you, and when do we call 911?"],
        ["Medications", "What's new, what's changed, and what should stop?"],
        ["Daily life", "Can they climb stairs, shower alone, drive or be left alone? What can they eat?"],
        ["Hands-on care", "Who will show me how to do this, and can I practice before we leave?"],
        ["Help at home", "Does a doctor need to order home health care? Has that been done?"],
        ["Equipment", "What do we need, who delivers it, and will it arrive before we do?"],
        ["Follow-up", "Which appointments are booked, and are any test results still to come?"],
        ["Contact", "Who do I call at 2 a.m. on a Sunday?"],
      ],
    },
    {
      type: "p",
      text: "Be honest about what you can't do. If you work full time, have a bad back or can't manage a wound dressing, [tell the staff before discharge](https://www.caregiver.org/resource/hospital-discharge-planning-guide-families-and-caregivers/). “I can't lift him, and nobody is home from 8 to 5” is useful information. They can only plan for it if they know.",
    },

    { type: "h2", text: "Hospital discharge checklist" },
    {
      type: "p",
      text: "Go through this on the day. Medicare has its own [discharge planning checklist](https://www.medicare.gov/publications/11376-your-discharge-planning-checklist.pdf) you can print, with space for notes.",
    },
    {
      type: "ul",
      items: [
        "**Written instructions** that you've read and understood, not just been handed",
        "**An updated medication list** that says what to take, what has changed and what to stop",
        "**New prescriptions filled,** or a plan to pick them up on the way home",
        "**Follow-up appointments** with dates, times, and how your parent will get there",
        "**A summary of the hospital stay** for their regular doctor",
        "**Equipment** at home or on its way, such as a walker, shower chair or commode",
        "**Home health care** ordered, with the agency's name and the date of the first visit",
        "**Practice** at any task you'll be doing, such as changing a bandage or helping them out of bed",
        "**Phone numbers** for daytime questions and for nights and weekends",
        "**Everything they came with:** glasses, hearing aids, dentures, phone, charger, clothes and keys",
      ],
    },
    {
      type: "p",
      text: "Before you go, repeat the plan back to the nurse in your own words. It's the quickest way to find out what you've misunderstood.",
    },

    { type: "h2", text: "Get the home ready" },
    {
      type: "p",
      text: "If you can, send someone ahead. MedlinePlus has a full list for [getting the home ready after the hospital](https://medlineplus.gov/ency/patientinstructions/000432.htm). These matter most:",
    },
    {
      type: "ul",
      items: [
        "**Put everything on one floor.** Set up the bed near a bathroom, or use a commode, so there are no stairs in the first days.",
        "**Clear the path.** Take up loose rugs, move cords and add night lights between the bed and the bathroom.",
        "**Make the bathroom safer.** Use a non-slip mat, a shower chair and proper grab bars. Towel racks can't hold a person's weight.",
        "**Put things within reach.** Water, phone, glasses, tissues and a lamp should be next to the bed or chair.",
        "**Stock up.** Get easy meals, plus any supplies on the list, such as gloves or dressings.",
      ],
    },
    {
      type: "p",
      text: "Our [home safety checklist](/blogs/guides/home-safety-checklist-for-seniors) goes through the rest of the house room by room. Save it for the following week if you need to.",
    },

    { type: "h2", text: "The first week at home" },
    {
      type: "table",
      head: ["When", "What to do"],
      rows: [
        ["The first day", "Put the new medication list on the fridge and take away anything that was stopped. Try the trip to the bathroom together."],
        ["The first night", "Have someone stay over if you can. Leave lights on and a phone within reach."],
        ["Days 2 and 3", "Call the home health agency if nobody has been in touch. Call the doctor's office to confirm the follow-up visit."],
        ["By the end of the week", "Ask the pharmacist to go through the full medication list. Write down what's harder than you expected."],
      ],
    },
    {
      type: "p",
      text: "**Take care with the medicines.** The bottles in the cabinet are from before the hospital, and the new list may not match them. Put the old bottles somewhere separate, and ask the pharmacist before restarting or throwing out anything. Here's how to [manage multiple medications](/blogs/guides/manage-multiple-medications).",
    },
    {
      type: "p",
      text: "**Watch for sudden confusion.** A hospital stay, an infection or a new medicine can cause [delirium](https://medlineplus.gov/delirium.html), which comes on over hours or days and can make a person restless or unusually sleepy. It's often treatable, but it needs attention. Call the doctor the same day, and don't assume it's dementia or just tiredness.",
    },
    {
      type: "p",
      text: "Follow the warning signs on the discharge sheet, and call the number on it when something doesn't seem right. Call 911 for trouble breathing, chest pain, signs of a stroke, a serious fall, or if you can't wake your parent. Here's [what to do right after a fall](/blogs/guides/elderly-parent-keeps-falling#what-to-do-right-after-a-fall).",
    },
    {
      type: "p",
      text: "You'll need help this week too. Ask one person to bring dinner and another to cover an afternoon. If a brother or sister is slow to step up, try [these scripts for asking siblings to help](/blogs/guides/siblings-not-helping-with-elderly-parents#what-to-say-to-a-sibling-who-isnt-helping).",
    },

    { type: "h2", text: "What if it's too soon to go home?" },
    {
      type: "p",
      text: "Say it clearly, and say why: “I don't think this is a safe discharge. He can't get to the bathroom alone, and there's nobody at home during the day.” Ask the planner to tell the doctor, and put it in writing in an email or a note.",
    },
    {
      type: "p",
      text: "If your parent has Medicare and was admitted as an inpatient, they also have a right to a [fast appeal](https://www.medicare.gov/providers-services/claims-appeals-complaints/appeals/fast-appeals). Here's how it works:",
    },
    {
      type: "ol",
      items: [
        "**Find the notice.** The hospital should give your parent an “Important Message from Medicare” within two days of admission. If you can't find it, ask for it.",
        "**Call the number on it** no later than the day your parent is due to be discharged. An independent reviewer, called a BFCC-QIO, will look at the case.",
        "**Stay put while they decide.** If you asked in time, your parent can stay in the hospital during the review without paying for the stay, apart from the usual deductible or coinsurance.",
        "**Get the answer.** The reviewer decides within one day of getting the information it needs. If the answer is no, charges can start after noon the following day.",
      ],
    },
    {
      type: "p",
      text: "You can also get the reviewer's number from 1-800-MEDICARE (1-800-633-4227). Rules can differ with a Medicare Advantage plan, so call the plan as well. If your parent has other insurance, ask the hospital's patient advocate how to appeal.",
    },

    { type: "h2", text: "If your parent can't go straight home" },
    {
      type: "p",
      text: "Some people need a few weeks of rehab or nursing care first. Medicare can cover a short stay in a skilled nursing facility, but usually only after [at least three days in a row as an inpatient](https://www.medicare.gov/coverage/skilled-nursing-facility-care). Time under observation doesn't count. Some Medicare Advantage plans waive that rule.",
    },
    {
      type: "p",
      text: "Ask for a list of places nearby, compare them on [Medicare's Care Compare](https://www.medicare.gov/care-compare/), and visit if you can. Our guide to [paying for nursing home care](/blogs/guides/how-to-pay-for-nursing-home-care) explains the costs, including what your parent pays from day 21.",
    },
    {
      type: "p",
      text: "If your parent is going home but needs a nurse or therapist, check [whether Medicare covers home health care](/blogs/guides/does-medicare-cover-home-health-care). It doesn't cover round-the-clock care or help with only bathing and meals, so you may need to arrange that separately.",
    },

    {
      type: "signup",
      magnet: "medication-list",
      title: "Start with the medication list",
      text: [
        "It's the page every doctor, nurse and pharmacist will ask for. Our free Medication List includes a master list, a weekly chart to initial, a changes log and two wallet cards. 9 pages, fillable PDF.",
      ],
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "Can a hospital discharge an elderly parent who has no one to care for them?",
          a: "The hospital should plan for what your parent needs after they leave, so tell the discharge planner right away if nobody can provide care at home. Ask what other options there are, such as rehab, home health care or a nursing facility. If your parent has Medicare and the discharge still goes ahead, you can ask for a fast appeal.",
        },
        {
          q: "Can I refuse to take my parent home from the hospital?",
          a: "You can tell the hospital that you aren't able to provide the care your parent needs. Say so as early as you can, and explain exactly what you can't do, so that staff can work on another plan. Avoid simply not turning up, because your parent could be left without a safe plan.",
        },
        {
          q: "How long does a Medicare discharge appeal take?",
          a: "The reviewer decides within one day of getting the information it needs. Family Caregiver Alliance says appeals are generally settled in two to three days. Asking for one is free.",
        },
        {
          q: "What should I bring to the hospital on discharge day?",
          a: "Bring loose, comfortable clothes, non-slip shoes, a coat, their walker or cane, a bag for belongings, a pen and your questions. Ask the nurse to show you the safest way to help them into the car.",
        },
        {
          q: "Does Medicare pay for a caregiver after a hospital stay?",
          a: "Not for personal care alone. Medicare can cover part-time nursing, therapy and some aide visits if your parent is homebound, needs skilled care, and a doctor orders it. See [our guide to Medicare home health care](/blogs/guides/does-medicare-cover-home-health-care).",
        },
      ],
    },

    {
      type: "cta",
      title: "Keep the hospital paperwork in one place",
      text: [
        "The Parentkeeping Medical Binder has a Hospital Stay section with a bag checklist, pages for notes during the stay, and the questions to ask before discharge. It also holds the medication list, doctors and appointments you'll need in the weeks after. It's a fillable PDF you can print as often as you like.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not medical or legal advice. Always follow the instructions from your parent's care team. In an emergency, call 911. Medicare rules can change, so check Medicare.gov or call 1-800-MEDICARE for your parent's situation.",
    },
  ],
};
