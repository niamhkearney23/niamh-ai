import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getGuide, guides, relatedGuides } from "@/lib/guides";
import { GuideMetadata } from "@/components/ui/guide-metadata";
import { CopyPrompt } from "@/components/ui/copy-prompt";
import { GuideCallout } from "@/components/ui/guide-callout";
import { ReadingProgress } from "@/components/ui/reading-progress";
import { GuideRow } from "@/components/sections/guide-row";
import { TypeText } from "@/components/ui/type-text";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.teaser,
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const guideIndex = guides.findIndex((g) => g.slug === slug);
  const next = relatedGuides(slug, 2);

  return (
    <article>
      <ReadingProgress />

      <header className="px-5 pb-12 pt-28 sm:px-8 md:pb-16 md:pt-36">
        <Link href="/#guides" className="underline-grow text-sm font-medium">
          ← All guides
        </Link>
        <p className="wide mt-10 text-xl text-tomato md:text-2xl">
          {guide.category} · Guide {String(guideIndex + 1).padStart(2, "0")}
        </p>
        <h1 className="serif mt-5 max-w-5xl" style={{ fontSize: "clamp(3rem, 7vw, 7.5rem)" }}>
          <TypeText text={guide.title} trigger="load" delay={150} speed={28} />
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-snug sm:text-2xl">{guide.outcome}</p>
      </header>

      <div className="px-5 sm:px-8">
        <div className="border-y border-ink py-6">
          <GuideMetadata guide={guide} />
        </div>
      </div>

      <div className="px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-3xl space-y-10">
          {guide.blocks.map((block, i) => {
            if (block.type === "text") {
              return (
                <div key={i}>
                  {block.heading && (
                    <h2 className="serif" style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)" }}>
                      {block.heading}
                    </h2>
                  )}
                  {block.paragraphs.map((paragraph, pi) => (
                    <p key={pi} className="mt-4 text-lg leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              );
            }
            if (block.type === "prompt") {
              return <CopyPrompt key={i} prompt={block.prompt} label={block.label ?? "Prompt"} />;
            }
            return <GuideCallout key={i} kind={block.kind} heading={block.heading} body={block.body} />;
          })}
        </div>
      </div>

      {next.length > 0 && (
        <section className="bg-acid px-5 py-16 sm:px-8 md:py-24">
          <h2 className="serif" style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}>
            You&apos;ve got this working. What next?
          </h2>
          <div className="mt-10 border-b border-ink">
            {next.map((g) => (
              <GuideRow key={g.slug} guide={g} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
