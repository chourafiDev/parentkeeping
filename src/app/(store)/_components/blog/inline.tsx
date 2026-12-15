import Link from "next/link";
import { Fragment } from "react";

const TOKENS = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

/** Blog inline text: **bold** and [label](/path) links, nothing else. A link may sit inside bold. */
export function Inline({
	text,
	linkClassName = "text-foreground hover:text-primary font-medium underline underline-offset-4",
}: {
	text: string;
	/** Link style; dark sections pass their own. */
	linkClassName?: string;
}) {
	return (
		<>
			{text.split(TOKENS).map((part, i) => {
				if (part.startsWith("**") && part.endsWith("**")) {
					return (
						<strong key={i} className="text-foreground font-semibold">
							<Inline text={part.slice(2, -2)} linkClassName={linkClassName} />
						</strong>
					);
				}
				const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
				if (link) {
					const external = /^https?:\/\//.test(link[2]);
					return (
						<Link
							key={i}
							href={link[2]}
							className={linkClassName}
							{...(external && { target: "_blank", rel: "noopener noreferrer" })}
						>
							{link[1]}
						</Link>
					);
				}
				return <Fragment key={i}>{part}</Fragment>;
			})}
		</>
	);
}
