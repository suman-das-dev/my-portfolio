import { ArrowUpRight, Check, Code2 } from "lucide-react";
import {
  SiAxios,
  SiCss,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiI18Next,
  SiJavascript,
  SiPostman,
  SiReact,
  SiReacthookform,
  SiReactrouter,
  SiRedux,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { skills } from "../../../data/portfolio.js";
import SectionHeading from "../../ui/SectionHeading.jsx";

const skillIcons = {
  JavaScript: [SiJavascript, "#f7df1e"],
  TypeScript: [SiTypescript, "#3178c6"],
  HTML: [SiHtml5, "#e34f26"],
  CSS: [SiCss, "#1572b6"],
  React: [SiReact, "#61dafb"],
  "React Router": [SiReactrouter, "#f44250"],
  "Tailwind CSS": [SiTailwindcss, "#38bdf8"],
  "shadcn/ui": [SiShadcnui, "#f3f4f6"],
  "Redux Toolkit": [SiRedux, "#764abc"],
  "RTK Query": [SiRedux, "#764abc"],
  "Axios": [SiAxios, "#671ddf"],
  "React Hook Form": [SiReacthookform, "#ec5990"],
  i18next: [SiI18Next, "#26a69a"],
  Git: [SiGit, "#f05032"],
  GitHub: [SiGithub, "#f3f4f6"],
  Vite: [SiVite, "#bd34fe"],
  Firebase: [SiFirebase, "#ffca28"],
  Figma: [SiFigma, "#f24e1e"],
  Postman: [SiPostman, "#ff6c37"],
};

function SkillsSection() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_78%_12%,rgba(201,255,79,0.06),transparent_32%),#0d0f12] py-[clamp(76px,9vw,120px)] text-text" id="skills">
      <div className="pointer-events-none absolute -bottom-[240px] -right-[190px] size-[480px] rounded-full border border-lime/20 shadow-[0_0_0_35px_#c9ff4f0e,0_0_0_70px_#c9ff4f08]" />
      <div className="relative z-[1] mx-auto w-[calc(100%-38px)] max-w-[1200px] min-[641px]:w-[calc(100%-64px)]">
        <SectionHeading
          number="04"
          eyebrow="MY TOOLKIT"
          light
          description="The tools I reach for to shape accessible interfaces and dependable frontend experiences."
        >
          A thoughtful stack
          <br />
          for <em>real products.</em>
        </SectionHeading>

        <div className="grid grid-cols-1 items-start gap-5 min-[851px]:grid-cols-[minmax(240px,.75fr)_minmax(0,1.25fr)]">
          <div className="sticky top-[25px] min-h-[365px] overflow-hidden rounded-[15px] border border-lime/20 bg-[linear-gradient(145deg,#191b20,#101216_75%)] p-[25px] max-[850px]:relative max-[850px]:top-auto max-[850px]:min-h-[270px]" data-reveal>
            <div className="absolute right-[-34px] top-[21px] grid size-[150px] place-items-center rounded-full border border-lime/35">
              <span className="absolute size-[110px] rounded-full border border-dashed border-lime/25" />
              <span className="absolute size-[72px] rounded-full border border-lime/15 bg-lime/10" />
              <span className="relative z-[1] font-display text-[22px] font-bold tracking-[-.07em]">UI</span>
              <i className="absolute right-[29px] top-5 z-[2] size-[6px] rounded-full bg-lime" />
              <i className="absolute bottom-[17px] left-[38px] z-[2] size-1 rounded-full bg-lime" />
              <i className="absolute left-[-3px] top-[70px] z-[2] size-[5px] rounded-full bg-lime" />
            </div>
            <span className="relative z-[1] mt-[137px] block font-mono text-[8px] font-medium tracking-[.12em] text-lime max-[850px]:mt-[85px]">HOW I LIKE TO WORK</span>
            <h3 className="relative z-[1] mb-[10px] mt-[13px] font-display text-[27px] font-bold leading-[1.12] tracking-[-.055em]">Clear thinking.<br />Careful execution.</h3>
            <p className="relative z-[1] m-0 max-w-[270px] text-[11px] leading-[1.75] text-copy">From a first Figma frame to a polished release, I enjoy bringing the whole interface together.</p>
            <a className="relative z-[1] mt-5 inline-flex items-center gap-[6px] text-[10px] font-bold text-lime" href="#projects">See it in practice <ArrowUpRight size={14} /></a>
          </div>
          <div className="grid grid-cols-1 gap-[10px] min-[561px]:grid-cols-2">
            {skills.map(({ title, icon: Icon, description, items }, index) => (
              <article
                className="min-h-[153px] rounded-xl border border-line-soft bg-panel-raised p-4 transition duration-200 hover:-translate-y-0.5 hover:bg-panel-hover max-[560px]:min-h-0"
                data-reveal
                key={title}
                style={{ transitionDelay: `${(index % 2) * 80}ms` }}
              >
                <div className="flex items-center gap-2 text-lime">
                  <span className="font-mono text-[8px] font-medium text-[#92949c]">0{index + 1}</span>
                  <Icon size={18} strokeWidth={1.7} />
                  <h3 className="m-0 flex-1 font-display text-xs font-bold text-text">{title}</h3>
                  <Check className="text-lime" size={15} />
                </div>
                <p className="mb-[11px] mt-[10px] min-h-7 text-[9px] leading-[1.55] text-muted max-[560px]:min-h-0">{description}</p>
                <div className="flex flex-wrap gap-[5px]">
                  {items.map((item) => {
                    const [Icon, color] = skillIcons[item] ?? [Code2, "currentColor"];
                    return (
                      <span className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[5px] border border-line-soft bg-[#0c0d10] px-[7px] py-[5px] text-[8px] text-[#d3d4d8]" key={item}>
                        <Icon size={11} aria-hidden="true" style={{ color }} />
                        {item}
                      </span>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
