import type { Post } from "./types";

// Cluster post in the care-options group. Quotes CDC falls data and the VA's HISA benefit.
export const homeSafetyChecklist: Post = {
  slug: "home-safety-checklist-for-seniors",
  title: "Home Safety Checklist for Seniors: A Room-by-Room Guide",
  seo: {
    title: "Home Safety Checklist for Elderly Parents (Room by Room)",
    description:
      "Walk through your parent's home room by room with this senior home safety checklist. Free fixes, low-cost upgrades, bigger modifications and who can help pay.",
  },
  category: "Care options",
  tags: ["Home safety", "Fall prevention", "Home modifications"],
  publishedAt: "2026-12-13",
  cover: {
    file: "home-safety-checklist-for-seniors.webp",
    width: 2000,
    height: 1125,
    alt: "Adult daughter installing a grab bar in her elderly father's bathroom while he watches, home safety checklist for seniors",
    title: "Home safety checklist for seniors",
  },
  sources: [
    "Older Adult Falls: Facts and Stats, CDC",
    "Check for Safety: A Home Fall Prevention Checklist for Older Adults, CDC STEADI",
    "Home Improvements and Structural Alterations (HISA), US Department of Veterans Affairs",
    "Caregiving Resources for Older Women, Administration for Community Living (Eldercare Locator)",
  ],
  body: [
    { type: "p", text: "Most falls at home don't happen on a ladder. They happen on the way to the bathroom at night, on a loose rug, or on the last stair. The good news: many of the fixes are free, and most of the rest are cheap." },
    { type: "p", text: "This room-by-room home safety checklist helps you walk through your parent's home, spot the hazards, and fix them in order. It's part of our [complete guide to caring for elderly parents at home](/blogs/guides/caring-for-elderly-parents-at-home)." },
    { type: "h2", text: "Why home safety matters" },
    { type: "p", text: "Falls are the biggest risk. According to the [CDC](https://www.cdc.gov/falls/data-research/facts-stats/index.html), more than one in four older adults falls each year, but less than half tell their doctor. Falling once doubles the chance of falling again, and falls cause most hip fractures." },
    { type: "p", text: "The CDC names the usual home hazards plainly: broken or uneven steps, and throw rugs or clutter people trip over. Those are exactly what a careful walk-through finds." },
    { type: "h2", text: "How to use this checklist" },
    { type: "p", text: "Walk through the home with your parent, not around them. Ask them to show you how they get in and out of the shower, up the stairs and into bed. Watch where they reach for support: that's where a grab bar or rail belongs. Tick each item, then fix the free ones the same day." },
    { type: "h2", text: "Entrance and outside" },
    {
      type: "ul",
      items: [
        "Steps are even, with no loose or broken boards or bricks",
        "Sturdy handrails on both sides of outdoor steps",
        "Bright light over the door and along the path, ideally on a motion sensor",
        "Paths are clear of hoses, leaves, snow and ice",
        "A bench or shelf by the door to set down bags while unlocking",
        "House number visible from the street, so an ambulance can find it",
      ],
    },
    { type: "h2", text: "Living areas and hallways" },
    {
      type: "ul",
      items: [
        "No throw rugs, or rugs fixed down with non-slip backing",
        "Clear walking paths: no cords, magazines or low furniture in the way",
        "Light switches at every room entrance, or lamps that turn on easily",
        "Furniture sturdy enough to lean on, and chairs with arms for getting up",
        "Frequently used items between waist and shoulder height",
      ],
    },
    { type: "h2", text: "Stairs" },
    {
      type: "ul",
      items: [
        "Handrails on both sides, the full length of the stairs",
        "Light switches at the top and bottom",
        "Nothing stored on the steps",
        "Edges of each step easy to see, with contrasting tape if needed",
        "Carpet on stairs tight and secure",
      ],
    },
    { type: "h2", text: "Bathroom" },
    { type: "p", text: "The bathroom is where wet floors, hard surfaces and getting up and down meet." },
    {
      type: "ul",
      items: [
        "Grab bars by the toilet and in the tub or shower (towel bars won't hold weight)",
        "Non-slip mat or strips inside the tub or shower, and a non-slip rug outside it",
        "Shower chair or tub transfer bench and a hand-held shower head",
        "Raised toilet seat or toilet frame if getting up is hard",
        "Night light on the way from the bedroom to the bathroom",
        "Water heater set no higher than 120°F to prevent scalds",
        "Door that can be unlocked from outside in an emergency",
      ],
    },
    { type: "h2", text: "Kitchen" },
    {
      type: "ul",
      items: [
        "Everyday dishes and food within easy reach, no step stool needed",
        "A sturdy step stool with a handle, if one is needed at all",
        "Stove knobs clear and easy to read; consider an automatic stove shut-off",
        "Spills wiped right away, and no wax on floors",
        "Fire extinguisher in reach and smoke alarm nearby",
      ],
    },
    { type: "h2", text: "Bedroom" },
    {
      type: "ul",
      items: [
        "Lamp or touch light within reach of the bed",
        "Night lights on the path to the bathroom",
        "Bed at a height where your parent's feet rest flat on the floor when sitting",
        "Phone, glasses and a flashlight by the bed",
        "Clear floor between bed and door",
      ],
    },
    { type: "h2", text: "Medications and emergencies" },
    {
      type: "ul",
      items: [
        "Up-to-date medication list, and old or duplicate medicines removed. Some medicines raise fall risk, so ask the doctor or pharmacist to review them. Our guide to [managing multiple medications](/blogs/guides/manage-multiple-medications) shows how.",
        "Smoke and carbon monoxide alarms on every floor, tested twice a year",
        "Emergency numbers and medical information by the main phone",
        "A medical alert button or phone your parent will actually wear or carry",
        "A neighbor or family member who has a key",
      ],
    },
    { type: "h2", text: "Extra steps for a parent with dementia" },
    {
      type: "ul",
      items: [
        "Locks or alarms on outside doors if your parent wanders",
        "Medicines, cleaning products, sharp tools and car keys locked away",
        "Stove knob covers or an automatic shut-off",
        "Clear labels or pictures on cupboards and doors",
      ],
    },
    { type: "p", text: "For calm ways to handle hard moments, see our guide to [dementia distraction techniques](/blogs/guides/dementia-distraction-techniques), and our [tips for dementia caregivers](/blogs/guides/dementia-caregiver-tips) for the day-to-day." },
    { type: "h2", text: "Fix it in order: free, low-cost, then bigger projects" },
    {
      type: "table",
      head: ["Level", "Examples", "Who can do it"],
      rows: [
        ["Free, today", "Remove throw rugs, clear paths and stairs, move everyday items within reach, turn the water heater down, test smoke alarms", "Any family member"],
        ["Low-cost upgrades", "Night lights, non-slip mats, shower chair, hand-held shower head, raised toilet seat, extra lamps, a medical alert device", "Mostly DIY"],
        ["Bigger projects", "Grab bars screwed into wall studs, stair rails on both sides, ramps, a walk-in shower, a first-floor bedroom or bathroom", "A licensed contractor"],
      ],
    },
    { type: "p", text: "Grab bars belong in the bigger column because they must be anchored into studs or with proper anchors to hold a falling adult. Suction-cup bars are not safe for support." },
    { type: "p", text: "An occupational therapist can do a home safety visit and recommend exactly what your parent needs. Ask their doctor for a referral." },
    { type: "h2", text: "Who can help pay for home modifications?" },
    {
      type: "ul",
      items: [
        "**Medicaid.** Many states pay for some home modifications through Medicaid home and community-based services waivers. Rules vary by state.",
        "**Your local Area Agency on Aging.** Many run or know of home repair and modification programs for older adults. Find yours through the Eldercare Locator: 800-677-1116.",
        "**Veterans benefits.** The VA's [Home Improvements and Structural Alterations (HISA) benefit](https://www.prosthetics.va.gov/psas/HISA2.asp) helps eligible veterans pay for medically necessary changes to their home. A VA doctor must prescribe it.",
        "**Long-term care insurance.** Some policies cover home modifications. Check the benefits section.",
      ],
    },
    { type: "h2", text: "When home changes aren't enough" },
    { type: "p", text: "A safer home buys time, but it can't fix everything. Medicines, eyesight and weak legs cause falls too: see [what to do when a parent keeps falling](/blogs/guides/elderly-parent-keeps-falling). If your parent still falls, is confused at night, or can't manage alone even with changes, it may be time for more help. After a fall, ask the doctor about [Medicare home health care](/blogs/guides/does-medicare-cover-home-health-care), which can bring a nurse or physical therapist to the house. Our guide to the [10 signs your elderly parent needs help](/blogs/guides/signs-elderly-parent-needs-help) explains what to watch for, and our comparison of [in-home care vs assisted living](/blogs/guides/in-home-care-vs-assisted-living) helps you weigh the next step." },
    { type: "h2", text: "FAQ" },
    {
      type: "faq",
      items: [
        {
          q: "What is the most important home safety change for seniors?",
          a: "Removing tripping hazards and adding grab bars in the bathroom. Most falls happen on ordinary floors, rugs, stairs and wet bathroom surfaces.",
        },
        {
          q: "How often should I check my parent's home?",
          a: "Do a full walk-through at least once a year, and again after any fall, hospital stay or new diagnosis.",
        },
        {
          q: "Does Medicare pay for grab bars or home modifications?",
          a: "Generally no. Check Medicaid waivers, your Area Agency on Aging and veterans benefits instead.",
        },
        {
          q: "Is there an official checklist I can print?",
          a: "Yes. The CDC's [Check for Safety brochure (PDF)](https://www.cdc.gov/steadi/pdf/steadi-brochure-checkforsafety-508.pdf) is a free printable fall-prevention checklist.",
        },
      ],
    },

    {
      type: "cta",
      title: "Keep emergency information where responders can find it",
      text: [
        "If your parent falls, the first person through the door needs their medications, allergies, doctors and emergency contacts, fast. Keep them in the Parentkeeping Emergency Binder by the main phone, and keep full health records in the [Medical Binder](/products/medical-binder).",
      ],
      button: { label: "See the Emergency Binder", href: "/products/emergency-binder" },
    },
    { type: "signup", magnet: "checklists" },
    {
      type: "small",
      text: "General information only, not medical or safety advice for your parent's specific home. For anything structural, such as grab bars, rails or ramps, use a licensed contractor, and ask your parent's doctor about an occupational therapy home safety visit.",
    },
  ],
};
