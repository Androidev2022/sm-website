import Image from "next/image";
import type { CaseStudy } from "./data";

/**
 * The picture for a case study: the project image when there is one,
 * otherwise the client logo, otherwise the client name as a wordmark.
 * Must be placed inside a `relative` container with a size.
 */
export default function CaseVisual({
  c,
  sizes = "(min-width: 768px) 40vw, 100vw",
  priority = false,
  className = "object-contain p-6",
}: {
  c: CaseStudy;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (c.image) {
    return <Image src={c.image} alt={c.title} fill sizes={sizes} priority={priority} className={className} />;
  }

  if (c.logo) {
    return (
      <Image
        src={c.logo}
        alt={`${c.client} logo`}
        fill
        sizes={sizes}
        priority={priority}
        className="object-contain p-12 sm:p-16"
      />
    );
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <span className="text-center text-3xl sm:text-4xl font-extrabold tracking-tight text-blue-700/80">
        {c.client}
      </span>
    </div>
  );
}
