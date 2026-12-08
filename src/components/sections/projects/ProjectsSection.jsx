import { ArrowUpRight, Github, KeyRound, Link2, MapPin, MousePointer2, QrCode } from "lucide-react";
import { projects } from "../../../data/portfolio.js";
import SectionHeading from "../../ui/SectionHeading.jsx";

function ProjectPreview({ project }) {
  const isLinkPro = project.preview === "linkpro";

  return (
    <a
      className="group relative block h-[270px] overflow-hidden max-[560px]:h-[225px]"
      href={project.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.title} project`}
    >
      {isLinkPro ? (
        <div className="relative h-full overflow-hidden bg-[radial-gradient(ellipse_at_85%_12%,rgba(201,255,79,0.12),transparent_32%),linear-gradient(145deg,#171a1e,#090a0d)] p-[18px] max-[560px]:p-3">
          <div className="absolute -bottom-28 -left-16 size-64 rounded-full border border-lime/10 shadow-[0_0_0_24px_#c9ff4f05,0_0_0_48px_#c9ff4f04]" />
          <div className="group relative h-full rotate-[-1deg] overflow-hidden rounded-[14px] border border-white/10 bg-[#0e1014]/95 shadow-[0_18px_48px_#00000070] transition-transform duration-300 group-hover:rotate-0">
            <div className="flex h-9 items-center justify-between border-b border-white/[.08] px-4">
              <span className="inline-flex items-center gap-2 font-display text-[11px] font-bold text-white"><span className="grid size-5 place-items-center rounded-md bg-lime text-[#101216]"><Link2 size={12} /></span> link<span className="-ml-2 text-lime">.</span>pro</span>
              <span className="inline-flex items-center gap-[6px] rounded-full border border-white/10 bg-white/[.04] px-2 py-1 font-mono text-[7px] text-copy"><i className="size-[5px] rounded-full bg-lime" /> PRODUCT PREVIEW</span>
            </div>
            <div className="grid h-[calc(100%-36px)] grid-cols-[minmax(0,1fr)_126px] gap-3 p-[14px] max-[560px]:grid-cols-[minmax(0,1fr)_82px] max-[560px]:gap-2 max-[560px]:p-[10px]">
              <div className="min-w-0">
                <p className="m-0 font-mono text-[7px] font-medium tracking-[.12em] text-muted">LINK ANALYTICS</p>
                <div className="mt-[7px]">
                  <strong className="block font-display text-[18px] font-bold leading-tight tracking-[-.04em] text-white max-[560px]:text-base">Your links,<br />working smarter.</strong>
                  <span className="mt-1 block text-[8px] text-copy">Clicks, scans and bio pages in one place</span>
                </div>
                <div className="mt-3 flex h-[68px] items-end gap-[7px] border-b border-white/10 pb-1 max-[560px]:gap-1">
                  {["h-7", "h-10", "h-8", "h-14", "h-11", "h-[62px]", "h-[53px]"].map((height, index) => (
                    <span className={`flex-1 rounded-t-[3px] bg-gradient-to-t from-lime/20 to-lime/80 ${height}`} key={index} />
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-3 gap-[6px] max-[560px]:gap-1">
                  <div className="rounded-md border border-white/[.07] bg-white/[.03] p-[6px] max-[560px]:p-1"><Link2 className="mb-1 text-lime" size={12} /><span className="block font-mono text-[6px] text-copy">SHORT LINKS</span></div>
                  <div className="rounded-md border border-white/[.07] bg-white/[.03] p-[6px] max-[560px]:p-1"><QrCode className="mb-1 text-lime" size={12} /><span className="block font-mono text-[6px] text-copy">QR CODES</span></div>
                  <div className="rounded-md border border-white/[.07] bg-white/[.03] p-[6px] max-[560px]:p-1"><MousePointer2 className="mb-1 text-lime" size={12} /><span className="block font-mono text-[6px] text-copy">BIO PAGES</span></div>
                </div>
              </div>
              <aside className="grid content-center justify-items-center gap-2 rounded-[10px] border border-lime/15 bg-[linear-gradient(160deg,#1d2220,#101216)] p-2 text-center max-[560px]:px-1">
                <div className="grid size-[68px] place-items-center rounded-lg border border-white/10 bg-[#0b0d0e] text-lime max-[560px]:size-[52px]"><QrCode size={48} strokeWidth={1.4} className="max-[560px]:size-9" /></div>
                <span className="font-mono text-[7px] font-medium uppercase tracking-[.08em] text-muted">Dynamic QR</span>
                <span className="font-mono text-[6px] uppercase tracking-[.06em] text-copy">Scan-ready links</span>
              </aside>
            </div>
          </div>
        </div>
        ) : (
          <div className="relative h-full overflow-hidden bg-[#101216]">
            <img className="absolute inset-0 size-full object-cover brightness-[.78] contrast-[1.06] saturate-[.88] transition-transform duration-700 group-hover:scale-[1.04]" src="/real-estate-cover.jpg" alt="Warm, modern living room featured in a property listing" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090a0d]/95 via-[#090a0d]/25 to-[#090a0d]/10" />
            <div className="absolute inset-x-5 top-5 flex items-center justify-between max-[560px]:inset-x-4 max-[560px]:top-4">
              <span className="inline-flex items-center gap-[6px] rounded-full border border-white/20 bg-[#090a0d]/50 px-3 py-[7px] font-mono text-[8px] font-medium uppercase tracking-[.1em] text-white backdrop-blur-md"><MapPin size={12} className="text-lime" /> Property collection</span>
              <span className="grid size-9 place-items-center rounded-full border border-white/20 bg-[#090a0d]/40 text-white backdrop-blur-md"><ArrowUpRight size={16} /></span>
            </div>
            <div className="absolute bottom-5 left-6 right-6 max-[560px]:bottom-4 max-[560px]:left-4 max-[560px]:right-4">
              <span className="font-mono text-[8px] font-medium uppercase tracking-[.16em] text-lime">A PLACE TO CALL HOME</span>
              <h3 className="mb-3 mt-2 max-w-[360px] font-display text-[clamp(24px,3vw,38px)] font-semibold leading-[1.02] tracking-[-.055em] text-white max-[560px]:text-[25px]">Find your next<br />favorite place.</h3>
              <div className="flex items-center gap-2 text-[9px] text-white/85">
                <span className="rounded-full border border-white/20 bg-white/10 px-[10px] py-[6px] backdrop-blur-sm">Image gallery</span>
                <span className="rounded-full border border-white/20 bg-white/10 px-[10px] py-[6px] backdrop-blur-sm">Maps</span>
              </div>
            </div>
          </div>
        )}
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
                {project.preview === "linkpro" && (
                  <p className="mb-3 inline-flex items-center gap-2 rounded-lg border border-lime/20 bg-lime/5 px-3 py-2 text-[10px] font-medium text-copy">
                    <KeyRound size={13} className="text-lime" aria-hidden="true" />
                    Demo access available on request
                  </p>
                )}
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
