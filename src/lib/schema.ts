// schema.org data shared by the store's pages. The home page carries the full
// store and website; every other page points back to them by @id, so Google
// reads one business instead of a new one per page.
// Google's rules: https://developers.google.com/search/docs/appearance/structured-data/organization

import { AUTHOR } from "./blog/author";
import { OPERATOR_ADDRESS } from "./legal";
import { siteUrl } from "./site-url";

const CONTEXT = "https://schema.org";
const NAME = "Parentkeeping";

const storeId = () => `${siteUrl()}/#store`;
const websiteId = () => `${siteUrl()}/#website`;

/** Main English-speaking markets for Google's merchant listings (the store sells worldwide). */
export const LISTING_COUNTRIES = ["US", "CA", "GB", "IE", "AU", "NZ"];

/** The 14-day "if it doesn't help" guarantee: refund by email, nothing to send back. */
export const RETURN_POLICY = {
	"@type": "MerchantReturnPolicy",
	applicableCountry: LISTING_COUNTRIES,
	returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
	merchantReturnDays: 14,
	returnFees: "https://schema.org/FreeReturn",
	refundType: "https://schema.org/FullRefund",
};

/** The store in short, for pages other than the home page. */
const storeRef = () => ({
	"@type": "OnlineStore",
	"@id": storeId(),
	name: NAME,
	url: `${siteUrl()}/`,
	logo: `${siteUrl()}/apple-icon.png`,
});

/** The business behind the site. Home page only. Contact details come from the admin settings, as on the Contact page. */
export function storeJsonLd(contact: { supportEmail: string | null; phone: string | null }) {
	return {
		"@context": CONTEXT,
		...storeRef(),
		legalName: AUTHOR.name,
		description: "Printable binders, checklists and templates for families caring for an aging parent.",
		address: { "@type": "PostalAddress", ...OPERATOR_ADDRESS },
		...((contact.supportEmail || contact.phone) && {
			contactPoint: {
				"@type": "ContactPoint",
				contactType: "customer service",
				...(contact.supportEmail && { email: contact.supportEmail }),
				...(contact.phone && { telephone: contact.phone }),
				url: `${siteUrl()}/pages/contact`,
			},
		}),
		hasMerchantReturnPolicy: RETURN_POLICY,
	};
}

/** Tells Google which site name to show in results. Home page only. */
export const websiteJsonLd = () => ({
	"@context": CONTEXT,
	"@type": "WebSite",
	"@id": websiteId(),
	name: NAME,
	url: `${siteUrl()}/`,
	inLanguage: "en-US",
	publisher: { "@id": storeId() },
});

/** Breadcrumbs, matching the ones shown on the page. "Home" is added first. */
export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
	"@context": CONTEXT,
	"@type": "BreadcrumbList",
	itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
		"@type": "ListItem",
		position: i + 1,
		name: item.name,
		item: `${siteUrl()}${item.path}`,
	})),
});

/** What a page is for. `about` marks the pages that describe the store itself. */
export const pageJsonLd = (p: {
	type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
	name: string;
	description: string;
	path: string;
	about?: boolean;
	mainEntity?: object;
}) => ({
	"@context": CONTEXT,
	"@type": p.type ?? "WebPage",
	name: p.name,
	description: p.description,
	url: `${siteUrl()}${p.path}`,
	inLanguage: "en-US",
	isPartOf: { "@type": "WebSite", "@id": websiteId(), name: NAME, url: `${siteUrl()}/` },
	...(p.about ? { mainEntity: storeRef() } : { publisher: storeRef() }),
	...(p.mainEntity && { mainEntity: p.mainEntity }),
});

/** Who wrote and who publishes a guide. */
export const articleCredits = () => ({
	author: {
		"@type": "Organization",
		name: AUTHOR.name,
		url: `${siteUrl()}${AUTHOR.url}`,
		brand: { "@type": "Brand", name: NAME },
	},
	publisher: storeRef(),
});
