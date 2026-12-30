import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatPostDate } from "@/lib/blog";
import { AUTHOR } from "@/lib/blog/author";
import { AGREEMENT_LEGAL_LINE } from "@/lib/legal";
import {
	SAMPLE_AGREEMENT,
	SAMPLE_BODY,
	SAMPLE_CTA,
	SAMPLE_DATES,
	SAMPLE_FAQ,
	SAMPLE_H1,
	SAMPLE_INTRO,
	SAMPLE_PATH,
	SAMPLE_SEO,
	SAMPLE_SOURCES,
	TEMPLATE_PATH,
} from "@/lib/sample-agreement";
import { DEFAULT_SHARE_IMAGE } from "@/lib/share-image";
import { siteUrl } from "@/lib/site-url";
import { PostBody } from "../../_components/blog/post-body";
import { jsonLdHtml } from "../../_components/product-data";
import { container, eyebrow, pillDark } from "../../_components/ui";

export const metadata: Metadata = {
	title: { absolute: SAMPLE_SEO.title },
	description: SAMPLE_SEO.description,
	alternates: { canonical: SAMPLE_PATH },
	openGraph: { type: "article", publishedTime: SAMPLE_DATES.published, modifiedTime: SAMPLE_DATES.updated, title: SAMPLE_SEO.title, description: SAMPLE_SEO.description, url: SAMPLE_PATH, images: [DEFAULT_SHARE_IMAGE] },
};

const body = "text-body text-[16px] leading-[1.75]";

/** The offer: the real template pages beside one button to the product page. */
function TemplateOffer() {
	return (
		<aside className="grid items-center gap-6 overflow-hidden rounded-[10px] bg-[#f5f5f5] sm:grid-cols-[2fr_3fr]">
			<Image src={SAMPLE_CTA.image.src} alt={SAMPLE_CTA.image.alt} width={800} height={800} sizes="(min-width: 860px) 320px, 100vw" className="h-auto w-full" />
			<div className="grid justify-items-start gap-3 px-6 pb-8 sm:py-8 sm:pl-0">
				<h2 className="text-foreground text-[22px] leading-snug font-semibold tracking-[-0.03em]">{SAMPLE_CTA.title}</h2>
				<p className="text-body text-[15px] leading-[1.7]">{SAMPLE_CTA.text}</p>
				<Link href={TEMPLATE_PATH} className={`${pillDark} mt-2`}>
					{SAMPLE_CTA.button}
					<ArrowRight className="size-4" />
				</Link>
			</div>
		</aside>
	);
}

/** Free sample caregiver agreement: the full example first, then what to change and the $19 template. */
export default function SampleCaregiverAgreementPage() {
	const base = siteUrl();
	const jsonLd = [
		{
			"@context": "https://schema.org",
			"@type": "Article",
			headline: SAMPLE_H1,
			description: SAMPLE_SEO.description,
			image: `${base}${DEFAULT_SHARE_IMAGE.url}`,
			datePublished: SAMPLE_DATES.published,
			dateModified: SAMPLE_DATES.updated,
			mainEntityOfPage: `${base}${SAMPLE_PATH}`,
			author: { "@type": "Organization", name: AUTHOR.name, url: `${base}${AUTHOR.url}`, brand: { "@type": "Brand", name: "Parentkeeping" } },
			publisher: { "@type": "Organization", name: "Parentkeeping", url: base },
			citation: SAMPLE_SOURCES.map((s) => s.url),
		},
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
				{ "@type": "ListItem", position: 2, name: SAMPLE_H1, item: `${base}${SAMPLE_PATH}` },
			],
		},
		{
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: SAMPLE_FAQ.map((item) => ({
				"@type": "Question",
				name: item.q,
				acceptedAnswer: { "@type": "Answer", text: item.a.replace(/\*\*|\[|\]\([^)]*\)/g, "") },
			})),
		},
	];

	return (
		<main className="flex-1">
			<script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
			<div className={`${container} pt-6 pb-16 md:pb-[70px]`}>
				<nav aria-label="Breadcrumb" className="text-body mb-6 text-[13px]">
					<Link href="/" className="hover:text-foreground">
						Home
					</Link>
					<span className="mx-2">·</span>
					<span className="text-foreground">Sample Caregiver Agreement</span>
				</nav>

				<div className="mx-auto grid max-w-[812px] gap-10">
					<header className="grid gap-4">
						<p className={`${eyebrow} text-primary`}>Free sample</p>
						<h1 className="text-foreground text-[32px] leading-[1.1] font-semibold tracking-[-0.034em] md:text-[42px]">{SAMPLE_H1}</h1>
						<p className="text-body text-[14px]">
							By{" "}
							<Link href={AUTHOR.url} rel="author" className="text-primary font-medium hover:underline">
								Parentkeeping
							</Link>
							<span className="mx-2">·</span>
							Updated <time dateTime={SAMPLE_DATES.updated}>{formatPostDate(SAMPLE_DATES.updated)}</time>
						</p>
						{SAMPLE_INTRO.map((p) => (
							<p key={p} className={body}>
								{p}
							</p>
						))}
						<p className="text-body border-l-2 pl-4 text-[13px] leading-relaxed">{AGREEMENT_LEGAL_LINE}</p>
					</header>

					<section aria-labelledby="sample-title" className="grid gap-7 rounded-[10px] border px-5 py-8 sm:px-10 sm:py-10">
						<div className="grid gap-1.5 border-b pb-6 text-center">
							<h2 id="sample-title" className="text-foreground text-[24px] leading-tight font-semibold tracking-[-0.03em] md:text-[28px]">
								{SAMPLE_AGREEMENT.title}
							</h2>
							<p className="text-body text-[13px]">{SAMPLE_AGREEMENT.note}</p>
						</div>
						<ol className="grid gap-6">
							{SAMPLE_AGREEMENT.clauses.map((clause, i) => (
								<li key={clause.title} className="grid gap-2">
									<h3 className="text-foreground text-[17px] font-semibold tracking-[-0.02em]">
										{i + 1}. {clause.title}
									</h3>
									{clause.text?.map((t) => (
										<p key={t} className={body}>
											{t}
										</p>
									))}
									{clause.items && (
										<ul className={`${body} marker:text-primary list-disc pl-5`}>
											{clause.items.map((item) => (
												<li key={item}>{item}</li>
											))}
										</ul>
									)}
								</li>
							))}
						</ol>
						<div className="grid gap-8 border-t pt-8 sm:grid-cols-2">
							{SAMPLE_AGREEMENT.signatures.map((s) => (
								<div key={s.role} className="grid gap-1">
									<p className="text-foreground text-[15px] font-semibold">{s.role}</p>
									<p className="text-body text-[14px]">Printed name: {s.name}</p>
									<p className="text-body mt-6 border-t pt-2 text-[13px]">Signature and date</p>
								</div>
							))}
						</div>
					</section>

					<TemplateOffer />

					<PostBody blocks={SAMPLE_BODY} />

					<section aria-labelledby="sources" className="grid gap-2 border-t pt-6">
						<h2 id="sources" className={`${eyebrow} text-foreground`}>
							Sources
						</h2>
						<ul className="text-body grid gap-1 text-[13px] leading-relaxed">
							{SAMPLE_SOURCES.map((s) => (
								<li key={s.url}>
									<a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary underline underline-offset-2">
										{s.name}
									</a>
								</li>
							))}
						</ul>
					</section>

					<aside aria-label="About the author" className="grid gap-1.5 rounded-[10px] bg-[#f5f5f5] p-5 sm:p-6">
						<p className={`${eyebrow} text-body`}>About the author</p>
						<p className="text-foreground text-[16px] font-semibold">
							<Link href={AUTHOR.url} rel="author" className="hover:text-primary">
								{AUTHOR.name}
							</Link>
							<span className="text-body text-[14px] font-normal">, {AUTHOR.role}</span>
						</p>
						<p className="text-body text-[14px] leading-relaxed">{AUTHOR.bio}</p>
						<p className="text-body text-[14px] leading-relaxed">We aren&apos;t attorneys, and an attorney hasn&apos;t reviewed this sample. Have one review your version before anyone signs.</p>
					</aside>

					<div className="grid justify-items-center gap-3 border-t pt-10 text-center">
						<Link href={TEMPLATE_PATH} className={pillDark}>
							{SAMPLE_CTA.button}
							<ArrowRight className="size-4" />
						</Link>
						<p className="text-body text-[13px]">$19. Fillable PDF and Word. 14-day guarantee.</p>
					</div>
				</div>
			</div>
		</main>
	);
}
