import type { Post } from "./types";

// Search Console, Dec 2026: "questions to ask aging parents checklist pdf" had 55 impressions with no guide behind it.
// 35 questions, 5 in each of 7 areas: keep the count in the title, intro and FAQ in step with the lists.
// The free checklists PDF has its own set of 30.
export const questionsToAskParents: Post = {
  slug: "questions-to-ask-aging-parents",
  title: "35 Questions to Ask Aging Parents (Before You Need the Answers)",
  seo: {
    title: "35 Questions to Ask Aging Parents: Checklist by Topic",
    description:
      "35 questions to ask aging parents about health, money, legal papers, home, driving and their wishes, plus how to start the talk and a free printable checklist.",
  },
  category: "Family conversations",
  tags: ["Family conversations", "Planning ahead", "Getting started"],
  publishedAt: "2026-12-31",
  cover: {
    file: "questions-to-ask-aging-parents.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter taking notes at the kitchen table while her elderly mother talks, questions to ask aging parents",
    title: "Questions to ask aging parents",
  },
  sources: [
    "Advance Care Planning: Advance Directives for Health Care, National Institute on Aging",
    "Getting Your Affairs in Order Checklist: Documents to Prepare for the Future, National Institute on Aging",
    "Does an Older Adult in Your Life Need Help?, National Institute on Aging",
    "Safe Driving for Older Adults, National Institute on Aging",
    "Long-term care, Medicare.gov",
    "Frequently Asked Questions for Representative Payees, Social Security Administration",
    "Request your military service records (including DD214), US Department of Veterans Affairs",
    "Conversation Guides, The Conversation Project",
  ],
  body: [
    {
      type: "p",
      text: "The hospital calls. They want to know what medications your dad takes, who his doctor is, and who can make decisions for him. You realize you don't know.",
    },
    {
      type: "p",
      text: "Most families have this talk after something goes wrong. It's much easier before. These 35 questions to ask aging parents cover seven areas: health, daily life, money, legal papers, home, driving and their wishes. You don't need to ask them all at once, and you shouldn't try.",
    },
    {
      type: "toc",
      items: [
        { label: "The 5 to ask first", to: "Short on time? Ask these 5 first" },
        { label: "Health and medications", to: "Health and medications" },
        { label: "Daily life and safety", to: "Daily life and safety" },
        { label: "Money and bills", to: "Money and bills" },
        { label: "Legal papers", to: "Legal papers" },
        { label: "Home and future care", to: "Home and future care" },
        { label: "Driving", to: "Driving and getting around" },
        { label: "Wishes and family stories", to: "Wishes and family stories" },
        { label: "How to start the talk", to: "How to start the conversation" },
      ],
    },

    { type: "h2", text: "Why ask now, while everything is fine?" },
    {
      type: "p",
      text: "Because guessing doesn't work well. In one study, people guessed nearly one out of three end-of-life decisions for their loved one incorrectly, according to the [National Institute on Aging](https://www.nia.nih.gov/health/advance-care-planning/advance-care-planning-advance-directives-health-care).",
    },
    {
      type: "p",
      text: "Some answers also have a deadline. Your parent can only sign a power of attorney while they still understand what they're signing. Asking early [lets your parent make the important decisions](https://www.nia.nih.gov/health/caregiving/does-older-adult-your-life-need-help) themselves, instead of leaving them to you.",
    },

    { type: "h2", text: "Short on time? Ask these 5 first" },
    { type: "p", text: "If you only have one afternoon, start with the answers you'd need in an emergency:" },
    {
      type: "table",
      head: ["Ask", "Why it comes first"],
      rows: [
        ["What medications do you take, and what are you allergic to?", "It's one of the first things an ER will ask"],
        ["Who are your doctors, and may they talk to me?", "Offices often need your parent's permission first"],
        ["Who should make medical decisions if you can't?", "That person has to be named in advance"],
        ["Have you signed a power of attorney, and where is it?", "It can't be signed once your parent no longer understands it"],
        ["Where do you keep your important papers?", "A document nobody can find doesn't help"],
      ],
      note: "All five are also in the full lists below.",
    },

    { type: "h2", text: "Health and medications" },
    {
      type: "ol",
      items: [
        "What medications, vitamins and supplements do you take, and what are you allergic to?",
        "Who are your doctors, and may they talk to me?",
        "What conditions are you being treated for, and has anything changed lately?",
        "Which hospital and pharmacy do you prefer?",
        "Is there anything about your health that worries you, or that you haven't told the doctor?",
      ],
    },
    {
      type: "p",
      text: "Question 2 needs a follow-up. Your parent can [give permission in advance](https://www.nia.nih.gov/health/advance-care-planning/getting-your-affairs-order-checklist-documents-prepare-future) for a doctor, lawyer, insurer or bank to talk with you, and they may need to sign a form. Ask for that form at the next visit.",
    },
    {
      type: "p",
      text: "For question 1, copy names and doses straight from the labels. Our [free medication list](/pages/free-medication-list) gives you the page to fill in, and our guide to [managing multiple medications](/blogs/guides/manage-multiple-medications) helps you keep it current.",
    },

    { type: "h2", text: "Daily life and safety" },
    {
      type: "ol",
      start: 6,
      items: [
        "What's gotten harder to do in the last year?",
        "Have you fallen, or nearly fallen, this year?",
        "What do you usually eat in a day, and who does the shopping and cooking?",
        "Do you feel safe in the shower and on the stairs?",
        "Who do you see or talk to during the week?",
      ],
    },
    {
      type: "p",
      text: "Watch as well as ask. A parent who says “I'm fine” may still have an empty fridge. Our list of [10 signs your parent needs help](/blogs/guides/signs-elderly-parent-needs-help) shows where to look, and the [home safety checklist](/blogs/guides/home-safety-checklist-for-seniors) covers what to fix.",
    },

    { type: "h2", text: "Money and bills" },
    {
      type: "ol",
      start: 11,
      items: [
        "Which banks do you use, and is anyone else on the accounts?",
        "What income comes in each month, such as Social Security or a pension?",
        "Which bills do you pay, and which are paid automatically?",
        "What insurance do you have: Medicare, a supplement, long-term care, life?",
        "Has anyone called, emailed or visited lately asking for money or personal information?",
      ],
    },
    {
      type: "p",
      text: "This is often the touchiest area, so ask where things are, not how much is in them. You need the name of the bank, not the balance. Don't write passwords, PINs or full account numbers on a shared list.",
    },
    {
      type: "p",
      text: "Many parents believe Medicare will pay for a nursing home or a daily aide. [Medicare doesn't pay for long-term care](https://www.medicare.gov/coverage/long-term-care), so question 14 matters more than it looks. If there's no long-term care policy, read [how to pay for assisted living](/blogs/guides/how-to-pay-for-assisted-living) and [how to pay for nursing home care](/blogs/guides/how-to-pay-for-nursing-home-care) before you need either.",
    },

    { type: "h2", text: "Legal papers" },
    {
      type: "ol",
      start: 16,
      items: [
        "Have you signed a power of attorney for your finances? Who did you name?",
        "Who should make medical decisions if you can't, and is that in writing?",
        "Do you have a will or a trust, and when did you last look at it?",
        "Where do you keep your important papers, and who else knows?",
        "Did you or your spouse serve in the military, and do you have the discharge papers?",
      ],
    },
    {
      type: "p",
      text: "If the answer to 16 or 17 is no, make that your next step. Our guide to [power of attorney for an elderly parent](/blogs/guides/power-of-attorney-for-elderly-parent) explains the types and how to get one. Your parent doesn't have to hire a lawyer for the health care forms: [most states provide them for free](https://www.nia.nih.gov/health/advance-care-planning/getting-your-affairs-order-checklist-documents-prepare-future).",
    },
    {
      type: "p",
      text: "One surprise for many families: a power of attorney doesn't let you manage a parent's Social Security. For that you apply to become their [representative payee](https://www.ssa.gov/payee/faqrep.htm).",
    },
    {
      type: "p",
      text: "Question 20 can be worth real money, since veterans and surviving spouses may qualify for VA benefits. If the discharge papers (the DD214) are lost, you can [request a copy](https://www.va.gov/records/get-military-service-records/) from the National Archives.",
    },

    { type: "h2", text: "Home and future care" },
    {
      type: "ol",
      start: 21,
      items: [
        "If you needed more help, would you want to stay here?",
        "What kind of help would you accept first: cleaning, meals, rides or personal care?",
        "Would you ever consider moving closer to family, or in with one of us?",
        "How do you feel about assisted living? Is there a place you've liked or disliked?",
        "What would have to happen for you to say it's time for a change?",
      ],
    },
    {
      type: "p",
      text: "Listen for the reason behind the answer. “I'm never leaving this house” may really mean “I don't want to lose my garden” or “I don't want to be a burden.” Our comparison of [in-home care and assisted living](/blogs/guides/in-home-care-vs-assisted-living) shows what each one costs and offers.",
    },
    {
      type: "p",
      text: "Be careful with promises. “I'll never put you in a home” is easy to say and can be impossible to keep. “I'll do everything I can to keep you where you want to be” is honest.",
    },

    { type: "h2", text: "Driving and getting around" },
    {
      type: "ol",
      start: 26,
      items: [
        "How do you feel about driving these days, especially at night or on the highway?",
        "Have you had any close calls, new dents or tickets?",
        "When was your last eye exam?",
        "Does any of your medication make you sleepy or dizzy?",
        "If you couldn't drive for a month, how would you get to the doctor and the store?",
      ],
    },
    {
      type: "p",
      text: "Question 30 is the useful one, because it makes a plan without taking the keys away. If you're worried now, a [driving rehabilitation specialist or occupational therapist](https://www.nia.nih.gov/health/safety/safe-driving-older-adults) can test your parent's skills, so the verdict doesn't come from you. Here are the [signs it's time to stop driving](/blogs/guides/when-should-elderly-parent-stop-driving#signs-your-elderly-parent-should-stop-driving).",
    },

    { type: "h2", text: "Wishes and family stories" },
    {
      type: "ol",
      start: 31,
      items: [
        "What does a good day look like for you now?",
        "If you were seriously ill, what would matter most: more time, comfort, being at home?",
        "Are there treatments you would or wouldn't want?",
        "Have you thought about your funeral, and is anything already arranged or paid for?",
        "What stories, recipes or belongings do you want to be sure we keep?",
      ],
    },
    {
      type: "p",
      text: "Start with 31 or 35. They're the easiest to answer, and they lead gently to the rest. The Conversation Project has [free guides](https://theconversationproject.org/get-started) for talking about end-of-life wishes, including one for families living with dementia.",
    },
    {
      type: "p",
      text: "Your parent can also talk this through with their doctor. Under Medicare, that conversation is [free during the annual wellness visit](https://www.nia.nih.gov/health/advance-care-planning/getting-your-affairs-order-checklist-documents-prepare-future).",
    },

    { type: "h2", text: "How to start the conversation" },
    {
      type: "ol",
      items: [
        "**Pick a calm moment.** A drive, a walk or washing up together works better than a holiday dinner.",
        "**Ask for help instead of offering it.** “I'm sorting out my own paperwork. How did you handle yours?”",
        "**Take one area per visit.** Seven short talks beat one long interview.",
        "**Listen more than you talk.** Let silence happen. The useful part often comes after it.",
        "**Write it down, with permission.** “Do you mind if I note this so I don't forget?”",
        "**Tell your siblings what you learned.** One set of notes stops three people asking the same thing.",
      ],
    },
    { type: "p", text: "If you need words to open with, try one of these:" },
    {
      type: "ul",
      items: [
        "“A friend's mom was in the hospital and nobody knew what she was taking. Can we make sure that's not us?”",
        "“I want to do things your way if you ever need help. Can you tell me what your way is?”",
        "“If the hospital called me tonight, what would you want me to know?”",
      ],
    },
    {
      type: "p",
      text: "Some phrases shut the talk down fast. Our list of [8 things not to say to your aging parents](/blogs/guides/things-not-to-say-to-aging-parents) has better words for the hard moments.",
    },

    { type: "h2", text: "What if your parent won't talk about it?" },
    {
      type: "p",
      text: "Stop, and try again another day with one small question. “Which pharmacy do you use?” is easier to answer than “What are your wishes?” You can also ask who they'd rather talk to. Some parents will tell a doctor, a sibling or a friend from church what they won't tell their child.",
    },
    {
      type: "p",
      text: "It's their life and their decision, as long as they can make it. If your parent turns down help that you think they need, see [when an elderly parent refuses help](/blogs/guides/elderly-parent-refuses-help).",
    },

    { type: "h2", text: "What to do with the answers" },
    {
      type: "p",
      text: "Put everything in one place, and tell at least one other person where it is. Our guide to [making a medical binder for your parent](/blogs/guides/how-to-make-a-medical-binder) shows what goes in each section. The National Institute on Aging suggests [reviewing the plans at least once a year](https://www.nia.nih.gov/health/advance-care-planning/getting-your-affairs-order-checklist-documents-prepare-future) and after any big change, such as a move or a new diagnosis. Pick a date you'll remember, like your parent's birthday.",
    },

    {
      type: "signup",
      magnet: "checklists",
      title: "Want questions you can print?",
      text: [
        "Our free Caregiver Checklists include a printable set of 30 questions to ask aging parents, with space for the answers, plus a list of 14 papers to find. 7 pages, fillable PDF, in US Letter and A4.",
      ],
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "What are the most important questions to ask aging parents?",
          a: "Start with five: what medications they take and what they're allergic to, who their doctors are and whether you may talk to them, who should make medical decisions if they can't, whether they've signed a power of attorney, and where their important papers are.",
        },
        {
          q: "When should I start asking my parents these questions?",
          a: "Now, while they're well. Planning early lets your parent make their own decisions, and legal papers such as a power of attorney can only be signed while they understand them.",
        },
        {
          q: "How do I ask my parents about money without offending them?",
          a: "Ask where things are, not how much they have. Explain that you want to be able to pay the bills if they're ever in the hospital. Sharing how you organize your own accounts can make it feel less like an inspection.",
        },
        {
          q: "What questions should I ask a parent with dementia?",
          a: "Ask early, and start with legal papers and wishes. Keep questions short, ask one at a time and offer two choices instead of an open question. If your parent may no longer understand a document, speak with an elder law attorney before anyone signs.",
        },
        {
          q: "Is there a questions to ask aging parents checklist PDF?",
          a: "Yes. Our [free Caregiver Checklists](/pages/caregiver-checklists) include 30 questions you can print or fill in on your computer.",
        },
      ],
    },

    {
      type: "cta",
      title: "Give the answers a home",
      text: [
        "Once you've asked, keep it all where the whole family can find it. The Parentkeeping Medical Binder holds your parent's medications, doctors, insurance and documents in one organized place, ready for the next appointment.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not medical, legal or financial advice. Rules for powers of attorney and advance directives vary by state. Talk to your parent's doctor or an elder law attorney about your situation.",
    },
  ],
};
