export function About() {
  return (
    <section id="about" className="scroll-mt-16 bg-tomato px-5 py-20 text-paper sm:px-8 md:py-28">
      <p className="serif" style={{ fontSize: "clamp(2.6rem, 5vw, 6rem)" }}>
        I&apos;m not an AI expert. Which is kind of the point — I&apos;m someone with too many tabs
        open who started using these tools for actual work.
      </p>

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-6">
        <div className="wide flex flex-col gap-2 text-[13vw] text-acid md:col-span-5 md:col-start-2 md:text-[4.2vw]">
          <span>Test.</span>
          <span>Break.</span>
          <span>Keep.</span>
        </div>
        <div className="space-y-5 text-lg leading-relaxed md:col-span-5 md:col-start-8">
          <p>
            Not a developer. Not an AI researcher. Just someone who uses these tools every day,
            on inboxes, calendars, decisions and the boring admin in between.
          </p>
          <p>I test things. I break things. I keep what works.</p>
          <p>
            Then I put it here: the setup steps, the exact prompts and the guardrails, so you
            can use the same thing this afternoon.
          </p>
        </div>
      </div>
    </section>
  );
}
