// Free sample page: /pages/sample-caregiver-agreement. A short, filled-in example
// that leads to the $19 Caregiver Agreement Template (change the price here if it
// changes there). The people, hours and rate are made up. Every legal and tax point
// was read in the source it links to on Dec 30, 2026. Recheck every December: the IRS
// wage threshold ($3,100 is the 2027 figure) and the Georgia and Indiana rules.

import type { Block } from "./blog/types";
import { PRODUCT_PATHS } from "./catalog";

export const SAMPLE_PATH = "/pages/sample-caregiver-agreement";
export const TEMPLATE_PATH = PRODUCT_PATHS["caregiver-agreement"];

export const SAMPLE_SEO = {
	title: "Sample Caregiver Agreement: Free Family Contract Example",
	description:
		"Read a free sample caregiver agreement for a family member, filled in from start to finish. See what each part of the contract means and what to change.",
};

/** Bump `updated` only when the content really changes. */
export const SAMPLE_DATES = { published: "2026-12-30", updated: "2026-12-30" };

export const SAMPLE_H1 = "Sample Caregiver Agreement for a Family Member";

export const SAMPLE_INTRO = [
	"A caregiver agreement is a written contract between a person who needs care and the person who gives it. It says what care is given, for how many hours, and what's paid. It's also called a caregiver contract, a personal care agreement or an elder care contract.",
	"Below is a free sample between a mother and the daughter who looks after her. It's filled in, so you can see what a finished one says. Copy the wording that fits and change the details to match your family. No email needed.",
];

export type SampleClause = { title: string; text?: string[]; items?: string[] };

/** Nine clauses, against the template's 17 sections. */
export const SAMPLE_AGREEMENT: { title: string; note: string; clauses: SampleClause[]; signatures: { role: string; name: string }[] } = {
	title: "Family Caregiver Agreement",
	note: "Example only. The people, dates and amounts are made up, and it isn't written to any one state's rules.",
	clauses: [
		{
			title: "Who this agreement is between",
			text: [
				"This agreement is between Ruth Bennett (“the Parent”), of Columbus, Ohio, and her daughter Anna Bennett (“the Caregiver”), also of Columbus, Ohio.",
			],
		},
		{
			title: "Start date and length",
			text: ["This agreement starts on March 3, 2027. It covers care given from that date on. Care given before that date is not covered and will not be paid for.", "It lasts for one year, unless it is renewed in writing or ended sooner under section 9."],
		},
		{
			title: "Care to be given",
			text: ["The Caregiver will help the Parent at the Parent's home with the tasks below. The hours are for a usual week."],
			items: [
				"Rides to medical appointments, and going in with her when asked: 4 hours",
				"Grocery shopping, and cooking four dinners: 8 hours",
				"Laundry and light housekeeping: 4 hours",
				"Picking up prescriptions: 1 hour",
				"Help with bathing and dressing on Monday, Wednesday and Friday: 3 hours",
			],
		},
		{
			title: "Hours",
			text: ["The Caregiver will give about 20 hours of care a week in total, usually Monday to Friday from 2 p.m. to 6 p.m. Hours can change from week to week if both agree."],
		},
		{
			title: "Pay",
			text: [
				"The Parent will pay the Caregiver $20 an hour, every two weeks, by check, for hours already worked. For a usual two weeks of 40 hours, that is $800 before any taxes.",
				"The rate was chosen after comparing what three local home care agencies charge for similar help.",
			],
		},
		{
			title: "Taxes",
			text: ["Before the first payment, the Parent and the Caregiver will ask a tax professional how to report the pay and which taxes to withhold."],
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
			text: ["Either person can end this agreement with 14 days' written notice. The Parent will pay for all care given up to the last day.", "It also ends if the Parent moves into a nursing home, or dies."],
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
		a: "It depends on your state. Georgia and Indiana both list notarization in their Medicaid rules for these contracts. Ask your state Medicaid office or the attorney who reviews yours.",
	},
	{
		q: "Can the agreement cover care I've already given?",
		a: "Usually not in a way that protects your parent if they later apply for Medicaid. Payments for past care are generally treated as gifts, and Georgia and Indiana both rule out backdating. Sign the agreement first, then start the paid care.",
	},
	{
		q: "Can I sign for my parent if I have power of attorney?",
		a: "Not if you're also the paid caregiver, at least in Georgia. Its Medicaid policy says a representative who signs for the parent can't also benefit from the contract. Ask an elder-law attorney what your state allows. Read more about [power of attorney for an elderly parent](/blogs/guides/power-of-attorney-for-elderly-parent).",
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
			"**The signatures.** Ask whether your state wants a notary. The sample leaves that out, and some states require it.",
		],
	},
	{ type: "h2", text: "What a caregiver agreement should include" },
	{
		type: "p",
		text: "The [Family Caregiver Alliance](https://www.caregiver.org/resource/personal-care-agreements/), in a guide reviewed by attorneys, gives three basic requirements for paying a family member. The agreement must be in writing. It must pay for future care, not care already given. And the pay must be reasonable for your area.",
	},
	{ type: "p", text: "It says a good agreement also covers:" },
	{
		type: "ul",
		items: [
			"The date care begins, and how long the agreement lasts",
			"Each service, described in detail, and how often it's given",
			"Where the care happens",
			"How much the caregiver is paid, and when",
			"A line saying changes must be agreed in writing",
			"Signatures and the date",
		],
	},
	{ type: "h2", text: "What Medicaid may check: two state examples" },
	{
		type: "p",
		text: "When someone applies for Medicaid to pay for long-term care, [federal law](https://www.law.cornell.edu/uscode/text/42/1396p) has states look back 60 months for assets given away below fair value. Pay to a relative can count as a gift if the paperwork doesn't hold up, and that can delay coverage. Our [Medicaid look-back guide](/blogs/guides/medicaid-spend-down-look-back) explains how.",
	},
	{ type: "p", text: "States set their own tests for these contracts. Here is how two of them compare:" },
	{
		type: "table",
		head: ["What the state looks for", "Georgia", "Indiana"],
		rows: [
			["In writing and signed", "Yes, and dated", "Yes"],
			["Notarized", "Yes", "Yes, when the agreement is made"],
			["Pay for care given before the agreement", "Not allowed", "Not allowed"],
			["Pay at a fair market rate", "Yes", "Yes"],
			["What it must list", "Type, frequency and hours of each service", "Services, pay rate and caregivers"],
			["When payment is made", "When care is given, or within 30 days", "No lump sums for future care"],
			["Proof", "Evidence that payments followed the agreement", "A detailed care log and proof of payment"],
		],
		note: "Simplified from Georgia Medicaid policy 2349 and Indiana Medicaid policy 2640.10.20.20, read December 30, 2026. Indiana makes an exception to its paperwork rules when records show each payment was made at the time of care. Other states differ.",
	},
	{
		type: "p",
		text: "Read the full rules for [Georgia](https://pamms.dhs.ga.gov/dfcs/medicaid/2349/) and [Indiana](https://secure.in.gov/fssa/ompp/files/2640.10.20.20COMPENSATION-BY-SERVICES-AGREEMENT-PERSONAL-NEEDS-CONTRACT-PERSONAL-CARE-CONTRACT-OR-OTHER-SIMILAR-AGREEMENTS.pdf). For any other state, ask the state Medicaid office or an elder-law attorney.",
	},
	{ type: "h2", text: "Taxes on family caregiver pay" },
	{
		type: "p",
		text: "Pay for care is usually taxable income for the caregiver, and your parent may count as a household employer. In 2027, a household employer who pays one employee $3,100 or more in cash wages generally has to withhold and pay Social Security and Medicare taxes ([IRS Topic 756](https://www.irs.gov/taxtopics/tc756)).",
	},
	{
		type: "p",
		text: "The pay in this sample would pass that amount in eight weeks: 20 hours at $20 is $400 a week, or $3,200. That's why the sample has the family ask a tax professional before the first payment.",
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
			["Agreement", "9 short clauses, filled in as an example", "17 sections, with blanks and tick boxes"],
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

export const SAMPLE_SOURCES = [
	{ name: "Personal Care Agreements, Family Caregiver Alliance", url: "https://www.caregiver.org/resource/personal-care-agreements/" },
	{ name: "Personal Care Contracts (policy 2349), Georgia Division of Family and Children Services", url: "https://pamms.dhs.ga.gov/dfcs/medicaid/2349/" },
	{
		name: "Compensation by Services Agreement (policy 2640.10.20.20), Indiana Family and Social Services Administration",
		url: "https://secure.in.gov/fssa/ompp/files/2640.10.20.20COMPENSATION-BY-SERVICES-AGREEMENT-PERSONAL-NEEDS-CONTRACT-PERSONAL-CARE-CONTRACT-OR-OTHER-SIMILAR-AGREEMENTS.pdf",
	},
	{ name: "42 U.S.C. 1396p, Legal Information Institute, Cornell Law School", url: "https://www.law.cornell.edu/uscode/text/42/1396p" },
	{ name: "Topic 756, Employment Taxes for Household Employees, IRS", url: "https://www.irs.gov/taxtopics/tc756" },
];
