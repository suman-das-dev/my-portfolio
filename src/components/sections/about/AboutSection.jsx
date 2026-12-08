import { ArrowDownRight, Figma, Layers3, MousePointer2 } from "lucide-react";
import { profile } from "../../../data/portfolio.js";
import SectionHeading from "../../ui/SectionHeading.jsx";

const principles = [
  { icon: Figma, title: "Design-aware", text: "Figma ideas translated into polished interfaces." },
  { icon: MousePointer2, title: "Interaction-minded", text: "Thoughtful details that make products easier to use." },
  { icon: Layers3, title: "Built to grow", text: "Reusable components and maintainable frontend code." },
];

function AboutSection() {
  return (
    <section className="relative isolate overflow-hidden bg-page-soft py-[clamp(76px,9vw,120px)]" id="about">
      <div className="pointer-events-none absolute -right-[200px] -top-[165px] size-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,255,79,0.06)_0%,rgba(201,255,79,0.03)_36%,transparent_69%)]" />
      <div className="pointer-events-none absolute -bottom-[180px] -right-[105px] size-[390px] rounded-full border border-lime/15 shadow-[0_0_0_25px_#c9ff4f0a,0_0_0_52px_#c9ff4f06]" />
      <div className="relative z-[1] mx-auto w-[calc(100%-38px)] max-w-[1200px] min-[641px]:w-[calc(100%-64px)]">
        <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME">
          I care about how
          <br />
          the web <em>feels.</em>
        </SectionHeading>

        <div className="grid grid-cols-[minmax(0,1fr)_minmax(280px,.7fr)] items-start gap-[clamp(40px,9vw,130px)] max-[760px]:grid-cols-1 max-[760px]:gap-[30px]">
          <div className="max-w-[650px]" data-reveal>
            <p className="mb-5 font-display text-[clamp(21px,2.8vw,30px)] font-semibold leading-[1.45] tracking-[-.035em] text-text">
              A frontend developer with a designer&apos;s eye and a soft spot for
              the details that make digital products feel effortless.
            </p>
            <p className="mt-4 text-sm leading-[1.9] text-copy max-[560px]:text-xs">
              I&apos;m {profile.name}, based in {profile.location}. With nearly two
              years of experience, I build production React and TypeScript
              applications — from reusable interface components to data-rich
              product experiences.
            </p>
            <p className="mt-4 text-sm leading-[1.9] text-copy max-[560px]:text-xs">
              I enjoy collaborating across design, product, and engineering to
              turn complex requirements into clear, accessible interfaces.
            </p>
            <a className="mt-[7px] inline-flex items-center gap-[9px] text-xs font-bold text-lime" href="#experience">
              Get to know my journey <ArrowDownRight size={16} />
            </a>
          </div>

          <div className="grid gap-3" data-reveal>
            <div className="relative min-h-[185px] overflow-hidden rounded-[14px] bg-panel-raised p-6 text-text">
              <div className="pointer-events-none absolute -bottom-[115px] -right-10 size-[220px] rounded-full border border-lime/20 shadow-[0_0_0_24px_#c9ff4f0e,0_0_0_48px_#c9ff4f08]" />
              <span className="block h-7 font-serif text-[48px] font-bold leading-[.9] text-lime">“</span>
              <p className="relative z-[1] mb-[21px] mt-[11px] max-w-[280px] font-display text-lg font-semibold leading-[1.45] tracking-[-.035em]">Good interfaces make the next step feel obvious.</p>
              <span className="relative z-[1] font-mono text-[8px] font-medium tracking-[.12em] text-subtle">MY APPROACH TO FRONTEND</span>
            </div>
            <div className="grid gap-[6px] rounded-xl border border-line-soft bg-panel p-[17px_19px]">
              <span className="font-mono text-[8px] font-medium tracking-[.12em] text-lime">EDUCATION</span>
              <strong className="font-display text-[13px] font-bold">Diploma in Electrical Engineering</strong>
              <small className="text-[10px] text-muted">Institute of Computer Science and Technology</small>
            </div>
          </div>
        </div>

        <div className="mt-[62px] grid grid-cols-3 gap-[14px] max-[760px]:mt-10 max-[560px]:grid-cols-1 max-[560px]:gap-[9px]">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <article
              className="min-h-[156px] rounded-xl border border-line bg-[#121419] p-[19px_21px] transition duration-200 hover:-translate-y-1 hover:shadow-[0_15px_35px_#00000040] max-[560px]:min-h-0 max-[560px]:p-4"
              data-reveal
              key={title}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="flex items-center justify-between font-mono text-[9px] font-medium text-lime">
                <span>0{index + 1}</span>
                <Icon size={18} strokeWidth={1.7} />
              </div>
              <h3 className="mb-[5px] mt-[21px] font-display text-base font-bold tracking-[-.03em] max-[560px]:mt-[13px]">{title}</h3>
              <p className="m-0 max-w-[260px] text-[11px] leading-[1.65] text-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
