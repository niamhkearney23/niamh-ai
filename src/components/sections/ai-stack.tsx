import { stack } from "@/lib/stack";
import { SectionTitle } from "@/components/ui/section-title";
import { Reveal } from "@/components/ui/reveal";

// Each tool name is typeset like its own wordmark, the way a logo wall mixes
// styles — set in type rather than borrowing anyone's actual logo.
const wordmark: Record<string, { className: string; size: string }> = {
  ChatGPT: { className: "font-semibold tracking-tight", size: "clamp(2.2rem, 3.6vw, 3.6rem)" },
  Claude: { className: "serif", size: "clamp(2.8rem, 4.6vw, 4.6rem)" },
  Perplexity: { className: "wide", size: "clamp(1.3rem, 2.1vw, 2.1rem)" },
  Gemini: { className: "didone", size: "clamp(2.4rem, 3.8vw, 3.8rem)" },
  n8n: { className: "wide", size: "clamp(2.2rem, 3.6vw, 3.6rem)" },
  Zapier: { className: "serif italic", size: "clamp(2.8rem, 4.6vw, 4.6rem)" },
};

function Stars({ rating }: { rating: number | null }) {
  if (rating === null) return <span className="text-sm">Unrated</span>;
  return (
    <Reveal variant="pop" className="inline-block">
      <span aria-label={`${rating} out of 5`} className="text-tomato">
        {"★".repeat(rating)}
        <span className="text-ink/20">{"★".repeat(5 - rating)}</span>
      </span>
    </Reveal>
  );
}

export function AIStack() {
  return (
    <section className="px-5 py-20 sm:px-8 md:py-28">
      <SectionTitle note="No affiliate links, just what's on my machine.">
        Things I&apos;m actually using
      </SectionTitle>

      <ul className="mt-16 grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 md:mt-24 md:grid-cols-3 md:gap-y-24">
        {stack.map((item) => {
          const mark = wordmark[item.name] ?? { className: "serif", size: "3rem" };
          return (
            <li key={item.name} className="flex flex-col items-center text-center">
              <span className={`leading-none ${mark.className}`} style={{ fontSize: mark.size }}>
                {item.name}
              </span>
              <div className="mt-5 flex items-center gap-2 text-sm">
                <Stars rating={item.rating} />
                <span>{item.usage}</span>
              </div>
              <p className="mt-2 max-w-xs text-sm leading-relaxed">{item.comment}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
