import type { Post } from "./types";

// Legal topic: keep the not-legal-advice line, quote no fee as guaranteed, and
// send readers to an elder-law attorney or legal aid. The Caregiver Agreement is
// a separate document, never presented as a power of attorney.
export const powerOfAttorney: Post = {
  slug: "power-of-attorney-for-elderly-parent",
  title: "Power of Attorney for an Elderly Parent: How to Get One (and What It Covers)",
  seo: {
    title: "Power of Attorney for an Elderly Parent: How to Get One",
    description:
      "How to get power of attorney for an elderly parent: the types you need, the steps, what it costs, and what to do if your parent can no longer sign.",
  },
  category: "Legal",
  tags: ["Power of attorney", "Legal papers", "Dementia"],
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-30",
  cover: {
    file: "power-of-attorney-for-elderly-parent.webp",
    width: 2000,
    height: 1125,
    alt: "Adult son and his elderly father reviewing power of attorney documents at a kitchen table",
    title: "Power of attorney for an elderly parent",
  },
  sources: [
    "Getting Your Affairs in Order, National Institute on Aging",
    "Advance Directives, National Cancer Institute",
    "Representative Payee FAQs, Social Security Administration",
    "Fiduciary Program, US Department of Veterans Affairs",
    "Managing Someone Else's Money, CFPB",
    "How much do elder law attorneys charge, Elder Needs Law",
  ],
  body: [
    {
      type: "p",
      text: "A power of attorney is a legal document in which your parent names someone they trust (the “agent”) to make decisions for them. Most families need two: a durable financial power of attorney for money and legal matters, and a health care power of attorney for medical decisions. Your parent has to sign them while they can still understand what they're signing, so the best time to get one is now, while they're well.",
    },
    {
      type: "p",
      text: "This guide explains the types, how to get one step by step, what it costs, what it doesn't cover, and what to do if your parent can no longer sign.",
    },

    { type: "h2", text: "Why your parent needs one now" },
    {
      type: "p",
      text: "If your parent has a stroke, a fall or a dementia diagnosis and can no longer manage their affairs, banks and doctors can't simply take instructions from you, even as their child. Without a power of attorney, the family may have to go to court for a guardianship or conservatorship, which is slower, costs more, and takes the choice away from your parent.",
    },
    { type: "p", text: "A power of attorney lets your parent choose, in advance, who acts for them and how. If dementia is a worry, set it up in the [early stages of dementia](/blogs/guides/stages-of-dementia), while your parent can still sign." },

    { type: "h2", text: "The types of power of attorney" },
    {
      type: "table",
      head: ["Type", "What it covers", "When it works"],
      rows: [
        ["Durable financial power of attorney", "Bank accounts, bills, taxes, property, insurance and other money and legal matters", "From signing, and it keeps working if your parent loses capacity"],
        ["Health care power of attorney (health care proxy, medical power of attorney)", "Medical decisions if your parent can't make them", "Only when your parent can't decide for themselves"],
        ["Springing power of attorney", "Like a durable POA, but it “springs” into effect only when a doctor confirms incapacity", "Later, after the trigger; can cause delays at banks"],
        ["General (non-durable) power of attorney", "Broad money and legal powers", "Ends if your parent loses capacity, so it's rarely enough for aging parents"],
        ["Limited power of attorney", "One task, such as selling a house", "Until that task is done"],
      ],
    },
    {
      type: "p",
      text: "The word that matters most is **durable**. A durable power of attorney stays in place if your parent becomes unable to make their own decisions. The [National Institute on Aging](https://www.nia.nih.gov/health/advance-care-planning/getting-your-affairs-order-checklist-documents-prepare-future) explains that one for finances names someone to make financial decisions when your parent can't. A health care power of attorney names someone to make medical decisions when your parent can't ([National Cancer Institute](https://www.cancer.gov/about-cancer/managing-care/advance-directives)). Many families also sign a living will (what treatment your parent wants) and a HIPAA authorization (so doctors can talk with you) at the same time.",
    },

    { type: "h2", text: "How to get power of attorney for an elderly parent" },
    {
      type: "ol",
      items: [
        "**Talk with your parent first.** It's their document and their choice. Frame it as planning, not a takeover: “If something happened, who would you want to handle your bills and talk to your doctors?” Our guide to [what not to say to aging parents](/blogs/guides/things-not-to-say-to-aging-parents) can help.",
        "**Choose the agent and a backup.** Pick someone trustworthy, organized and willing, ideally nearby. Name a successor agent in case the first can't serve. Some families name co-agents, but that can slow decisions.",
        "**Decide what powers to give.** For example: paying bills, managing investments, selling property, dealing with taxes, applying for benefits. Gifting and paying family members are powers that need extra thought ([see below](#your-duties-as-the-agent)).",
        "**Use your parent's state's rules.** Every state has its own requirements, and many have a statutory form. An elder-law attorney, or legal aid for low-income seniors, can draft documents that banks and hospitals in your parent's state will accept.",
        "**Sign it properly.** Most states require a notary for a financial power of attorney, and many require witnesses for a health care power of attorney. Your parent must be able to understand what they're signing.",
        "**Make copies and tell people.** Give copies to the agent, the bank, your parent's doctors and the pharmacy. Keep the original somewhere safe and note where it is.",
      ],
    },

    { type: "h2", text: "What does it cost?" },
    {
      type: "p",
      text: "Costs vary by state and by how complex your parent's affairs are. Free statutory forms exist in many states, and legal aid programs help low-income older adults. Many elder-law attorneys charge a flat fee for a package of planning documents; hourly rates vary widely. One Florida firm says most elder law practices there charge $100 to $500 an hour ([Elder Needs Law](https://www.elderneedslaw.com/blog/how-much-do-elder-law-attorneys-charge-and-why-its-worth-it)). A guardianship case later, without these documents, usually costs far more.",
    },
    {
      type: "p",
      text: "**Free online forms:** they can work for simple situations, but a form that doesn't meet your state's signing rules may be refused just when you need it. If your parent has a house, significant savings, or may need Medicaid later, use an attorney.",
    },

    { type: "h2", text: "What a power of attorney doesn't cover" },
    {
      type: "ul",
      items: [
        "**Social Security.** Social Security doesn't accept a power of attorney for managing benefits. If your parent can't manage their benefits, you have to apply to be their representative payee, even if you already hold a power of attorney ([Social Security Administration](https://www.ssa.gov/payee/faqrep.htm)).",
        "**VA benefits.** The VA has its own [fiduciary program](https://www.benefits.va.gov/fiduciary/) for veterans who can't manage their benefits.",
        "**Decisions after death.** A power of attorney ends when your parent dies. The will and the executor take over.",
        "**Overriding your parent.** While your parent still has capacity, they make their own decisions, and they can change or cancel the power of attorney.",
      ],
    },

    { type: "h2", text: "Your duties as the agent" },
    {
      type: "p",
      text: "An agent is a fiduciary: you must act in your parent's best interest, not your own. The Consumer Financial Protection Bureau's free guide, “Managing Someone Else's Money: Help for Agents Under a Power of Attorney”, sets out the rules ([CFPB](https://www.consumerfinance.gov/consumer-tools/managing-someone-elses-money/)). In short:",
    },
    {
      type: "ul",
      items: [
        "Keep your parent's money separate from yours. Never put it in your own account.",
        "Keep records and receipts of every payment you make for your parent.",
        "Act only within the powers the document gives you.",
        "Use your parent's money for your parent's needs, including their care. If a move is coming, see [how to pay for assisted living](/blogs/guides/how-to-pay-for-assisted-living).",
        "Don't pay yourself or give gifts unless the document clearly allows it. Gifts can also trigger a penalty under the [Medicaid look-back period](/blogs/guides/medicaid-spend-down-look-back). If you're also caring for your parent and they want to pay you, put it in a separate written [caregiver agreement](/products/caregiver-agreement-template) reviewed by an attorney. Our guide to [getting paid for caring for an elderly parent](/blogs/guides/get-paid-caring-for-parent) explains why.",
      ],
    },

    { type: "h2", text: "Power of attorney and siblings" },
    {
      type: "p",
      text: "Being the agent can strain family relationships, especially if siblings feel shut out or suspect money is being misused. Simple habits prevent most of it:",
    },
    {
      type: "ul",
      items: [
        "Tell everyone who the agent is, and why your parent chose them.",
        "Share a simple monthly summary of the bills paid and the account balances.",
        "Split the other jobs fairly. The agent handles money and paperwork; others can take appointments, visits and meals.",
      ],
    },

    { type: "h2", text: "What if your parent can no longer sign?" },
    {
      type: "p",
      text: "If your parent has advanced dementia or has lost capacity, it may be too late for a power of attorney. In early dementia, many people can still sign if they understand the document, so talk to an attorney quickly. If your parent can't sign, the usual route is guardianship or conservatorship: a court appoints someone to make decisions, with court oversight and reports. An elder-law attorney in your parent's state can explain the process.",
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "How do I get power of attorney for my elderly parent?",
          a: "Your parent has to sign it. Talk with them, choose the agent and powers, have the documents prepared under your parent's state law (by an attorney or using the state's statutory form), and sign with the notary or witnesses your state requires.",
        },
        {
          q: "Can I get power of attorney if my parent has dementia?",
          a: "Often yes in the early stages, if your parent still understands what they're signing. If they no longer can, you'll usually need to apply to a court for guardianship or conservatorship.",
        },
        {
          q: "What's the difference between durable and medical power of attorney?",
          a: "A durable financial power of attorney covers money and legal matters and keeps working if your parent loses capacity. A medical (health care) power of attorney covers health care decisions when your parent can't make them.",
        },
        {
          q: "Does a power of attorney need to be notarized?",
          a: "In most states, a financial power of attorney must be notarized, and health care powers of attorney often need witnesses. The rules depend on your parent's state.",
        },
        {
          q: "Can a power of attorney be used for Social Security?",
          a: "No. Social Security requires a representative payee to manage a beneficiary's payments, even if you hold a power of attorney.",
        },
        {
          q: "Can the agent pay themselves for caregiving?",
          a: "Only if the document allows it and the payments are fair and recorded. A separate written caregiver agreement, reviewed by an attorney, protects your parent and you.",
        },
        {
          q: "Can a parent cancel a power of attorney?",
          a: "Yes. While your parent has capacity, they can revoke it at any time, usually in writing, and should tell the agent and anyone holding a copy.",
        },
      ],
    },

    {
      type: "cta",
      title: "Know where every document is.",
      text: [
        "The Emergency Binder for an Aging Parent includes a legal documents locator: where the original power of attorney, health care proxy, living will and HIPAA release are kept, and who has copies.",
      ],
      button: { label: "See the Emergency Binder", href: "/products/emergency-binder" },
    },
    {
      type: "cta",
      title: "Keep the agent's work visible to the family.",
      text: [
        "The Parentkeeping Family Care System includes a shared Google Sheet with a cost tracker each sibling can see, a job board, the Family Caregiver Agreement Template and a Family Meeting Kit. One price, no app, no subscription.",
      ],
      button: { label: "See the Family Care System", href: "/products/family-care-system" },
    },
    {
      type: "small",
      text: "General information only, not legal advice. Power of attorney rules differ by state. Talk with an elder-law attorney or legal aid program in your parent's state before signing anything.",
    },
  ],
};
