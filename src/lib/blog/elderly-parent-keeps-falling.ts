import type { Post } from "./types";

// The fall itself: what to do right after, why it keeps happening and what to ask the doctor. Room-by-room fixes stay in
// home-safety-checklist-for-seniors. Chart figures: CDC MMWR 72(35), Table 1 (BRFSS 2020).
export const parentKeepsFalling: Post = {
  slug: "elderly-parent-keeps-falling",
  title: "Elderly Parent Keeps Falling? What to Do After a Fall and How to Prevent the Next One",
  seo: {
    title: "Elderly Parent Keeps Falling? What to Do Next",
    description:
      "What to do right after an elderly parent falls, when to call 911, the common causes of repeated falls, what to ask the doctor, and how to prevent the next one.",
  },
  category: "Health",
  tags: ["Falls", "Fall prevention", "Home safety"],
  publishedAt: "2027-01-01",
  cover: {
    file: "elderly-parent-keeps-falling.webp",
    width: 2000,
    height: 1125,
    alt: "Adult son standing beside his elderly mother as she practices a balance exercise, holding the back of a sturdy chair",
    title: "Helping an elderly parent who keeps falling",
  },
  sources: [
    "Facts About Older Adult Falls, CDC",
    "Nonfatal and Fatal Falls Among Adults Aged 65 and Older, United States, 2020–2021, CDC MMWR",
    "Information for Caregivers, Still Going Strong, CDC",
    "Preventing Falls and Hip Fractures, CDC",
    "Falls and Fractures in Older Adults: Causes and Prevention, National Institute on Aging",
    "Head injury: first aid, MedlinePlus Medical Encyclopedia",
    "In Case of a Fall: Falls Preparedness and Follow Up, NYC Health Department",
    "Physical therapy services, Medicare.gov",
  ],
  body: [
    {
      type: "p",
      text: "“I just lost my balance. Don't make a fuss.” Then you notice the bruise on her arm, and she mentions it's the third time this month.",
    },
    {
      type: "p",
      text: "If your parent has just fallen, don't pull them up. Check for injuries first, and call 911 if they're badly hurt, can't get up, or show any danger sign after hitting their head. If they keep falling, book a doctor's visit even if they feel fine. Repeated falls usually have causes, and many of those can be treated or fixed.",
    },
    {
      type: "toc",
      items: [
        { label: "Right after a fall", to: "What to do right after a fall" },
        { label: "When to call 911", to: "When to call 911 after a fall" },
        { label: "How common falls are", to: "How common are falls?" },
        { label: "Why it keeps happening", to: "Why does my elderly parent keep falling?" },
        { label: "What to ask the doctor", to: "What to tell and ask the doctor" },
        { label: "Preventing the next fall", to: "How to prevent the next fall" },
        { label: "Living alone", to: "If your parent lives alone" },
      ],
    },

    { type: "h2", text: "What to do right after a fall" },
    {
      type: "p",
      text: "Your first instinct is to lift them. Wait. Getting up too fast, or the wrong way, [can make an injury worse](https://www.nia.nih.gov/health/falls-and-falls-prevention/falls-and-fractures-older-adults-causes-and-prevention).",
    },
    {
      type: "image",
      file: "what-to-do-after-a-fall-chart.webp",
      width: 1680,
      height: 1913,
      alt: "Flowchart of what to do when a parent falls: keep them still and check for injuries, then call 911 for serious signs, see a doctor right away if they hit their head, or help them up slowly with a sturdy chair if there's no injury",
      caption: "Based on advice from the National Institute on Aging, the CDC and MedlinePlus. If you aren't sure, call 911.",
    },
    {
      type: "p",
      text: "If they aren't hurt and feel able to get up, the National Institute on Aging suggests these steps. Let your parent do the work while you steady the chair:",
    },
    {
      type: "ol",
      items: [
        "**Rest first.** They take a few deep breaths and stay still for a moment.",
        "**Roll onto one side,** then rest again while their blood pressure adjusts.",
        "**Get onto hands and knees** slowly, and crawl to a sturdy chair.",
        "**Put both hands on the seat** and slide one foot forward so that it's flat on the floor. The other knee stays down.",
        "**Rise slowly,** turn, and sit down in the chair.",
      ],
    },
    {
      type: "p",
      text: "Stop if anything hurts or they feel dizzy. If they can't get up, call 911. Don't try to lift them by yourself, because you could both get hurt. While you wait, keep them warm and comfortable.",
    },

    { type: "h2", text: "When to call 911 after a fall" },
    {
      type: "p",
      text: "Call 911 if your parent can't get up, is in severe pain, may have broken a bone, is bleeding heavily, or passed out. After a knock to the head, the CDC lists these [danger signs](https://www.cdc.gov/still-going-strong/caregivers/index.html). Call 911 or go to the emergency department right away if they:",
    },
    {
      type: "ul",
      items: [
        "Have a headache that gets worse and doesn't go away",
        "Are weak, numb or less coordinated, or have a seizure",
        "Vomit repeatedly",
        "Slur their speech or behave unusually",
        "Have one pupil larger than the other",
        "Can't recognize people or places, or become confused, restless or agitated",
        "Lose consciousness, look very drowsy or can't be woken",
      ],
    },
    {
      type: "p",
      text: "**Any knock to the head needs a doctor, even without these signs.** The CDC says an older person who falls and hits their head [should see a doctor right away](https://www.cdc.gov/falls/data-research/facts-stats/index.html). It's more urgent if they take a blood thinner such as warfarin, Eliquis, Xarelto or Plavix, or daily aspirin, because these raise the risk of bleeding in the brain. Symptoms can take [hours or days](https://medlineplus.gov/ency/article/000028.htm) to appear.",
    },

    { type: "h2", text: "How common are falls?" },
    {
      type: "p",
      text: "Very common, and more so with age. In a [national CDC survey](https://www.cdc.gov/mmwr/volumes/72/wr/mm7235a1.htm), about a quarter of people aged 65 to 74 had fallen in the past year. At 85 and over, it was about a third.",
    },
    {
      type: "image",
      file: "falls-by-age-chart.webp",
      width: 1680,
      height: 825,
      alt: "Bar chart of US adults who fell at least once in the past year: 25.6% at ages 65 to 74, 28.6% at ages 75 to 84, and 32.9% at 85 and over",
      caption: "Source: CDC, Nonfatal and Fatal Falls Among Adults Aged 65 and Older (2020 survey). People reported their own falls, and nursing home residents weren't included.",
    },
    {
      type: "p",
      text: "Two other [CDC facts](https://www.cdc.gov/falls/data-research/facts-stats/index.html) matter more for your family. Falling once doubles the chance of falling again, and fewer than half of older people who fall tell their doctor. Your parent may not have told you about every fall either.",
    },

    { type: "h2", text: "Why does my elderly parent keep falling?" },
    {
      type: "p",
      text: "There's rarely one reason. The CDC says [most falls come from a mix of causes](https://www.cdc.gov/falls/data-research/facts-stats/index.html), and each one adds to the risk. Look for more than one of these:",
    },
    {
      type: "table",
      head: ["Possible cause", "What you might notice", "Who can help"],
      rows: [
        ["Medicines", "Dizzy or sleepy, or falls began after a new pill or dose", "Doctor or pharmacist"],
        ["Blood pressure drops on standing", "Lightheaded when getting out of bed or a chair", "Doctor"],
        ["Weak legs or poor balance", "Pushes up with the arms, holds on to furniture", "Physical therapist"],
        ["Eyesight", "Misses steps or curbs, old glasses", "Eye doctor"],
        ["Feet and shoes", "Foot pain, loose slippers, socks on bare floors", "Doctor or podiatrist"],
        ["Rushing to the bathroom", "Falls at night or on the way to the toilet", "Doctor"],
        ["Memory problems or dementia", "Forgets the walker, misjudges distance", "Doctor"],
        ["The home", "Rugs, clutter, dark hallways, no rails", "You, or an occupational therapist"],
      ],
    },
    {
      type: "p",
      text: "**If the falls started suddenly,** treat it as a sign that they may be unwell, and call the doctor soon. An infection, a new medicine or dehydration can make someone weak or confused within days. Our guide to [UTIs in elderly parents](/blogs/guides/uti-in-elderly) covers what sudden confusion can mean.",
    },

    { type: "h2", text: "What to tell and ask the doctor" },
    {
      type: "p",
      text: "Details help the doctor find the cause. After every fall, [write down](https://www.nyc.gov/site/doh/health/health-topics/healthy-aging-preparing-for-falls.page) these five things while they're fresh:",
    },
    {
      type: "ul",
      items: [
        "The date, the time and the room",
        "What they were doing, such as standing up, turning or reaching",
        "How they felt just before: dizzy, weak, tired, confused or with blurred vision",
        "Any recent change, such as a new medicine, a hospital stay or an illness",
        "Whether they hit their head, and how they got up",
      ],
    },
    { type: "p", text: "Then ask the doctor:" },
    {
      type: "ol",
      items: [
        "Could any of these medicines, or the combination, be causing this?",
        "Can you check blood pressure lying down and again standing up?",
        "Would physical therapy help with strength and balance?",
        "Do they need a cane or walker, and who will fit it and show them how to use it?",
        "Should they be tested for osteoporosis, or take vitamin D?",
      ],
    },
    {
      type: "p",
      text: "Bring every medicine, including over-the-counter ones. Don't stop a prescription on your own, even if you think it's the cause. If the list is long, here's how to [manage multiple medications](/blogs/guides/manage-multiple-medications).",
    },
    {
      type: "p",
      text: "**Who pays:** Medicare Part B helps pay for [medically necessary outpatient physical therapy](https://www.medicare.gov/coverage/physical-therapy-services). After the Part B deductible, your parent pays 20% of the Medicare-approved amount. If leaving home is very hard for them, ask about [Medicare home health care](/blogs/guides/does-medicare-cover-home-health-care).",
    },

    { type: "h2", text: "How to prevent the next fall" },
    {
      type: "p",
      text: "You don't have to do everything this weekend. Start with the quick fixes, then book the appointments.",
    },
    {
      type: "table",
      head: ["When", "What to do"],
      rows: [
        ["Today", "Take up loose rugs, clear the path to the bathroom, and plug in night lights. Find shoes with non-slip soles."],
        ["This week", "Book the doctor. Ask the pharmacist to review all the medicines. Keep a charged phone within reach."],
        ["This month", "Fit grab bars by the toilet and shower, and rails on both sides of the stairs. Book an eye test."],
        ["Every week", "Strength and balance exercise the doctor has approved, such as tai chi or a physical therapist's program."],
      ],
    },
    {
      type: "p",
      text: "**Keep them moving.** After a fall, many people are afraid and do less. That makes them weaker, which [raises the chance of another fall](https://www.cdc.gov/falls/data-research/facts-stats/index.html). “Let's walk to the mailbox together” is better than “stay in your chair.”",
    },
    {
      type: "p",
      text: "For the house itself, use our room-by-room [home safety checklist](/blogs/guides/home-safety-checklist-for-seniors). If your parent won't use the walker or won't hear of grab bars, try the approach in [when an elderly parent refuses help](/blogs/guides/elderly-parent-refuses-help).",
    },

    { type: "h2", text: "If your parent lives alone" },
    {
      type: "p",
      text: "The main danger is lying on the floor with nobody knowing. Plan for that now:",
    },
    {
      type: "ul",
      items: [
        "**Set a daily check-in.** Pick a time for a call or text, and agree on who goes over if there's no answer.",
        "**Get a way to call for help.** An alert necklace, bracelet or smartwatch only works if they wear it, including at night and in the shower. Check that it's waterproof.",
        "**Keep a phone low.** Put one where they can reach it from the floor.",
        "**Give someone a key,** or fit a lockbox, and tell them where it is.",
        "**Leave the medical facts where a paramedic will see them:** medicines, allergies, conditions, doctors and emergency contacts.",
      ],
    },
    {
      type: "p",
      text: "If falls continue after you've done all this, your parent may need someone with them for part of the day. Compare the options in [in-home care vs assisted living](/blogs/guides/in-home-care-vs-assisted-living).",
    },

    {
      type: "signup",
      magnet: "medication-list",
      title: "Bring the full medication list",
      text: [
        "Medicines are one of the first things a doctor checks after a fall. Our free Medication List includes a master list, a weekly chart to initial, a changes log and two wallet cards. 9 pages, fillable PDF.",
      ],
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "How many falls are too many for an elderly person?",
          a: "One fall is enough to tell the doctor, even if there's no injury. Falling once doubles the chance of falling again, according to the CDC. Two or more falls, or any fall with a head injury or a blackout, needs prompt attention.",
        },
        {
          q: "Should an elderly person go to the hospital after a fall?",
          a: "Yes, if they hit their head, can't get up, passed out, are in severe pain or may have broken a bone. Call 911 if they can't be moved safely. If they seem unhurt, call their doctor the same day and watch for new symptoms over the next few days.",
        },
        {
          q: "What should I watch for after an elderly parent falls?",
          a: "Watch for a worsening headache, confusion, unusual sleepiness, repeated vomiting, slurred speech, weakness, or new pain when they walk. Signs of a head injury can take hours or days to appear. Get emergency help if you see any of them.",
        },
        {
          q: "Does Medicare pay for a medical alert system?",
          a: "Original Medicare generally doesn't. Some Medicare Advantage plans and state Medicaid programs help with the cost, so call your parent's plan or Medicaid office before you buy.",
        },
        {
          q: "When should an elderly parent who falls stop living alone?",
          a: "No set number of falls decides it. Think about more support if they can't get up or call for help, keep falling after treatment and home changes, or forget to use their walker or alert button. Start with daily visits or in-home care, and ask the doctor for an opinion.",
        },
      ],
    },

    {
      type: "cta",
      title: "Put the facts where a paramedic can find them",
      text: [
        "The Parentkeeping Emergency Binder keeps your parent's medicines, allergies, doctors and emergency contacts together, with a sheet for the fridge, wallet cards and a guide to the first 24 hours. It's a fillable PDF, so you can print a new page when something changes.",
      ],
      button: { label: "See the Emergency Binder", href: "/products/emergency-binder" },
    },
    {
      type: "small",
      text: "General information only, not medical advice. If you think your parent is seriously hurt, call 911. For anything else, follow the advice of their doctor.",
    },
  ],
};
