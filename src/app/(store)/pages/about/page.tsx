import type { Metadata } from "next";
import { DEFAULT_SHARE_IMAGE } from "@/lib/share-image";
import { ABOUT_INTRO, ABOUT_SECTIONS, ABOUT_SEO, fillContact } from "@/lib/legal-pages";
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/schema";
import { getSettings } from "@/server/queries/settings";
import { LegalPage } from "../../_components/legal-page";
import { jsonLdHtml } from "../../_components/product-data";

const PATH = "/pages/about";
const TITLE = "About Parentkeeping";

export const metadata: Metadata = {
	title: ABOUT_SEO.title,
	description: ABOUT_SEO.description,
	alternates: { canonical: PATH },
	openGraph: { title: ABOUT_SEO.title, description: ABOUT_SEO.description, url: PATH, images: [DEFAULT_SHARE_IMAGE] },
};

export default async function AboutPage() {
	const { contact } = await getSettings("contact");
	const jsonLd = [
		pageJsonLd({ type: "AboutPage", name: TITLE, description: ABOUT_SEO.description, path: PATH, about: true }),
		breadcrumbJsonLd([{ name: TITLE, path: PATH }]),
	];

	return (
		<>
			<script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
			<LegalPage eyebrowText="About" title={TITLE} intro={ABOUT_INTRO} sections={fillContact(ABOUT_SECTIONS, contact)} />
		</>
	);
}
