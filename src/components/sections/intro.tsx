import { ChatExchange } from "@/components/sections/chat-exchange";

export function Intro() {
  return (
    <section className="px-5 pb-20 pt-20 sm:px-8 md:pb-32 md:pt-32">
      <p
        className="serif md:ml-[18%] md:max-w-[66%]"
        style={{ fontSize: "clamp(2.6rem, 5vw, 6rem)" }}
      >
        N1AMH AI is a practical AI playbook by Niamh — real prompts, real workflows and honest
        notes on the tools, for people who want to use AI, not just read about it.
      </p>

      <div className="mt-16 border-t border-ink pt-8 md:ml-[52%] md:mt-28 md:max-w-[40%]">
        <ChatExchange question="Okay, so what actually works with AI?">
          <div className="space-y-4 text-base leading-relaxed sm:text-lg sm:leading-relaxed">
            <p>
              Hey, it&apos;s Niamh. I spend an unreasonable amount of time testing AI so you
              don&apos;t have to. Everything here has been used on real work — inboxes,
              calendars, decisions, the boring stuff — before it gets written up.
            </p>
            <p>
              Start with the free guides. If you&apos;d rather I just set it up for you,
              that&apos;s what the work section is for.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-medium">
            <a href="#guides" className="underline-grow">
              Browse the guides <span className="link-arrow">→</span>
            </a>
            <a href="#work-with-me" className="underline-grow">
              Work with me <span className="link-arrow">→</span>
            </a>
          </div>
        </ChatExchange>
      </div>
    </section>
  );
}
