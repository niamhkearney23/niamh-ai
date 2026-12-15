import Link from "next/link";
import type { Guide } from "@/lib/guides";

export function GuideRow({ guide }: { guide: Guide }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="group grid gap-4 border-t border-ink py-8 md:grid-cols-12 md:gap-6 md:py-10"
    >
      <div className="md:col-span-4">
        <p className="wide text-2xl text-tomato md:text-[1.9vw]">{guide.category}</p>
        <p className="mt-3 text-sm">
          {guide.time} · {guide.difficulty.toLowerCase()}
        </p>
      </div>
      <div className="md:col-span-8">
        <h3
          className="serif transition-colors group-hover:text-tomato"
          style={{ fontSize: "clamp(2.25rem, 3.6vw, 4rem)" }}
        >
          {guide.title}
        </h3>
        <p className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg sm:leading-relaxed">
          {guide.teaser}
        </p>
        <p className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span>{guide.tools.join(" · ")}</span>
          <span className="font-medium group-hover:underline">
            Read guide <span className="link-arrow">→</span>
          </span>
        </p>
      </div>
    </Link>
  );
}

export function GuideRowSkeleton() {
  return (
    <div className="grid gap-4 border-t border-ink py-8 md:grid-cols-12 md:gap-6 md:py-10">
      <div className="md:col-span-4">
        <div className="skeleton h-6 w-40" />
        <div className="skeleton mt-3 h-4 w-28" />
      </div>
      <div className="md:col-span-8">
        <div className="skeleton h-10 w-4/5" />
        <div className="skeleton mt-5 h-4 w-full max-w-2xl" />
        <div className="skeleton mt-2 h-4 w-2/3 max-w-xl" />
      </div>
    </div>
  );
}
