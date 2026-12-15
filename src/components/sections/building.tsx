import { projects, type Project } from "@/lib/building";
import { SectionTitle } from "@/components/ui/section-title";

function Row({ project }: { project: Project }) {
  const inner = (
    <>
      <p className="wide text-acid md:col-span-8" style={{ fontSize: "clamp(2.25rem, 6vw, 6.5rem)" }}>
        {project.name}
      </p>
      <div className="md:col-span-4 md:text-right">
        <p className="inline-flex items-center gap-3 text-sm uppercase tracking-wide">
          <span aria-hidden className="live-dot" />
          {project.status}
        </p>
        {project.description && (
          <p className="mt-2 text-base leading-relaxed">{project.description}</p>
        )}
        {project.href && (
          <p className="mt-2 text-sm font-medium">
            Take a look <span className="link-arrow">→</span>
          </p>
        )}
      </div>
    </>
  );

  const className =
    "grid gap-3 border-t border-paper/30 py-8 md:grid-cols-12 md:items-center md:gap-6";

  return project.href ? (
    <a href={project.href} target="_blank" rel="noreferrer" className={`group ${className}`}>
      {inner}
    </a>
  ) : (
    <div className={className}>{inner}</div>
  );
}

export function Building() {
  return (
    <section id="building" className="scroll-mt-16 bg-ink px-5 py-20 text-paper sm:px-8 md:py-28">
      <SectionTitle note="Things I'm making right now. More on each soon.">
        What I&apos;m building
      </SectionTitle>

      <div className="mt-12 border-b border-paper/30">
        {projects.map((project) => (
          <Row key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
