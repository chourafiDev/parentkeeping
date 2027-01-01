import type { Post } from "./types";

// The store's core problem (one child carrying all the care) had no guide of its own. The cost guide covers splitting money
// and the burnout guide covers the toll; this one covers asking, dividing the jobs, and what to do when the answer is no.
export const siblingsNotHelping: Post = {
  slug: "siblings-not-helping-with-elderly-parents",
  title: "When Siblings Won't Help With Elderly Parents: What to Say and What to Do",
  seo: {
    title: "Siblings Not Helping With Elderly Parents? What to Do",
    description:
      "When siblings won't help with elderly parents, start with one specific ask. Get word-for-word scripts, a list of jobs to share, and what to do if they say no.",
  },
  category: "Family conversations",
  tags: ["Siblings", "Sharing care", "Family meeting"],
  publishedAt: "2027-01-01",
  cover: {
    file: "siblings-not-helping-with-elderly-parents.webp",
    width: 2000,
    height: 1125,
    alt: "Two sisters and a brother talking around a kitchen table with a calendar, working out how to share the care of their elderly parents",
    title: "When siblings won't help with elderly parents",
  },
  sources: [
    "Caregiving with Your Siblings, Family Caregiver Alliance",
    "Holding a Family Meeting, Family Caregiver Alliance",
    "Sharing Caregiving Responsibilities, National Institute on Aging",
    "What Is Long-Distance Caregiving?, National Institute on Aging",
    "When siblings become caregivers, Knowable Magazine",
    "When Siblings Won't Help with Aging Parents, VNS Health",
    "States Spell Out When Adult Children Have a Duty to Care for Parents, National Conference of State Legislatures",
  ],
  body: [
    {
      type: "p",
      text: "You took Mom to the cardiologist, picked up the prescriptions and waited on hold with the insurance company. Your brother sent a thumbs-up.",
    },
    {
      type: "p",
      text: "If your siblings aren't helping with your parents, start with one specific request: a named job, on a named day. “I need more help” is easy to agree with and easy to ignore. If a clear request doesn't work, hold a family meeting. If that doesn't work either, plan the care around the people who do show up.",
    },
    {
      type: "p",
      text: "You're not the only one in this spot. In a 2015 report that surveyed more than 3,300 family caregivers, [43% said they got no help from their brothers or sisters](https://knowablemagazine.org/content/article/mind/2022/when-siblings-become-caregivers).",
    },
    {
      type: "toc",
      items: [
        { label: "Why siblings don't help", to: "Why siblings don't help" },
        { label: "Before you ask", to: "Before you ask: write down what you do" },
        { label: "What to say", to: "What to say to a sibling who isn't helping" },
        { label: "Jobs to hand over", to: "Jobs a sibling can take, near or far" },
        { label: "The family meeting", to: "How to hold a family meeting" },
        { label: "If they still say no", to: "What to do if they still won't help" },
        { label: "Money and resentment", to: "When one sibling does all the work: money and fairness" },
      ],
    },

    { type: "h2", text: "Why siblings don't help" },
    {
      type: "p",
      text: "Sometimes it's selfishness. Often it's something you can work with. The reason matters, because it changes what you ask for.",
    },
    {
      type: "table",
      head: ["What may be going on", "What can help"],
      rows: [
        ["They think you've got it covered", "Show them the list of everything you do in a week"],
        ["They live far away", "Give them phone, paperwork and money jobs"],
        ["They don't believe it's that bad", "Share the doctor's assessment, or ask them to stay for a weekend"],
        ["They can't bear to see your parent decline", "Ask for jobs that don't involve hands-on care"],
        ["They have a painful history with your parent", "Ask for something that isn't time with your parent, and accept a no"],
        ["They offered once and felt criticized", "Hand over a whole job, and let them do it their way"],
      ],
    },
    {
      type: "p",
      text: "Old family roles play a part too. If you were always the responsible one, everyone may assume you still are. The Family Caregiver Alliance points out that being [the responsible one as a child](https://www.caregiver.org/resource/caregiving-with-your-siblings/) doesn't mean you have to accept doing everything now.",
    },

    { type: "h2", text: "Before you ask: write down what you do" },
    {
      type: "p",
      text: "Your siblings probably don't see most of it. For one week, note every job as you do it: the drives, the refills, the 20 minutes on hold, the 2 a.m. phone call. Put a rough time next to each one.",
    },
    { type: "p", text: "Then mark each job with one of three letters:" },
    {
      type: "ul",
      items: [
        "**K for keep.** Jobs you want to do, or that only you can do.",
        "**S for share.** Jobs that someone else could do some of the time.",
        "**G for give away.** Jobs that someone else could take over completely.",
      ],
    },
    {
      type: "p",
      text: "Be honest about the first group. If nobody else buys the right tuna, that may be a job you can let go of. Your “give away” list is what you'll ask from.",
    },

    { type: "h2", text: "What to say to a sibling who isn't helping" },
    {
      type: "p",
      text: "The Family Caregiver Alliance's advice is to [ask directly and be specific](https://www.caregiver.org/resource/caregiving-with-your-siblings/). Hints, complaints and guilt tend to make people defensive. So keep it short, name the job, and ask a question they can answer with yes or no.",
    },
    {
      type: "table",
      head: ["Instead of this", "Try this"],
      rows: [
        ["“You never help with Mom.”", "“Can you take Mom to her eye appointment on Thursday the 14th at 2?”"],
        ["“I can't do this anymore.”", "“I need every other Sunday off. Can you stay with Dad from 10 to 4?”"],
        ["“Must be nice to live so far away.”", "“Can you take over the insurance calls? I'll send you the folder tonight.”"],
        ["“You don't care about Dad.”", "“I'm worn out, and I need your help to keep this going.”"],
        ["“Fine, I'll do it myself.”", "“If that one doesn't work, which of these three could you take?”"],
      ],
    },
    { type: "p", text: "When you get one of the usual answers, you can be kind and still hold your ground:" },
    {
      type: "ul",
      items: [
        "**“Do whatever you think is best.”** “I'd like us to decide this together. I'll send you two options tonight. Can you tell me by Friday which one you prefer?”",
        "**“I'm too busy.”** “I know you are. What could you do that takes an hour a month?”",
        "**“She seems fine to me.”** “I'm glad she had a good day. Could you stay from Friday to Sunday next month, so you see the evenings too?”",
        "**“You're so much better at it.”** “I learned by doing it. I'll write down the steps for you.”",
      ],
    },
    {
      type: "p",
      text: "Ask at a calm moment, not in the middle of a crisis, and talk one to one before you talk as a group. Say thank you when they follow through, even if they did it differently from you.",
    },

    { type: "h2", text: "Jobs a sibling can take, near or far" },
    {
      type: "p",
      text: "Match the job to the person. The National Institute on Aging suggests asking [who is good with numbers, who is confident with medical staff, and who lives close enough](https://www.nia.nih.gov/health/caregiving/sharing-caregiving-responsibilities) for day-to-day tasks.",
    },
    {
      type: "table",
      head: ["If your sibling…", "Jobs to offer"],
      rows: [
        ["Lives nearby", "One regular visit a week, rides to appointments, groceries, yard work, or staying over while you're away"],
        ["Lives far away", "Insurance claims, bills, ordering supplies, researching home care, and joining telehealth visits with your parent's permission"],
        ["Is good with numbers", "Tracking what's spent, reviewing bank statements with permission, and gathering tax papers"],
        ["Is good on the phone", "Scheduling, chasing test results, and keeping the family updated"],
        ["Has money but no time", "Paying for a cleaner, meal delivery, an aide or a weekend of respite care"],
        ["Finds hands-on care too hard", "Cooking, paperwork, home repairs, or a regular phone call with your parent"],
      ],
    },
    {
      type: "p",
      text: "Several of those work from any distance. The National Institute on Aging's list of [jobs for long-distance caregivers](https://www.nia.nih.gov/health/long-distance-caregiving/what-long-distance-caregiving) also includes helping with important paperwork and coming to stay for a few days so you can get away.",
    },
    {
      type: "p",
      text: "Hand over the whole job, not a piece of it. “You're in charge of the pharmacy” takes something off your mind. “Can you pick this up, and I'll tell you when the next one is due?” leaves you as the manager.",
    },

    { type: "h2", text: "How to hold a family meeting" },
    {
      type: "p",
      text: "If one-to-one requests aren't working, or there are more than two of you, meet. A video call is fine. The Family Caregiver Alliance recommends [sending an agenda ahead of time](https://www.caregiver.org/resource/holding-family-meeting/) and inviting everyone who is part of the care, which might include a neighbor or a paid aide.",
    },
    {
      type: "ol",
      items: [
        "**Set a time and an end time.** Forty-five minutes is enough for a first meeting.",
        "**Decide whether your parent joins.** It's their life, so usually yes. If dementia or a painful topic makes that difficult, hold one meeting without them and a second one with them.",
        "**Start with the facts.** What the doctor said, what has changed, and what a normal week looks like.",
        "**Show the job list.** Let people read it before anyone starts talking about who does what.",
        "**Let everyone pick.** Ask “What can you take?” and wait. People tend to keep promises they chose.",
        "**Put a name and a day on each job.** A job with two names on it belongs to nobody.",
        "**Write it down and send it the same day.** Include who's covering when you're away.",
        "**Set the next date.** Once a month works for many families, and again whenever something changes.",
      ],
    },
    {
      type: "p",
      text: "Don't aim for an even split. The Family Caregiver Alliance says there's [probably no fair way to divide the work](https://www.caregiver.org/resource/holding-family-meeting/), and trying to make it equal will fail. Aim for a plan everyone can live with and will actually do.",
    },
    {
      type: "p",
      text: "If you can't get through a meeting without an old argument starting, bring in someone neutral. A social worker, a geriatric care manager, a member of the clergy or a family therapist can keep everyone on the topic.",
    },

    { type: "h2", text: "What to do if they still won't help" },
    {
      type: "p",
      text: "You can ask well and still get a no. At that point, stop spending energy on changing their mind. VNS Health, a home care nonprofit in New York, puts it simply: do [what caregivers without siblings do](https://www.vnshealth.org/patient-family-support/health-library/when-siblings-wont-help-with-aging-parents/), and find help elsewhere.",
    },
    {
      type: "ul",
      items: [
        "**Widen the circle.** Cousins, neighbors, your parent's friends, a faith community. Give them specific jobs too.",
        "**Call the Eldercare Locator.** It's a free public service at 800-677-1116 that connects you with local programs, such as meals, rides and caregiver support.",
        "**Plan real breaks.** [Respite care](/blogs/guides/respite-care) can be a few hours or a few days, and some of it is free or low cost.",
        "**Look at paid help.** If your parent can afford it, [in-home care](/blogs/guides/cost-of-in-home-care) a few hours a week may do more for you than another argument.",
        "**Decide what you can keep doing.** Then say so: “I can do weekdays. From March, weekends need another plan.”",
        "**Keep them informed, briefly.** One short update to everyone, once a month. It leaves the door open and avoids “nobody told me” later.",
      ],
    },
    {
      type: "p",
      text: "Don't stop care suddenly to prove a point. If your parent depends on you, arrange cover before you step back. If you think your parent is being neglected, or a sibling is taking their money, contact your local Adult Protective Services. If anyone is in immediate danger, call 911.",
    },
    {
      type: "p",
      text: "And take your own exhaustion seriously. If you're short-tempered, not sleeping or feeling hopeless, read the signs of [caregiver burnout](/blogs/guides/caregiver-burnout) and talk to your doctor.",
    },

    { type: "h2", text: "When one sibling does all the work: money and fairness" },
    {
      type: "p",
      text: "Resentment grows fastest around money, mostly because nobody talks about it. A few habits help:",
    },
    {
      type: "ul",
      items: [
        "**Count time as well as money.** Keep a simple log of hours and costs that everyone can see. Here's how [siblings can split the cost fairly](/blogs/guides/cost-of-in-home-care#how-siblings-can-split-the-cost-fairly).",
        "**Talk about pay openly.** A parent can sometimes pay a family member for care. Tell your siblings first and [put it in writing](/pages/sample-caregiver-agreement) before any money changes hands, because informal payments can cause problems if your parent later needs Medicaid.",
        "**Be open if you handle the money.** If you hold [power of attorney](/blogs/guides/power-of-attorney-for-elderly-parent), keep detailed records and share them.",
        "**Leave the will to your parent.** If you feel your care should be recognized, raise it with your parent and their attorney while they can still decide, not with your siblings afterward.",
      ],
    },

    {
      type: "signup",
      magnet: "checklists",
      title: "Show your siblings what a day looks like",
      text: [
        "Our free Caregiver Checklists include a daily checklist you can fill in for a week and share, plus a finances and documents list and a self-care check for you. Fillable PDF, sent to your inbox.",
      ],
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "Can I legally make my siblings help with our parents?",
          a: "Generally, no. You usually can't force a brother or sister to provide care. Some states have “filial responsibility” laws that can require adult children to help pay for a parent who can't afford their own care, but they're [rarely used](https://www.ncsl.org/resources/map-monday-states-spell-out-when-adult-children-have-a-duty-to-care-for-parents/maptype), and the rules vary. An elder-law attorney can tell you how it works in your parent's state.",
        },
        {
          q: "How do you deal with siblings who don't help with elderly parents?",
          a: "Write down everything you do, pick one job to give away, and ask for it directly with a day and time. If that fails, hold a family meeting with an agenda. If they still refuse, build your plan around other relatives, community programs and paid help.",
        },
        {
          q: "Should siblings share caregiving equally?",
          a: "An equal split rarely works, because distance, health, jobs and money differ. What matters more is that everyone contributes something, everyone knows who does what, and the person doing most of it gets regular time off.",
        },
        {
          q: "What if my sibling criticizes how I care for our parent but doesn't help?",
          a: "Check first whether there's a useful point in it. Then offer them the job: “You're right that Dad needs to get out more. Can you take him on Wednesdays?” If they turn it down, you can say you'll make the call this time.",
        },
        {
          q: "Is it okay to stop being my parent's caregiver?",
          a: "Yes. You're allowed to have limits. What matters is that your parent isn't left without care. Give notice, arrange who takes over, and ask your parent's doctor or the Eldercare Locator (800-677-1116) about other options.",
        },
      ],
    },

    {
      type: "cta",
      title: "Make the work visible, then share it",
      text: [
        "The Parentkeeping Family Care System includes a Family Meeting Kit with a 45-minute agenda and calm words for the first conversation. It also has a shared Google Sheet with a job board, a weekly rota, and a log of hours and costs, so every sibling sees the same thing. One price, no app, no subscription.",
      ],
      button: { label: "See the Family Care System", href: "/products/family-care-system" },
    },
    {
      type: "small",
      text: "General information only, not medical, legal or financial advice. Family support and Medicaid rules vary by state, so check with an elder-law attorney before anyone is paid or money is moved.",
    },
  ],
};
