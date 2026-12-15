import { Logotype } from "@/components/brand/logotype";
import { TypeText } from "@/components/ui/type-text";

const words = ["Prompt", "Build", "Automate"];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid min-h-[100svh] md:grid-cols-2">
        {/* Lime half. On phones the logotype sits here horizontally. */}
        <div className="order-1 flex flex-col justify-between bg-acid px-5 pb-8 pt-24 sm:px-8 md:order-2 md:pb-12 md:pt-24">
          <h1 className="text-tomato md:sr-only">
            <Logotype className="text-[23vw]" />
          </h1>
          <p
            className="serif mt-10 md:ml-auto md:mt-0 md:max-w-[58%]"
            style={{ fontSize: "clamp(2.5rem, 4.4vw, 5rem)" }}
          >
            <TypeText
              text="AI is getting weird. Let's make it useful."
              delay={300}
              speed={38}
              caret="always"
            />
          </p>
          <p className="mt-10 max-w-md text-sm uppercase leading-snug tracking-wide text-ink sm:text-base md:ml-auto md:mt-auto md:max-w-[min(28rem,calc(100%_-_30vh))]">
            Making AI actually useful. Real prompts, real workflows, tested on real work before
            they get written up. No fluff.
          </p>
        </div>

        {/* Clay half: the stacked words, spaced top / middle / bottom. */}
        <div className="order-2 flex min-h-[70svh] flex-col justify-between bg-clay px-5 py-10 sm:px-8 md:order-1 md:min-h-0 md:py-24 md:pr-[12vh]">
          {words.map((word, i) => (
            <span
              key={word}
              className={`wide text-[11vw] text-acid md:text-[4.4vw] ${
                i === 1 ? "self-end md:self-center" : ""
              }`}
            >
              <TypeText text={word} delay={500 + i * 650} speed={75} />
            </span>
          ))}
        </div>
      </div>

      {/* Desktop: the logotype runs bottom-to-top, biting into the clay half. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 hidden text-tomato md:block"
        style={{
          left: "calc(50% + 10vh)",
          transform: "translate(-50%, -50%) rotate(-90deg)",
          fontSize: "clamp(6rem, 21vh, 19rem)",
        }}
      >
        <Logotype />
      </div>
    </section>
  );
}
