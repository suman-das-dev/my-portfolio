import { ArrowUpRight, BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import { experience } from "../../../data/portfolio.js";
import SectionHeading from "../../ui/SectionHeading.jsx";

function ExperienceSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#101216] py-[clamp(76px,9vw,120px)]" id="experience">
      <div className="pointer-events-none absolute -left-[250px] top-[50px] size-[500px] rounded-full bg-[radial-gradient(circle,rgba(201,255,79,0.05),rgba(201,255,79,0.02)_43%,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-[215px] top-[118px] size-[390px] rounded-full border border-lime/15 shadow-[0_0_0_23px_#c9ff4f08,0_0_0_48px_#c9ff4f05]" />
      <div className="relative z-[1] mx-auto w-[calc(100%-38px)] max-w-[1200px] min-[641px]:w-[calc(100%-64px)]">
        <SectionHeading
          number="02"
          eyebrow="THE JOURNEY SO FAR"
          description="A couple of roles that shaped how I think about building reliable, user-friendly products."
        >
          Experience
          <br />
          with <em>purpose.</em>
        </SectionHeading>

        <div className="grid gap-3">
          {experience.map((item, index) => (
            <article className="group grid grid-cols-[56px_1fr] gap-[18px] rounded-[14px] border border-line bg-panel-raised p-[25px_27px_25px_19px] transition duration-200 hover:-translate-y-0.5 hover:border-lime/40 hover:shadow-[0_16px_38px_#00000040] max-[560px]:grid-cols-[28px_1fr] max-[560px]:gap-[10px] max-[560px]:p-[19px_15px_20px_11px]" data-reveal key={`${item.company}-${item.role}`}>
              <div className="flex flex-col items-center gap-[13px] font-mono text-[10px] font-medium text-lime">
                <span>0{index + 1}</span>
                <i className="w-px flex-1 bg-[#35373d]" />
              </div>
              <div>
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <span className="inline-flex items-center gap-[7px] font-mono text-[9px] font-medium uppercase tracking-[.1em] text-lime"><CalendarDays size={13} /> {item.period}</span>
                    <h3 className="mb-[7px] mt-2 font-display text-[clamp(20px,2.5vw,27px)] font-bold leading-[1.2] tracking-[-.04em] max-[560px]:text-xl">{item.role}</h3>
                    <div className="flex items-center gap-[7px] text-[11px] text-muted max-[560px]:flex-wrap max-[560px]:text-[10px]">
                      <BriefcaseBusiness className="text-lime" size={14} />
                      <strong className="font-bold text-[#e2e3e7]">{item.company}</strong>
                      <span>·</span>
                      <MapPin className="text-lime max-[560px]:hidden" size={13} />
                      <span>{item.location}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="shrink-0 text-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" size={20} />
                </div>
                <p className="mb-[10px] mt-[18px] max-w-[820px] text-xs leading-[1.8] text-copy max-[560px]:text-[10px]">{item.summary}</p>
                <ul className="m-0 grid list-none gap-[7px] p-0">
                  {item.highlights.map((highlight) => (
                    <li className="flex items-start gap-[10px] text-[11px] leading-[1.7] text-muted max-[560px]:text-[10px]" key={highlight}>
                      <span className="mt-[7px] size-[5px] shrink-0 rounded-full bg-lime" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
