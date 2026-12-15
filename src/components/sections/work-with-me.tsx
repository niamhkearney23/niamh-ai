import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { TypeText } from "@/components/ui/type-text";

export function WorkWithMe() {
  return (
    <section id="work-with-me" className="scroll-mt-16 bg-acid px-5 py-20 sm:px-8 md:py-28">
      <h2 className="serif md:ml-[14%]" style={{ fontSize: "clamp(3rem, 6vw, 6.5rem)" }}>
        <TypeText text="Work with me" speed={60} />
      </h2>

      <div className="mt-10 grid gap-8 border-t border-ink pt-10 md:ml-[14%] md:grid-cols-12 md:gap-6">
        <p className="wide text-[10vw] text-tomato md:col-span-5 md:text-[3vw]">Hire me</p>

        <div className="md:col-span-7">
          <p className="serif" style={{ fontSize: "clamp(2.2rem, 3.8vw, 4.25rem)" }}>
            Everything on this site is free to steal. If you want it set up for you
            specifically, that&apos;s a gig, not a guide.
          </p>

          <p className="mt-10 max-w-xl text-lg">
            Gigs are booked through Fiverr and tailored to how you actually work. They can
            include:
          </p>
          <ul className="square-list mt-4 max-w-xl text-lg">
            {services.map((service) => (
              <li key={service.title} className="border-b border-ink py-4">
                <span className="font-medium">{service.title}</span>
                <span className="mt-1 block text-base leading-relaxed">{service.description}</span>
              </li>
            ))}
          </ul>

          <a
            href={site.fiverrUrl}
            target="_blank"
            rel="noreferrer"
            className="wide mt-12 inline-block text-2xl text-tomato underline decoration-2 underline-offset-8 sm:text-3xl"
          >
            Hire me on Fiverr <span className="link-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
