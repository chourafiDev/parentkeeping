import type { Post } from "./types";

// Deciding whether driving is still safe, the talk, and what to do if they refuse. The short "don't say I'm taking your keys"
// script stays in things-not-to-say. Chart figures: IIHS Fatality Facts 2024, Older people (mileage rates, 2022).
export const whenToStopDriving: Post = {
  slug: "when-should-elderly-parent-stop-driving",
  title: "When Should an Elderly Parent Stop Driving? Warning Signs and How to Have the Talk",
  seo: {
    title: "When Should an Elderly Parent Stop Driving?",
    description:
      "There's no set age to stop driving. Learn the warning signs, how to get a parent's driving tested, what to say, and what to do if they refuse to stop.",
  },
  category: "Family conversations",
  tags: ["Driving", "Hard conversations", "Safety"],
  publishedAt: "2027-01-02",
  cover: {
    file: "when-should-elderly-parent-stop-driving.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter and her elderly father talking calmly beside a parked car in a driveway",
    title: "Talking with an elderly parent about driving",
  },
  sources: [
    "Safe Driving for Older Adults, National Institute on Aging",
    "Driving Safety and Alzheimer's Disease, National Institute on Aging",
    "Dementia and Driving, Alzheimer's Association",
    "Older Drivers, National Highway Traffic Safety Administration",
    "Older Adult Drivers, CDC",
    "Fatality Facts 2024: Older People, Insurance Institute for Highway Safety",
    "License renewal procedures by state, Insurance Institute for Highway Safety (January 2027)",
    "Deteriorated Driving Skill, California DMV",
    "Report unsafe drivers, Washington State Department of Licensing",
  ],
  body: [
    {
      type: "p",
      text: "There's a new scrape on Dad's bumper. He says someone hit him in the parking lot. That's what he said about the last one, too.",
    },
    {
      type: "p",
      text: "There's no set age when an elderly parent should stop driving. What counts is whether they can still drive safely. It's time to stop if they get lost on familiar roads, mix up the gas and brake pedals, keep having crashes or near misses, or their doctor says so. If you've only noticed small changes, start with a doctor's visit and a professional driving test.",
    },
    {
      type: "toc",
      items: [
        { label: "Is there an age limit?", to: "Is there an age when you should stop driving?" },
        { label: "Warning signs", to: "Signs your elderly parent should stop driving" },
        { label: "Getting them tested", to: "How to get a parent's driving tested" },
        { label: "What to say", to: "How to talk to your parent about driving" },
        { label: "If they refuse", to: "What to do if your parent refuses to stop driving" },
        { label: "Driving and dementia", to: "Driving and dementia" },
        { label: "Getting around without a car", to: "How they'll get around without a car" },
      ],
    },

    { type: "h2", text: "Is there an age when you should stop driving?" },
    {
      type: "p",
      text: "No. The National Institute on Aging says there is [no one recommended age to quit](https://www.nia.nih.gov/health/safety/safe-driving-older-adults), and the National Highway Traffic Safety Administration says the decision should [never be based on age alone](https://www.nhtsa.gov/road-safety/older-drivers). Plenty of people drive well into their 80s.",
    },
    {
      type: "p",
      text: "Risk does rise with age, though. For each mile driven, [fatal crash rates](https://www.iihs.org/research-areas/fatality-statistics/detail/older-people) start to climb at about 70 and are highest at 85 and over.",
    },
    {
      type: "image",
      file: "fatal-crash-rate-by-driver-age-chart.webp",
      width: 1680,
      height: 1730,
      alt: "Bar chart of US drivers in fatal crashes per 100 million miles by age: 7.5 at ages 16 to 19, 1.6 at 65 to 69, 2.1 at 70 to 74, 2.8 at 75 to 79, 5.3 at 80 to 84, and 7.9 at 85 and over",
      caption: "Source: Insurance Institute for Highway Safety, 2022 rates. Passenger vehicle drivers only.",
    },
    {
      type: "p",
      text: "Read the chart with care. The institute says the increase is mostly because older bodies are more easily hurt in a crash, not because older drivers crash much more. It's a good reason to take warning signs seriously. It isn't proof that your parent is a bad driver.",
    },
    {
      type: "p",
      text: "**State rules differ.** Many states ask older drivers to renew more often, in person or with a vision test. These examples come from the institute's [state-by-state table](https://www.iihs.org/research-areas/older-drivers/license-renewal-laws-table), checked in January 2027. Confirm yours with the state licensing agency.",
    },
    {
      type: "table",
      head: ["State", "What changes with age"],
      rows: [
        ["California", "Vision test at every renewal from 70"],
        ["Florida", "Renewal every 6 years from 80, instead of 8, with a vision test each time"],
        ["Texas", "Vision test at every renewal from 79, and renewal every 2 years from 85, instead of 8"],
        ["New York", "No age-based change. Everyone renews every 8 years with a vision test"],
      ],
    },

    { type: "h2", text: "Signs your elderly parent should stop driving" },
    {
      type: "p",
      text: "Ride along a few times, on different days and on roads they use often. Sit quietly and watch. Then walk around the car. This is how we'd sort what you see, using warning signs from the [National Institute on Aging](https://www.nia.nih.gov/health/safety/driving-safety-and-alzheimers-disease) and the [Alzheimer's Association](https://www.alz.org/help-support/caregiving/safety/dementia-driving):",
    },
    {
      type: "table",
      head: ["What you notice", "What to do"],
      rows: [
        [
          "Mixes up the gas and brake, gets lost on familiar roads, misses stop signs or red lights, has had several crashes or near misses, or a doctor has said not to drive",
          "**Stop now.** Offer to drive, and call the doctor this week.",
        ],
        [
          "New dents or scrapes, drifting between lanes, hitting curbs, two or more tickets in two years, or other people are worried",
          "**Get it checked soon.** See the doctor and book a driving test. Ask them not to drive until then if you wouldn't ride along.",
        ],
        [
          "Nervous at night, trouble with glare, or avoiding highways and left turns",
          "**Cut back and get an eye exam.** Keep to daytime, dry weather and short routes they know.",
        ],
      ],
    },
    {
      type: "p",
      text: "**A simple gut check:** would you let your kids ride with them? If the answer is no, don't wait for a crash to settle it.",
    },
    {
      type: "p",
      text: "If you live far away, look for clues you can see from a distance: a jump in the car insurance bill, a ticket in the mail, or a short errand that took two hours with no clear reason.",
    },

    { type: "h2", text: "How to get a parent's driving tested" },
    {
      type: "p",
      text: "Some driving problems can be fixed. A test also means the answer comes from someone other than you. Work through these in order:",
    },
    {
      type: "ol",
      items: [
        "**See the doctor.** Ask if any health problem makes driving unsafe. Arthritis, poor eyesight, Parkinson's disease, a stroke and memory loss can all affect it.",
        "**Review the medicines.** Some cause drowsiness or slow reactions, even without a warning on the label. Ask the pharmacist about the whole list, including over-the-counter pills.",
        "**Get eyes and ears checked.** The CDC suggests an [eye exam at least once a year](https://www.cdc.gov/older-adult-drivers/about/index.html). New glasses or cataract treatment may help a lot.",
        "**Book a driving evaluation.** An occupational therapist or driving rehabilitation specialist can test your parent's skills. The doctor or the state licensing agency can suggest one. There may be a fee, so ask about the cost first.",
      ],
    },
    {
      type: "p",
      text: "The result isn't always “stop.” It may be a refresher course, a change to the car, or limits such as daytime only. If your parent takes several prescriptions, here's how to [manage multiple medications](/blogs/guides/manage-multiple-medications) and get them reviewed.",
    },

    { type: "h2", text: "How to talk to your parent about driving" },
    {
      type: "p",
      text: "To you, it's about safety. To them, it's the grocery store, church, friends and not having to ask anyone for a favor. Start there.",
    },
    {
      type: "ul",
      items: [
        "**Start early.** It's easier to talk about “someday” than about last Tuesday's crash. Expect several short talks, not one big one.",
        "**Have rides worked out first.** Know how they'll get to the doctor, the store and their friends before you say a word.",
        "**Pick one person and a calm moment.** A whole family around the table can feel like an ambush.",
        "**Talk about what you saw,** not their age. “You missed the stop sign on Oak Street” is hard to argue with. “You're too old to drive” is an insult.",
        "**Start with “I.”** “I'm worried” works better than “You're not safe.”",
      ],
    },
    { type: "p", text: "Some words to borrow:" },
    {
      type: "table",
      head: ["If they say", "You could say"],
      rows: [
        ["“I've been driving for 60 years.”", "“I know, and you taught me. I'm worried about what I saw on Sunday. Can we ask the doctor together?”"],
        ["“I only drive to the store.”", "“Then let's make that easy. I'll take you on Saturdays, and we can get the rest delivered.”"],
        ["“You just want to take my car.”", "“I want you to keep going where you like to go. Let's work out how.”"],
        ["“The other guy hit me.”", "“Maybe so. A driving test would show whether it's you or them. If you pass, I'll drop it.”"],
      ],
    },
    {
      type: "p",
      text: "Only promise to drop it if you mean it. For more on wording, see [things not to say to your aging parents](/blogs/guides/things-not-to-say-to-aging-parents).",
    },

    { type: "h2", text: "What to do if your parent refuses to stop driving" },
    {
      type: "p",
      text: "If they can still make their own decisions, you usually can't just forbid it. You can bring in people they'll listen to:",
    },
    {
      type: "ol",
      items: [
        "**Ask the doctor to say it.** Call or write before the visit with dates and details of what you've seen. Ask the doctor to put “do not drive” in writing, so you have something to point to later.",
        "**Ask someone they respect.** An old friend, a brother or sister, a pastor or a lawyer may get further than you.",
        "**Report it to the state.** You can ask the state licensing agency to look at a driver's ability. It may ask for a medical form or a new driving test, and it can take the license away.",
      ],
    },
    {
      type: "p",
      text: "**Ask about privacy before you report.** [California](https://www.dmv.ca.gov/portal/driver-education-and-safety/dmv-safety-guidelines-actions/deteriorated-driving-skill/) needs a signed request but lets you ask that your name isn't given to the driver. [Washington](https://dol.wa.gov/driver-licenses-id-cards/driver-safety/report-unsafe-drivers) doesn't accept anonymous letters, and the driver can ask for a copy of the report.",
    },
    {
      type: "p",
      text: "If they're about to drive and you believe someone could be hurt right now, call 911. For the bigger picture, read [when an elderly parent refuses help](/blogs/guides/elderly-parent-refuses-help).",
    },

    { type: "h2", text: "Driving and dementia" },
    {
      type: "p",
      text: "Dementia changes the plan. Some people can still drive in the early stages, but everyone with Alzheimer's will [reach a point where they can't](https://www.alz.org/help-support/caregiving/safety/dementia-driving). They often don't know that their driving has changed, so you can't rely on them to tell you.",
    },
    {
      type: "ul",
      items: [
        "**Make the agreement early.** The Alzheimer's Association has a driving contract your parent can sign while they're still able to. It gives you permission to help them stop when the time comes.",
        "**Ask about the law in your state.** Some states [take away the license after a dementia diagnosis](https://www.nia.nih.gov/health/safety/driving-safety-and-alzheimers-disease). Others allow a driving test. In a few, doctors must report the diagnosis.",
        "**Keep the doctor's note handy.** Show it calmly each time the subject comes up, instead of arguing again.",
        "**As a last resort, remove the chance to drive.** Put the keys away, have the car disabled, park it out of sight or sell it. Make sure rides are in place first.",
      ],
    },
    {
      type: "p",
      text: "Our guide to the [7 stages of dementia](/blogs/guides/stages-of-dementia) shows what other changes to plan for.",
    },

    { type: "h2", text: "How they'll get around without a car" },
    {
      type: "p",
      text: "This decides whether it works. If stopping means sitting at home, they'll go looking for the keys. Write down every trip they make in a normal week, then find a ride for each one.",
    },
    {
      type: "ul",
      items: [
        "**Family and friends.** Give each person a fixed day. “Ann does Tuesdays” works better than “call if you need anything.”",
        "**Senior and volunteer rides.** Call the [Eldercare Locator](https://eldercare.acl.gov/) at 800-677-1116 to find the local Area Agency on Aging. [Rides in Sight](https://ridesinsight.org/), at 855-607-4337, also lists options by area.",
        "**Taxis and ride apps.** You may be able to book from your own phone. Go along on the first ride so it isn't strange.",
        "**Delivery.** Groceries, meals and prescriptions can come to the door.",
        "**A paid companion.** An in-home aide may be able to drive them, and it's company too. Ask the agency about insurance.",
      ],
    },
    {
      type: "p",
      text: "**Do the math together.** Add up a year of insurance, gas, repairs and registration. That money can now pay for rides, and your parent may feel better spending it than asking for favors.",
    },
    {
      type: "p",
      text: "Protect the fun trips first, not just the doctor's visits. Losing the car can mean losing friends. If rides are falling to one person, here's what to do [when siblings won't help](/blogs/guides/siblings-not-helping-with-elderly-parents).",
    },

    {
      type: "signup",
      magnet: "checklists",
      title: "Start the talk with better questions",
      text: [
        "Our free Caregiver Checklists include a printable set of 30 questions to ask aging parents, with space for the answers, plus a daily checklist and a list of papers to find. 7 pages, fillable PDF.",
      ],
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "At what age should seniors stop driving?",
          a: "There's no set age. Ability matters more than birthdays. Fatal crash rates per mile start to rise at about 70 and are highest at 85 and over, so check for warning signs more often from then on.",
        },
        {
          q: "Can I legally take my elderly parent's car keys?",
          a: "It depends on your parent and your state. If they can make their own decisions, taking their keys or car without agreement may cause legal trouble as well as a fight. Ask the doctor and the state licensing agency to step in instead. If they have dementia and aren't safe, talk to an elder law attorney about your authority, for example under a power of attorney.",
        },
        {
          q: "How do I report an unsafe elderly driver?",
          a: "Contact the licensing agency in the state where they live, often the DMV, and ask how to request a driver review. Describe what you've seen yourself, with dates. Ask whether your name will be kept private, because the rules vary by state.",
        },
        {
          q: "Can a doctor take away an elderly person's license?",
          a: "No, the state does that. A doctor can advise your parent to stop, put it in writing and, in many cases, report a concern to the state. In some states, doctors must report certain conditions. California, for example, requires it for Alzheimer's disease.",
        },
        {
          q: "Should someone with early dementia be driving?",
          a: "Some people still can for a while, often only on short daytime trips on local streets. Ask the doctor right away and get a professional driving evaluation. Stop at the first sign of unsafe driving, such as getting lost or confusing the pedals.",
        },
      ],
    },

    {
      type: "cta",
      title: "Go to the doctor with the facts ready",
      text: [
        "The driving question often starts with the doctor. The Parentkeeping Medical Binder keeps your parent's medications, conditions, doctors and appointment notes in one organized place, so you can show what has changed and when.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not medical or legal advice. Driving and license rules vary by state and can change, so check with your parent's doctor and the state licensing agency. In an emergency, call 911.",
    },
  ],
};
