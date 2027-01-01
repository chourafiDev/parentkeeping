import type { Post } from "./types";

// Search Console, Dec 2026: "medical binder for elderly parents", "caregiver binder" and close variants (42 impressions)
// only reached the product page. This guide answers "how do I make one"; the product page stays the one to buy from.
export const medicalBinderGuide: Post = {
  slug: "how-to-make-a-medical-binder",
  title: "How to Make a Medical Binder for an Elderly Parent (and What to Put in It)",
  seo: {
    title: "How to Make a Medical Binder for an Elderly Parent",
    description:
      "Make a medical binder for an elderly parent in one weekend: the 9 sections to include, what to leave out, where to keep it, and how to keep it up to date.",
  },
  category: "Getting started",
  tags: ["Medical binder", "Getting organized", "Medications"],
  publishedAt: "2026-12-31",
  cover: {
    file: "how-to-make-a-medical-binder.webp",
    width: 2000,
    height: 1125,
    alt: "Adult son and his elderly mother putting papers into a binder with colored tabs at the kitchen table, making a medical binder for an elderly parent",
    title: "How to make a medical binder for an elderly parent",
  },
  sources: [
    "Steps for Creating and Maintaining a Care Plan, CDC",
    "Personal Health Records, MedlinePlus, National Library of Medicine",
    "Caregiving: medication management, MedlinePlus Medical Encyclopedia",
    "Taking Someone to a Doctor's Appointment: Tips for Caregivers, National Institute on Aging",
    "Taking Medicines Safely as You Age, National Institute on Aging",
    "Caregiver Worksheets, National Institute on Aging",
    "Your Medicare Card, Medicare.gov",
  ],
  body: [
    {
      type: "p",
      text: "A new specialist hands you a clipboard. Every medication, every surgery, every doctor's phone number. You've filled in this same form four times this year, and you're still guessing at the dates.",
    },
    {
      type: "p",
      text: "A medical binder fixes that. It's one folder that holds your parent's medications, doctors, health history, insurance details and care notes, so anyone who's helping can find the answer. You can make a useful one in a weekend with a three-ring binder and a few printed pages.",
    },
    {
      type: "toc",
      items: [
        { label: "What it is and why it helps", to: "What is a medical binder?" },
        { label: "What to include", to: "What to put in a medical binder: 9 sections" },
        { label: "How to make one", to: "How to make a medical binder, step by step" },
        { label: "What to leave out", to: "What not to put in the binder" },
        { label: "Where to keep it", to: "Where to keep it, and who should have a copy" },
        { label: "Keeping it current", to: "How to keep it up to date" },
        { label: "Paper or digital", to: "Paper binder or an app?" },
      ],
    },

    { type: "h2", text: "What is a medical binder?" },
    {
      type: "p",
      text: "It's your family's own record of a parent's care. You may also hear it called a caregiver binder or a care notebook. It doesn't replace the official records that doctors and hospitals keep. It pulls the important parts of all of them into one place.",
    },
    {
      type: "p",
      text: "That matters because your parent's records are scattered. If they see four doctors, they have charts in four offices, which is why [MedlinePlus](https://medlineplus.gov/personalhealthrecords.html) recommends keeping a personal health record of your own.",
    },
    {
      type: "p",
      text: "The CDC gives similar advice under a different name. It suggests a written care plan that keeps [important caregiving information in one place](https://www.cdc.gov/caregiving/guidelines/index.html), partly so care stays consistent when one caregiver takes over from another. Your binder is where that plan lives.",
    },

    { type: "h2", text: "What to put in a medical binder: 9 sections" },
    { type: "p", text: "Use one tab for each section. If you only have an hour, do the first three." },
    {
      type: "table",
      head: ["Section", "What goes in it"],
      rows: [
        ["1. At a glance", "Full name, date of birth, address, emergency contacts, allergies, main conditions, and hearing, vision or memory needs"],
        ["2. Medications", "Name, dose, time and reason for each one, who prescribed it, plus over-the-counter medicines, vitamins and supplements"],
        ["3. Doctors and pharmacy", "Names, phone numbers, what each doctor handles, and the pharmacy's number"],
        ["4. Health history", "Conditions, surgeries and hospital stays with dates, vaccinations, and family history"],
        ["5. Appointments", "Upcoming visits, questions to ask, and notes from each visit"],
        ["6. Test results", "Recent lab work, scans and screenings, newest on top"],
        ["7. Insurance", "Plan names, customer service numbers, and a log of calls with the date and the person you spoke to"],
        ["8. Legal papers", "Copies of the health care proxy and advance directive, and a note of where the originals are kept"],
        ["9. Daily care and helpers", "Routines, meals, mobility aids, and who does what in the family"],
      ],
    },
    {
      type: "p",
      text: "Section 1 is the page to hand over in a hurry. Keep it to one side of one sheet, in large type.",
    },
    {
      type: "p",
      text: "Section 2 is the page you'll use most. The National Institute on Aging says the list should include [everything prescribed by every doctor](https://www.nia.nih.gov/health/medical-care-and-appointments/taking-someone-doctors-appointment-tips-caregivers), along with over-the-counter drugs and supplements. Our [free medication list](/pages/free-medication-list) has the page ready to fill in.",
    },

    { type: "h2", text: "How to make a medical binder, step by step" },
    {
      type: "ol",
      items: [
        "**Ask your parent first.** It's their private information. “I want to get this right if you're ever in the hospital. Can we put it together?” usually goes better than arriving with a binder.",
        "**Get the supplies.** A 1.5- or 2-inch three-ring binder, nine tab dividers, clear sheet protectors, and a zip pouch for cards and small papers.",
        "**Start with the medicine cabinet.** Take out every bottle, box and tube. Copy names and doses exactly from the labels. Put anything expired or unfamiliar aside to ask the pharmacist about.",
        "**Write down the doctors.** Check appointment cards, pill bottles and the phone's contacts. Note what each doctor handles, not only their name.",
        "**Fill in the health history together.** Exact dates help, but “around 2015” is better than a blank. Your parent will remember things that aren't in any chart.",
        "**Collect the insurance details.** Medicare, any supplement or Medicare Advantage plan, drug coverage and long-term care insurance.",
        "**Get permission on file.** To talk with a doctor when your parent isn't in the room, you'll usually need a signed [consent form at each office](https://www.nia.nih.gov/health/medical-care-and-appointments/taking-someone-doctors-appointment-tips-caregivers), sometimes called a HIPAA release. Keep copies behind the legal tab.",
        "**Write the one-page summary last.** Once the other pages are done, copy the essentials onto the “At a glance” sheet and put it at the front.",
        "**Show the family where it is.** A binder only you know about is still just in your head.",
      ],
    },
    {
      type: "p",
      text: "Not sure what to ask along the way? Our list of [35 questions to ask aging parents](/blogs/guides/questions-to-ask-aging-parents) covers health, legal papers and daily life. The National Institute on Aging also has [free caregiver worksheets](https://www.nia.nih.gov/health/caregiving/caregiver-worksheets) for medications, important documents and sharing tasks.",
    },

    { type: "h2", text: "What not to put in the binder" },
    {
      type: "p",
      text: "Aides, neighbors and hospital staff may all open this binder, so treat it as something other people will read. Leave out:",
    },
    {
      type: "ul",
      items: [
        "Social Security numbers",
        "passwords and PINs",
        "bank account and credit card numbers",
        "original legal documents, such as the will or power of attorney",
        "anything your parent has asked you to keep private",
      ],
    },
    {
      type: "p",
      text: "Be careful with the Medicare number too. Medicare says to [protect it like a credit card](https://www.medicare.gov/basics/get-started-with-medicare/using-medicare/your-medicare-card), and your parent should carry the card itself if they have Original Medicare. In the binder, write “card is in Mom's wallet” or keep a copy in a sealed envelope that you take out before leaving the binder with anyone.",
    },

    { type: "h2", text: "Where to keep it, and who should have a copy" },
    {
      type: "ul",
      items: [
        "**The binder** stays where your parent lives, in a spot every helper knows, such as the kitchen counter or by the phone.",
        "**The summary page and medication list** also go in your bag or on your phone. The National Institute on Aging suggests [one copy at home and one in a wallet or purse](https://www.nia.nih.gov/health/medicines-and-medication-management/taking-medicines-safely-you-age).",
        "**One other person**, such as a sibling, gets a copy of the key pages in case you can't be reached.",
        "**It goes along** to every appointment and hospital visit. MedlinePlus advises bringing [a complete medicine list each time](https://medlineplus.gov/ency/patientinstructions/000952.htm). If your parent is admitted, add the [questions to ask before discharge](/blogs/guides/hospital-discharge-checklist-elderly-parent#questions-to-ask-before-discharge).",
      ],
    },

    { type: "h2", text: "How to keep it up to date" },
    { type: "p", text: "An outdated medication list is risky, because whoever reads it will trust it. A simple rhythm keeps it right:" },
    {
      type: "table",
      head: ["When", "What to do"],
      rows: [
        ["Same day", "Update the medication list whenever a drug starts, stops or changes dose"],
        ["After each visit", "Add the date, what the doctor said and what happens next"],
        ["Once a week", "Spend 10 minutes on what changed, what's coming up and who's doing it"],
        ["Twice a year", "Ask the pharmacist to review the full medication list, and remove old test results"],
        ["Once a year", "Go through every page, including insurance after fall open enrollment"],
      ],
    },
    {
      type: "p",
      text: "Write the date on every page you change, and cross old versions out or shred them. If keeping the medication page right is the hard part, see [how to manage multiple medications](/blogs/guides/manage-multiple-medications).",
    },

    { type: "h2", text: "Paper binder or an app?" },
    {
      type: "p",
      text: "Paper works for everyone. There's no login, no battery, and nothing to explain to a paramedic, a new aide or your dad. Digital is easier to share with a brother three states away, and easier to correct.",
    },
    {
      type: "p",
      text: "Many families use both: the binder in the kitchen, and a shared sheet or a photo of the key pages on each phone. If you do that, decide which one is the master copy and always update it first.",
    },

    { type: "h2", text: "Is a medical binder the same as an emergency binder?" },
    {
      type: "p",
      text: "Not quite. A medical binder is for everyday care: appointments, refills, notes. An emergency binder is a short version for the worst five minutes, with a summary for paramedics and a sheet for the fridge. If your parent lives alone or has fallen before, the [Emergency Binder](/products/emergency-binder) is worth having as well, along with a walk through our [home safety checklist](/blogs/guides/home-safety-checklist-for-seniors).",
    },

    {
      type: "signup",
      magnet: "medication-list",
      title: "Start with the page you'll use most",
      text: [
        "Get our free Medication List: the master list, a weekly chart to initial, a changes log and two wallet cards. 9 pages, fillable PDF, in US Letter and A4.",
      ],
    },

    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "What should be on the first page of a medical binder?",
          a: "A one-page summary: your parent's name and date of birth, allergies, main conditions, key medications, emergency contacts, main doctor, and any hearing, vision or memory needs.",
        },
        {
          q: "How long does it take to make one?",
          a: "Plan on a weekend. The medication list, doctors and summary page take an hour or two. Health history and insurance take longer because you'll need to look things up. Start with the first three sections and add the rest as you go.",
        },
        {
          q: "What size binder should I use?",
          a: "A 1.5- or 2-inch three-ring binder suits most families. If it gets too heavy to carry, move old test results and visit notes to a folder at home.",
        },
        {
          q: "Should I put the Medicare card in the binder?",
          a: "No. If your parent has Original Medicare, they should carry the card when they're away from home. Note where the card is kept, and treat any copy like a credit card.",
        },
        {
          q: "Is there a free medical binder printable?",
          a: "Our [free Medication List](/pages/free-medication-list) covers the medication pages, and the [free Caregiver Checklists](/pages/caregiver-checklists) add daily care and important documents. The full Medical Binder has every section already laid out.",
        },
      ],
    },

    {
      type: "cta",
      title: "Rather not build it from scratch?",
      text: [
        "The Parentkeeping Medical Binder has all of these sections ready to fill in, on your computer or by hand, plus a “Who does what” page for siblings and a 10-minute Sunday check-in. It's a fillable PDF you can print as often as you need.",
      ],
      button: { label: "See the Medical Binder", href: "/products/medical-binder" },
    },
    {
      type: "small",
      text: "General information only, not medical, legal or financial advice. A family binder is a personal record, not an official medical record. Always follow the directions of your parent's doctors and pharmacist.",
    },
  ],
};
