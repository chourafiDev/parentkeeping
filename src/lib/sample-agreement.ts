// Free sample page: /pages/sample-caregiver-agreement. A short, filled-in example
// that leads to the $19 Caregiver Agreement Template (change the price here if it
// changes there). The people, hours and rate are made up. Legal and tax points
// repeat what the "get paid" and Medicaid guides already source; recheck them together.

import type { Block } from "./blog/types";
import { PRODUCT_PATHS } from "./catalog";

export const SAMPLE_PATH = "/pages/sample-caregiver-agreement";
export const TEMPLATE_PATH = PRODUCT_PATHS["caregiver-agreement"];

export const SAMPLE_SEO = {
	title: "Sample Caregiver Agreement: Free Family Contract Example",
	description:
		"Read a free sample caregiver agreement for a family member, filled in from start to finish. See what each part of the contract means and what to change.",
};

export const SAMPLE_H1 = "Sample Caregiver Agreement for a Family Member";

export const SAMPLE_INTRO = [
	"This is a free sample caregiver agreement between a mother and the daughter who looks after her. It's filled in, so you can see what a finished one says. Read it here, copy the wording that fits, and change the details to match your family. No email needed.",
	"You may also see it called a caregiver contract, a personal care agreement or an elder care agreement. The names are used for the same thing: a written record of what care is given, for how many hours, and what's paid.",
];

export type SampleClause = { title: string; text?: string[]; items?: string[] };

/** Eight clauses, against the template's 17 sections. */
export const SAMPLE_AGREEMENT: { title: string; note: string; clauses: SampleClause[]; signatures: { role: string; name: string }[] } = {
	title: "Family Caregiver Agreement",
	note: "Example only. The people, dates and amounts are made up.",
	clauses: [
		{
			title: "Who this agreement is between",
			text: [
				"This agreement is between Ruth Bennett (“the Parent”), of Columbus, Ohio, and her daughter Anna Bennett (“the Caregiver”), also of Columbus, Ohio.",
			],
		},
		{
			title: "Start date",
			text: ["This agreement starts on March 3, 2027. It covers care given from that date on. Care given before that date is not covered and will not be paid for."],
		},
		{
			title: "Care to be given",
			text: ["The Caregiver will help the Parent at the Parent's home with:"],
			items: [
				"Rides to medical appointments, and going in with her when asked",
				"Grocery shopping, and cooking four dinners a week",
				"Laundry and light housekeeping",
				"Picking up prescriptions",
				"Help with bathing and dressing on Monday, Wednesday and Friday",
			],
		},
		{
			title: "Hours",
			text: ["The Caregiver will give about 20 hours of care a week, usually Monday to Friday from 2 p.m. to 6 p.m. Hours can change from week to week if both agree."],
		},
		{
			title: "Pay",
			text: [
				"The Parent will pay the Caregiver $20 an hour, every two weeks, by check, for hours already worked. For a usual two weeks of 40 hours, that is $800 before any taxes.",
				"The rate was chosen after comparing what three local home care agencies charge for similar help.",
			],
		},
		{
			title: "Records",
			text: ["The Caregiver will write down the date, hours and tasks for each day of care. Both will keep a copy of this log and a record of every payment."],
		},
		{
			title: "Changes",
			text: ["Any change to the care, hours or pay will be written down, dated and signed by both before it starts. Both will review this agreement every six months."],
		},
		{
			title: "Ending the agreement",
			text: ["Either person can end this agreement with 14 days' written notice. The Parent will pay for all care given up to the last day."],
		},
	],
	signatures: [
		{ role: "The Parent", name: "Ruth Bennett" },
		{ role: "The Caregiver", name: "Anna Bennett" },
	],
};

export const SAMPLE_CTA = {
	title: "Ready to write your own?",
	text: "The Family Caregiver Agreement Template gives you the blanks to fill in, the parts this sample leaves out, and an editable Word copy for your attorney. $19, instant download.",
	button: "See the Agreement Template",
	image: { src: "/images/pages/caregiver-agreement/agreement-03-the-agreement.jpg", alt: "Two pages of the Family Caregiver Agreement Template, with the people, care location and start date filled in" },
};

export const SAMPLE_FAQ = [
	{
		q: "Is this sample caregiver agreement really free?",
		a: "Yes. The full sample is on this page, and you can copy the wording for your own family. It's an example, not a finished contract for your state, so have an elder-law attorney review your version before anyone signs.",
	},
	{
		q: "Is a caregiver contract the same as a personal care agreement?",
		a: "In everyday use, yes. Caregiver contract, caregiver agreement, personal care agreement and elder care agreement all describe a written arrangement for care. Your state's Medicaid office or your attorney may prefer one name.",
	},
	{
		q: "Does a family caregiver agreement need to be notarized?",
		a: "It depends on your state and your situation. Ask the attorney who reviews it whether you need a notary or witnesses.",
	},
	{
		q: "Can the agreement cover care I've already given?",
		a: "Usually not in a way that protects your parent if they later apply for Medicaid. Payments for past care are generally treated as gifts. Sign the agreement first, then start the paid care.",
	},
	{
		q: "Can I sign for my parent if I have power of attorney?",
		a: "Ask an elder-law attorney first. If you're also the caregiver, you'd be signing on both sides and approving your own pay. Read more about [power of attorney for an elderly parent](/blogs/guides/power-of-attorney-for-elderly-parent).",
	},
];

/** Everything under the sample. */
export const SAMPLE_BODY: Block[] = [
	{ type: "h2", text: "What to change in the sample" },
	{
		type: "ul",
		items: [
			"**The care.** List the real tasks. “Rides to appointments and four dinners a week” is much clearer than “help around the house.”",
			"**The hours.** Use a normal week, not your best or worst one.",
			"**The rate.** The $20 is only an example. Check what home care costs near your parent, keep the rate at or below it, and write down where you looked. Our guide to the [cost of in-home care](/blogs/guides/cost-of-in-home-care) is a starting point.",
			"**The start date.** Sign before the paid care begins. An agreement usually can't make up for care you've already given.",
			"**The notice period.** Choose enough days to find other help.",
		],
	},
	{ type: "h2", text: "Why the details matter" },
	{
		type: "p",
		text: "If your parent applies for Medicaid to pay for long-term care, most states look back at five years of payments. Money paid to a family member without a written agreement can be treated as a gift, and that can delay coverage. Our [Medicaid look-back guide](/blogs/guides/medicaid-spend-down-look-back) explains how.",
	},
	{
		type: "p",
		text: "Elder-law attorneys at the [Special Needs Alliance](https://specialneedsalliance.org/wp-content/uploads/2024/12/The-Pitfalls-of-Paying-Family-Members-to-Provide-Care.pdf) also suggest a letter from your parent's doctor confirming the care is needed. Keep it with the agreement.",
	},
	{
		type: "p",
		text: "Pay for care is usually taxable income, and your parent may count as a household employer ([IRS Topic 756](https://www.irs.gov/taxtopics/tc756)). Talk to a tax professional before the first payment.",
	},
	{ type: "h2", text: "Free sample or $19 template?" },
	{
		type: "p",
		text: "The sample shows how an agreement reads. If your arrangement is simple, it may be enough to take to an attorney. The template is for writing your own without starting from a blank page.",
	},
	{
		type: "table",
		head: ["What you get", "Free sample", "$19 template"],
		rows: [
			["Format", "Text on this page", "Fillable PDF and editable Word document"],
			["Agreement", "8 short clauses, filled in as an example", "17 sections, with blanks and tick boxes"],
			["Live-in care, backup care, emergencies and privacy", "Not covered", "Included"],
			["Time and payment logs", "Mentioned only", "Included, ready to fill in"],
			["Signature page", "Parent and caregiver", "Adds space for witnesses, a notary and the attorney's review"],
			["Before you sign", "The tips above", "Six questions to settle as a family, and 14 to ask an attorney"],
			["For your siblings", "Not included", "A one-page “What We Agreed” summary"],
		],
		note: "Neither one is legal advice or written for your state. Have an elder-law attorney review the agreement before anyone signs.",
	},
	{ type: "h2", text: "Questions families ask" },
	{ type: "faq", items: SAMPLE_FAQ },
];
