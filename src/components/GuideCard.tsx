import { Link } from "react-router-dom";
import type { Guide } from "../data/guides";
import { ClockOutline18 } from "./icons";
import { Photo } from "./ui";

export function GuideMeta({ guide }: { guide: Guide }) {
  return (
    <p className="t-small flex items-center gap-2 font-medium text-green">
      <ClockOutline18 aria-hidden className="size-5 p-px" />
      {guide.topic} · {guide.minutes} min read
    </p>
  );
}

export function GuideCard({ guide, level: Heading = "h3" }: { guide: Guide; level?: "h2" | "h3" }) {
  return (
    <article className="group relative grid content-start gap-5">
      <Photo name={guide.image} alt={guide.alt} sizes="(width >= 1024px) 640px, (width >= 640px) 50vw, 100vw" className="aspect-[4/3] rounded-tile" imgClassName="transition-transform duration-[1600ms] ease-breath group-hover:scale-[1.04]" />
      <div className="grid gap-3">
        <GuideMeta guide={guide} />
        <Heading className="t-h3 transition-colors duration-500 group-hover:text-green">
          <Link to={`/guides/${guide.slug}`} className="after:absolute after:inset-0">
            {guide.title}
          </Link>
        </Heading>
        <p className="t-body">{guide.excerpt}</p>
      </div>
    </article>
  );
}
