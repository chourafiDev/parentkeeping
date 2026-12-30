import type { Post } from "./types";

// The hub guide: links to every other guide and product, and they link back
// (the "Part of our complete guide" line on each post). Link each new guide here too.
export const caringForParentsAtHome: Post = {
  slug: "caring-for-elderly-parents-at-home",
  title: "Caring for Elderly Parents at Home: The Complete Guide",
  seo: {
    title: "Caring for Elderly Parents at Home: The Complete Guide",
    description:
      "How to care for an elderly parent at home, step by step: the help they need, safety, paperwork, sharing the work, paid help and your own health.",
  },
  category: "Start here",
  tags: ["Caring at home", "Getting started", "Sharing the work"],
  pillar: true,
  publishedAt: "2026-12-08",
  cover: {
    file: "caring-for-elderly-parents-at-home.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter helping her elderly mother at home, reviewing a care binder together on the living room sofa",
    title: "Caring for elderly parents at home",
  },
  sources: [
    "Caregiving in the U.S. 2025, AARP and NAC",
    "Older Adult Falls Data, CDC",
    "Older Adult Falls Facts, CDC",
    "Fall risk factors, CDC",
    "Getting Your Affairs in Order, National Institute on Aging",
    "Advance Directives, National Cancer Institute",
    "When siblings become caregivers, Knowable Magazine",
  ],
  body: [
    {
      type: "p",
      text: "Caring for an elderly parent at home usually works best when you do nine things in order: find out what help they really need, talk with them, get their information in one place, make the house safer, sort out the legal papers, share the work fairly, add paid help where it's needed, protect your own health, and know when home is no longer the right place.",
    },
    {
      type: "p",
      text: "You're far from alone. 63 million Americans are family caregivers, and nearly 1 in 4 of them give 40 or more hours of care a week ([AARP and the National Alliance for Caregiving, 2025](https://www.aarp.org/caregiving/basics/caregiving-in-us-survey-2025.html)). This guide walks through each step, with links to our detailed guides and free printables.",
    },
    {
      type: "toc",
      items: [
        { label: "1. What help they need", to: "1. Find out what help your parent really needs" },
        { label: "2. Talk with your parent", to: "2. Talk with your parent, not about them" },
        { label: "3. Get everything in one place", to: "3. Get everything in one place" },
        { label: "4. Make the home safer", to: "4. Make the home safer" },
        { label: "5. Legal and money papers", to: "5. Sort out the legal and money papers" },
        { label: "6. Share the work", to: "6. Share the work fairly" },
        { label: "7. Paid help and costs", to: "7. Add paid help where it's needed" },
        { label: "8. Dementia", to: "8. If your parent has dementia" },
        { label: "9. Your own health", to: "9. Look after yourself too" },
        { label: "When home isn't right", to: "When home is no longer the right place" },
        { label: "FAQ", to: "FAQ" },
      ],
    },

    { type: "h2", text: "1. Find out what help your parent really needs" },
    { type: "p", text: "Start with facts, not worries. Care professionals sort daily needs into two groups:" },
    {
      type: "ul",
      items: [
        "**Activities of daily living (ADLs):** bathing, dressing, eating, using the toilet, getting in and out of bed or a chair, and continence.",
        "**Instrumental activities (IADLs):** cooking, shopping, cleaning, managing medications, paying bills, using the phone and getting to appointments.",
      ],
    },
    {
      type: "p",
      text: "Most parents need help with IADLs first. Help with ADLs usually means more hands-on care. Spend a few days [noticing what's getting harder](/blogs/guides/signs-elderly-parent-needs-help), and ask your parent's doctor for an assessment. If you're not sure where to start, our free [Caregiver Checklists](/pages/caregiver-checklists) include a daily checklist and 30 questions to ask your parent.",
    },
    { type: "signup", magnet: "checklists" },

    { type: "h2", text: "2. Talk with your parent, not about them" },
    {
      type: "p",
      text: "The best home care plan is one your parent helped choose. Start with what they want to keep doing, ask what's getting harder, and offer choices rather than ultimatums. Expect more than one conversation, and if the answer keeps being no, see what to do when an [elderly parent refuses help](/blogs/guides/elderly-parent-refuses-help).",
    },
    {
      type: "p",
      text: "How you say it matters as much as what you say. Our guide to [8 things not to say to your aging parents](/blogs/guides/things-not-to-say-to-aging-parents) covers the phrases that backfire and what to say instead.",
    },

    { type: "h2", text: "3. Get everything in one place" },
    {
      type: "p",
      text: "Most of the stress of caring for a parent is the details: eight medications, four doctors, refill dates, insurance cards, the neighbor with a key. Write it all down once, in one place anyone in the family can find.",
    },
    {
      type: "ul",
      items: [
        "**Medications first.** One master list of every prescription, over-the-counter medicine and supplement, exactly as the label says. Our guide to [managing multiple medications](/blogs/guides/manage-multiple-medications) explains how, and the free [Medication List](/pages/free-medication-list) gives you the pages.",
        "**Then everything else:** doctors and specialists, appointments, insurance, where important papers are kept, and who to call. That's what our [Medical Binder for an Elderly Parent](/products/medical-binder) is for.",
        "**An emergency page on top.** If a paramedic arrives, they need the essentials on one sheet. The [Emergency Binder](/products/emergency-binder) is built around that page.",
      ],
    },

    { type: "h2", text: "4. Make the home safer" },
    {
      type: "p",
      text: "Falls are the leading cause of injury for adults 65 and older, and about 1 in 4 report falling each year (CDC). Less than half tell their doctor, and falling once doubles the chance of falling again (CDC).",
    },
    { type: "p", text: "A weekend of changes goes a long way. Walk through every room with our [home safety checklist for seniors](/blogs/guides/home-safety-checklist-for-seniors), starting with:" },
    {
      type: "ul",
      items: [
        "Remove throw rugs and clutter from walkways",
        "Add grab bars by the toilet and in the shower, and a shower chair",
        "Put bright lights on stairs and night lights from bedroom to bathroom",
        "Fix broken or uneven steps; add railings on both sides of stairs",
        "Move everyday items to waist height so there's no climbing",
        "Check shoes: closed heels and non-slip soles",
      ],
    },
    {
      type: "p",
      text: "Ask the doctor or pharmacist whether any of your parent's medications affect balance; the CDC lists some sedatives, antidepressants and even over-the-counter medicines among fall risk factors (CDC). Ask too about a balance or strength program. Sudden confusion or new falls can also come from an infection, so learn the [UTI symptoms in elderly](/blogs/guides/uti-in-elderly) parents.",
    },

    { type: "h2", text: "5. Sort out the legal and money papers" },
    {
      type: "p",
      text: "These documents let someone act for your parent if they can't. They're far easier to sign while your parent is well and can say what they want:",
    },
    {
      type: "ul",
      items: [
        "**[Durable power of attorney for finances](/blogs/guides/power-of-attorney-for-elderly-parent):** names someone to handle money and legal tasks, and stays in place if your parent can no longer make decisions (National Institute on Aging).",
        "**Durable power of attorney for health care** (also called a health care proxy): names someone to make medical decisions if your parent can't (National Cancer Institute).",
        "**Living will:** says what treatment your parent would or wouldn't want.",
        "**HIPAA authorization:** lets doctors talk with you.",
        "**A will,** and a list of where accounts and important papers are kept (never the passwords themselves).",
      ],
    },
    {
      type: "p",
      text: "Rules differ by state, so an elder-law attorney is worth the fee. If long-term care Medicaid may be needed, learn the [Medicaid spend down and look-back rules](/blogs/guides/medicaid-spend-down-look-back) before anyone moves money. If you pay for much of your parent's support, you may be able to [claim your parent as a dependent](/blogs/guides/claim-parent-as-dependent) at tax time. Keep copies in the binder and tell your siblings where the originals are.",
    },

    { type: "h2", text: "6. Share the work fairly" },
    {
      type: "p",
      text: "In a survey of more than 3,300 family caregivers, 43% said their siblings gave no help (Knowable Magazine). When one person carries everything, it doesn't last.",
    },
    {
      type: "ul",
      items: [
        "**List every job,** from weekly pill organizers to Medicare paperwork to Sunday visits.",
        "**Hold one family meeting** to split the jobs and the costs. Siblings who live far away can take the phone and paperwork jobs.",
        "**Name the job and the date:** “You handle Dad's refills each month” works; “let me know if you need anything” doesn't.",
        "**Count time as well as money,** and write the split down where everyone can see it.",
        "**If a family member is paid** for care from your parent's money, put it in a written [caregiver agreement](/products/caregiver-agreement-template). Our guide to [getting paid for caring for an elderly parent](/blogs/guides/get-paid-caring-for-parent) explains the six ways family caregivers are paid.",
      ],
    },

    { type: "h2", text: "7. Add paid help where it's needed" },
    { type: "p", text: "You don't have to choose between doing it all and a nursing home. Most families build a mix:" },
    {
      type: "ul",
      items: [
        "**A few hours a week:** a home care aide for bathing, meals or errands",
        "**Adult day programs:** company and activities for your parent, a break for you",
        "**Overnight or 24-hour care** when nights are no longer safe; see [24-hour home care for an elderly parent](/blogs/guides/24-hour-care-at-home)",
        "**Respite care:** short breaks for the family caregiver",
      ],
    },
    {
      type: "p",
      text: "Home care costs add up quickly. Our guide to the [cost of in-home care for elderly parents](/blogs/guides/cost-of-in-home-care) gives current national prices and explains what Medicare and Medicaid do and don't cover. After a hospital stay or a fall, ask [does Medicare cover home health care](/blogs/guides/does-medicare-cover-home-health-care): it often pays in full for part-time nursing and therapy. Your local Area Agency on Aging can tell you what help is available near your parent; find it through the Eldercare Locator at 1-800-677-1116. Weighing a move? Compare [in-home care vs assisted living](/blogs/guides/in-home-care-vs-assisted-living) on cost, safety and lifestyle, and see [how to pay for assisted living](/blogs/guides/how-to-pay-for-assisted-living) or [how to pay for nursing home care](/blogs/guides/how-to-pay-for-nursing-home-care).",
    },

    { type: "h2", text: "8. If your parent has dementia" },
    {
      type: "p",
      text: "[Dementia care at home](/blogs/guides/dementia-caregiver-tips) changes the work: routines matter more, nights can be harder, and arguing rarely helps. Two skills make the biggest difference: keeping a steady daily routine, and redirecting rather than correcting. Our guide to [useful distraction techniques for dementia caregivers](/blogs/guides/dementia-distraction-techniques) covers 12 of them, plus repeated questions and sundowning, and [the 7 stages of dementia](/blogs/guides/stages-of-dementia) explains what to expect, through [end-stage dementia](/blogs/guides/end-stage-dementia-hospice) and hospice. The Alzheimer's Association's free 24/7 Helpline is at 800-272-3900.",
    },

    { type: "h2", text: "9. Look after yourself too" },
    {
      type: "p",
      text: "Caring for a parent at home is a marathon, and the person doing the caring needs care too. Watch for tiredness that sleep doesn't fix, snapping at people you love, and pulling away from friends. These are early signs of [caregiver burnout](/blogs/guides/caregiver-burnout). Our free 2-minute [Caregiver Burnout Quiz](/pages/caregiver-burnout-quiz) helps you check where you are. Even a few hours off a week helps. Here's how [respite care for family caregivers](/blogs/guides/respite-care) works and who pays for it.",
    },
    { type: "p", text: "**If you're in crisis or thinking about harming yourself, call or text 988** (US) or call 911." },

    { type: "h2", text: "When home is no longer the right place" },
    { type: "p", text: "Staying home is what most parents want. But consider assisted living, memory care or a nursing home if:" },
    {
      type: "ul",
      items: [
        "Your parent needs more care than the family and paid help can safely give",
        "Nights are unsafe and 24-hour care at home costs more than they can afford",
        "Your parent is isolated or unsafe even with help",
        "The family caregivers are burning out",
      ],
    },
    { type: "p", text: "Moving isn't giving up. It can let you go back to being a son or daughter, not a full-time scheduler." },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "How do I start caring for an elderly parent at home?",
          a: "Start by writing down what your parent needs help with, ask their doctor for an assessment, and talk with your parent about what they want. Then get their medications and key information in one place and decide who in the family will do what.",
        },
        {
          q: "What is the hardest part of caring for elderly parents?",
          a: "For many families, it's doing it alone. In one survey of more than 3,300 family caregivers, 43% said their siblings gave no help. Sharing specific jobs early makes the biggest difference.",
        },
        {
          q: "What documents do I need when caring for an elderly parent?",
          a: "Usually a durable power of attorney for finances, a durable power of attorney for health care (health care proxy), a living will, a HIPAA authorization and a will. An elder-law attorney in your parent's state can prepare them.",
        },
        {
          q: "How can I make my parent's home safer?",
          a: "Start with falls: remove throw rugs, add grab bars and a shower chair, light the stairs and the path to the bathroom, and ask the doctor whether any medications affect balance.",
        },
        {
          q: "Can I get paid for caring for my elderly parent at home?",
          a: "Sometimes, through Medicaid self-directed care, structured family caregiving, VA programs, or your parent paying you under a written caregiver agreement.",
        },
        {
          q: "When should an elderly parent stop living alone?",
          a: "When they can't safely manage daily tasks even with help, they've had repeated falls, they wander or get lost, or nights are no longer safe. Their doctor can help you decide.",
        },
      ],
    },

    {
      type: "cta",
      title: "Start free.",
      text: ["Get the free [Medication List](/pages/free-medication-list) and the [Caregiver Checklists](/pages/caregiver-checklists)."],
    },
    {
      type: "cta",
      title: "Then put it all in one place, shared fairly.",
      text: [
        "The Parentkeeping Family Care System includes the Medical Binder, a shared Google Sheet for medications, jobs and each sibling's share of the costs, the Family Caregiver Agreement Template and a Family Meeting Kit. One price, no app, no subscription.",
      ],
      button: { label: "See the Family Care System", href: "/products/family-care-system" },
    },
    {
      type: "small",
      text: "General information only, not medical, legal or financial advice. Every family's situation is different, so check with the professionals involved in your parent's care.",
    },
  ],
};
