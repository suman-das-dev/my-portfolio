import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { projects } from "../../../data/portfolio.js";
import SectionHeading from "../../ui/SectionHeading.jsx";

function ProjectPreview({ project }) {
  return (
    <a
      className={`group relative block h-[245px] overflow-hidden px-6 pt-[22px] max-[900px]:h-[clamp(220px,38vw,300px)] max-[560px]:h-[215px] max-[560px]:px-[13px] max-[560px]:pt-4 ${project.preview === "realestate" ? "bg-[radial-gradient(ellipse_at_23%_60%,rgba(201,255,79,0.05),transparent_44%),#101216]" : "bg-[radial-gradient(ellipse_at_70%_30%,rgba(201,255,79,0.05),transparent_48%),#101216]"}`}
      href={project.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.title} project`}
    >
      <div className="relative h-full overflow-hidden rounded-t-[10px] border border-b-0 border-line-soft bg-[#17191f] shadow-[0_13px_32px_#00000066] transition-transform duration-300 group-hover:-translate-y-[5px]">
        <div className="flex h-[27px] items-center gap-[9px] border-b border-line-soft px-[10px] font-mono text-[7px] font-medium text-muted">
          <div className="flex gap-1"><i className="size-[5px] rounded-full bg-lime" /><i className="size-[5px] rounded-full bg-subtle" /><i className="size-[5px] rounded-full bg-[#555860]" /></div>
          <span className="flex-1 text-center">{project.previewLabel}</span>
          <ExternalLink className="text-lime" size={13} />
        </div>
        {project.preview === "linkpro" ? (
          <div className="grid h-[calc(100%-27px)] grid-cols-[48px_1fr] text-text">
            <aside className="flex flex-col items-center gap-[15px] border-r border-line-soft py-3 text-[10px] text-muted">
              <b className="mb-[3px] font-display text-xs font-extrabold text-text">link<span className="text-lime">.</span></b>
              <i>⌂</i><i>↗</i><i>▦</i><i>▤</i>
            </aside>
            <div className="px-[4%] py-3">
              <div className="flex items-center justify-between">
                <div className="grid gap-[3px]"><small className="font-mono text-[6px] font-medium text-subtle">WORKSPACE / OVERVIEW</small><strong className="font-display text-[clamp(12px,1.4vw,16px)] font-bold">Your links</strong></div>
                <span className="rounded-[4px] bg-panel px-[9px] py-[6px] font-mono text-[6px] font-medium text-text">+ Create link</span>
              </div>
              <div className="my-3 grid grid-cols-3 gap-[7px]">
                <div className="grid min-h-[51px] content-between rounded-[5px] border border-line-soft bg-[#202228] p-2 max-[900px]:min-h-[60px]"><i className="font-mono text-xs not-italic text-lime">↗</i><span className="font-mono text-[5px] font-medium tracking-[.04em] text-copy">BRANDED SHORT LINKS</span></div>
                <div className="grid min-h-[51px] content-between rounded-[5px] border border-line-soft bg-[#202228] p-2 max-[900px]:min-h-[60px]"><i className="font-mono text-xs not-italic text-lime">▦</i><span className="font-mono text-[5px] font-medium tracking-[.04em] text-copy">DYNAMIC QR CODES</span></div>
                <div className="grid min-h-[51px] content-between rounded-[5px] border border-line-soft bg-[#202228] p-2 max-[900px]:min-h-[60px]"><i className="font-mono text-xs not-italic text-lime">▤</i><span className="font-mono text-[5px] font-medium tracking-[.04em] text-copy">LINK-IN-BIO PAGES</span></div>
              </div>
              <div className="grid gap-[6px]">
                <small className="font-mono text-[6px] font-medium text-subtle">LINK PERFORMANCE</small>
                <span className="flex items-center gap-[6px] border-t border-line-soft py-[5px] text-[6px] text-copy"><i className="size-[5px] rounded-full bg-lime" /> Click and scan analytics <b className="ml-auto font-medium text-lime">↗</b></span>
                <span className="flex items-center gap-[6px] border-t border-line-soft py-[5px] text-[6px] text-copy"><i className="size-[5px] rounded-full bg-lime" /> Live date-range filters <b className="ml-auto font-medium text-lime">↗</b></span>
                <span className="flex items-center gap-[6px] border-t border-line-soft py-[5px] text-[6px] text-copy"><i className="size-[5px] rounded-full bg-lime" /> Subscriber billing <b className="ml-auto font-medium text-lime">↗</b></span>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-[calc(100%-27px)] px-[5%] text-text">
            <div className="flex h-9 items-center justify-between border-b border-line-soft">
              <b className="font-display text-[10px] font-extrabold tracking-[-.03em]">PROPERTY<span className="text-lime">.</span></b>
              <small className="font-mono text-[5px] font-medium text-muted max-[560px]:hidden">LISTINGS　 DETAILS　 GALLERY</small>
              <span className="font-mono text-[6px] font-semibold text-[#c3c4ca]">EXPLORE</span>
            </div>
            <div className="grid gap-[3px] py-[9px] pb-[10px]">
              <small className="font-mono text-[6px] font-medium tracking-[.08em] text-lime">FIND A PLACE THAT FEELS LIKE HOME</small>
              <strong className="font-display text-[clamp(14px,1.8vw,21px)] font-bold leading-[1.1] tracking-[-.05em]">Spaces to call <em className="font-serif font-normal not-italic text-lime">your own.</em></strong>
            </div>
            <div className="grid h-[94px] grid-cols-[1.25fr_1fr] grid-rows-2 gap-[7px] max-[900px]:h-[115px]">
              <div className="relative row-span-2 flex items-end overflow-hidden rounded-[5px] bg-[linear-gradient(140deg,#24272d,#17191f)] p-[7px]">
                <i className="absolute inset-[10px_12px_20px] border border-b-0 border-lime/20 bg-[linear-gradient(155deg,transparent_49%,rgba(201,255,79,0.3)_50%_52%,transparent_53%)] [clip-path:polygon(50%_0,100%_34%,90%_34%,90%_100%,10%_100%,10%_34%,0_34%)]" />
                <span className="relative z-[1] font-mono text-[5px] font-medium tracking-[.08em] text-[#e4e5e8]">INTERACTIVE PROPERTY GALLERY</span>
              </div>
              <div className="relative flex items-end overflow-hidden rounded-[5px] bg-[repeating-linear-gradient(45deg,#1d2026_0_12px,#262930_12px_14px)] p-[7px]">
                <i className="absolute inset-[7px_10px_23px] bg-[radial-gradient(circle_at_54%_46%,#c9ff4f_0_3px,transparent_4px)]" />
                <span className="relative z-[1] font-mono text-[5px] font-medium tracking-[.08em] text-[#e4e5e8]">GOOGLE MAPS</span>
              </div>
              <div className="relative flex items-end overflow-hidden rounded-[5px] bg-[#1b1d22] p-[7px]">
                <i className="absolute inset-[9px_15px_24px] border-y-2 border-lime/30" />
                <span className="relative z-[1] font-mono text-[5px] font-medium tracking-[.08em] text-[#e4e5e8]">PROPERTY DETAILS</span>
              </div>
            </div>
          </div>
        )}
        <span className="absolute right-[10px] top-[10px] grid size-[30px] translate-x-[-3px] translate-y-[3px] place-items-center rounded-full border border-[#45474e] bg-[#1b1d22] text-text opacity-0 transition group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={17} /></span>
      </div>
    </a>
  );
}

function ProjectsSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_0%_25%,rgba(201,255,79,0.04),transparent_30%),#0c0e11] py-[clamp(76px,9vw,120px)]" id="projects">
      <div className="relative z-[1] mx-auto w-[calc(100%-38px)] max-w-[1200px] min-[641px]:w-[calc(100%-64px)]">
        <SectionHeading
          number="03"
          eyebrow="SELECTED WORK"
          description="A couple of real projects where I helped turn product ideas into useful, production-ready interfaces."
        >
          Work that makes
          <br />
          an <em>impact.</em>
        </SectionHeading>

        <div className="grid grid-cols-2 items-start gap-5 max-[900px]:grid-cols-1 max-[560px]:gap-[14px]">
          {projects.map((project) => (
            <article
              className="min-w-0 overflow-hidden rounded-[17px] border border-line bg-panel shadow-[0_15px_44px_#00000040] transition duration-200 hover:-translate-y-[5px] hover:shadow-[0_24px_60px_#00000066]"
              data-reveal
              key={project.number}
              style={{ transitionDelay: `${(Number(project.number) - 1) * 100}ms` }}
            >
              <ProjectPreview project={project} />
              <div className="p-[21px_22px_24px] max-[560px]:p-[17px_16px_20px]">
                <div className="flex items-center gap-[9px] font-mono text-[8px] font-medium tracking-[.1em] text-muted max-[560px]:text-[7px]">
                  <span className="text-lime">{project.number}</span>
                  <i className="h-px w-[19px] bg-[#555860]" />
                  <span>{project.category}</span>
                </div>
                <div className="mt-[11px] flex items-center justify-between gap-[10px]">
                  <h3 className="m-0 font-display text-[clamp(21px,2.4vw,29px)] font-bold tracking-[-.05em] max-[560px]:text-[21px]">{project.title}</h3>
                  <a className="inline-flex items-center gap-[5px] whitespace-nowrap text-[10px] font-bold text-lime hover:text-[#d7ff70] max-[560px]:text-[9px]" href={project.href} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}>
                    Live project <ArrowUpRight size={14} />
                  </a>
                </div>
                <p className="mb-[14px] mt-[9px] text-[11px] leading-[1.75] text-copy max-[560px]:text-[10px]">{project.description}</p>
                <ul className="my-0 grid list-none gap-[7px] border-y border-line-soft py-[13px] pl-0">
                  {project.highlights.map((highlight) => <li className="flex items-start gap-2 text-[10px] leading-[1.6] text-[#aeb0b7] max-[560px]:text-[10px]" key={highlight}><span className="mt-[5px] size-[5px] shrink-0 rounded-full bg-lime" />{highlight}</li>)}
                </ul>
                <div className="mt-[13px] flex flex-wrap gap-[6px]" aria-label={`${project.title} technology stack`}>
                  {project.stack.map((item) => <span className="whitespace-nowrap rounded-[5px] border border-line-soft bg-[#1a1c21] px-2 py-[5px] text-[8px] text-[#c3c4ca]" key={item}>{item}</span>)}
                </div>
                {project.github && (
                  <a className="mt-[14px] inline-flex items-center gap-[5px] text-[10px] font-bold text-lime hover:text-[#d7ff70]" href={project.github} target="_blank" rel="noreferrer">
                    <Github size={14} /> View source code <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
