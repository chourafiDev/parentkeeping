// The "Guides" blog (Shopify-style URLs: /blogs/guides/<slug>).
// Post copy is word for word from the Phase 1 blog docs.

import { twentyFourHourCare } from "./24-hour-care-at-home";
import { caringForParentsAtHome } from "./caring-for-elderly-parents-at-home";
import { caregiverBurnout } from "./caregiver-burnout";
import { costOfInHomeCare } from "./cost-of-in-home-care";
import { dementiaDistraction } from "./dementia-distraction";
import { getPaidCaringForParent } from "./get-paid-caring-for-parent";
import { questionsToAskParents } from "./questions-to-ask-aging-parents";
import { whenToStopDriving } from "./when-should-elderly-parent-stop-driving";
import { parentKeepsFalling } from "./elderly-parent-keeps-falling";
import { hospitalDischarge } from "./hospital-discharge-checklist-elderly-parent";
import { siblingsNotHelping } from "./siblings-not-helping-with-elderly-parents";
import { medicalBinderGuide } from "./how-to-make-a-medical-binder";
import { medicareHomeHealth } from "./does-medicare-cover-home-health-care";
import { claimParentAsDependent } from "./claim-parent-as-dependent";
import { utiInElderly } from "./uti-in-elderly";
import { endStageDementiaHospice } from "./end-stage-dementia-hospice";
import { stagesOfDementia } from "./stages-of-dementia";
import { payForNursingHome } from "./how-to-pay-for-nursing-home-care";
import { medicaidSpendDown } from "./medicaid-spend-down-look-back";
import { payForAssistedLiving } from "./how-to-pay-for-assisted-living";
import { dementiaCaregiverTips } from "./dementia-caregiver-tips";
import { parentRefusesHelp } from "./elderly-parent-refuses-help";
import { homeSafetyChecklist } from "./home-safety-checklist-for-seniors";
import { inHomeVsAssistedLiving } from "./in-home-care-vs-assisted-living";
import { respiteCare } from "./respite-care";
import { signsParentNeedsHelp } from "./signs-elderly-parent-needs-help";
import { powerOfAttorney } from "./power-of-attorney-for-elderly-parent";
import { manageMultipleMedications } from "./manage-multiple-medications";
import { thingsNotToSay } from "./things-not-to-say";
import type { Post } from "./types";

export type { Block, Post } from "./types";

export const BLOG_PATH = "/blogs/guides";
export const BLOG = {
  title: "Guides",
  intro: "Plain-words guides for families looking after Mom or Dad: medications, money, hard conversations and you.",
  seo: {
    title: "Caregiving Guides for Adult Children",
    description: "Plain-words guides for families caring for an aging parent: medications, in-home care costs, dementia care and talking to parents.",
  },
};

/** The pillar guide first, then newest first; on a tie, this order. */
export const POSTS: Post[] = [caringForParentsAtHome, whenToStopDriving, parentKeepsFalling, hospitalDischarge, siblingsNotHelping, medicalBinderGuide, questionsToAskParents, medicareHomeHealth, claimParentAsDependent, utiInElderly, endStageDementiaHospice, stagesOfDementia, payForNursingHome, medicaidSpendDown, payForAssistedLiving, dementiaCaregiverTips, parentRefusesHelp, homeSafetyChecklist, inHomeVsAssistedLiving, respiteCare, signsParentNeedsHelp, powerOfAttorney, twentyFourHourCare, caregiverBurnout, getPaidCaringForParent, manageMultipleMedications, dementiaDistraction, costOfInHomeCare, thingsNotToSay].sort(
  (a, b) => Number(!!b.pillar) - Number(!!a.pillar) || b.publishedAt.localeCompare(a.publishedAt),
);

/** The hub guide every other post links back to. */
export const PILLAR = POSTS.find((p) => p.pillar) ?? null;

export const postPath = (slug: string) => `${BLOG_PATH}/${slug}`;

/** A heading's anchor: "Before you're paid: talk to your siblings" → "before-youre-paid-talk-to-your-siblings". */
export const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug) ?? null;

/** "2026-10-12" → "Oct 12, 2026" (no time zone shift). */
export const formatPostDate = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
};

/** Card excerpt: the first paragraph, cut to about 140 characters. */
export const excerpt = (post: Post) => {
  const first = post.body.find((b) => b.type === "p");
  const text = (first && "text" in first ? first.text : post.seo.description).replace(/\*\*|\[|\]\([^)]*\)/g, "");
  return text.length > 140 ? `${text.slice(0, text.lastIndexOf(" ", 137))}…` : text;
};
