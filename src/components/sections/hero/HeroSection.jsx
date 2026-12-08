import {
  ArrowDown,
  ArrowUpRight,
  Github,
} from "lucide-react";
import { profile } from "../../../data/portfolio.js";

const marqueeSkills = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Redux Toolkit",
  "React Router",
  "Figma",
  "Vite",
  "Firebase",
];

function HeroSection() {
  return (
    <section className="relative pt-16 max-[720px]:pt-[49px] max-[460px]:pt-[38px]" id="home">
      <div className="relative mx-auto grid min-h-[624px] w-[calc(100%-38px)] max-w-[1200px] grid-cols-[minmax(0,1.08fr)_minmax(270px,.92fr)] items-center gap-[38px] pb-[62px] min-[641px]:w-[calc(100%-64px)] max-[980px]:gap-5 max-[720px]:min-h-0 max-[720px]:grid-cols-1 max-[720px]:gap-[10px] max-[720px]:pb-20 max-[460px]:pb-[61px]">
        <div className="relative z-[2] py-[15px] pb-[25px] max-[720px]:pt-[10px]">
          <div className="mb-[25px] flex items-center gap-[9px] font-mono text-[9px] font-medium leading-[1.5] tracking-[.11em] text-copy max-[460px]:flex-wrap max-[460px]:text-[8px]">
            <span className="size-[7px] rounded-full bg-lime shadow-[0_0_0_4px_#c9ff4f22]" />
            FRONTEND DEVELOPER <i className="h-px w-[18px] bg-lime" /> 2+ YEARS <i className="h-px w-[18px] bg-lime" /> {profile.location.toUpperCase()}
          </div>
          <h1 className="m-0 font-display text-[clamp(76px,10vw,138px)] font-extrabold leading-[.82] tracking-[-.09em] text-text max-[980px]:text-[clamp(72px,9vw,108px)] max-[720px]:text-[clamp(66px,13vw,96px)] max-[460px]:text-[clamp(60px,17vw,80px)]">
            <span className="block">SUMAN</span>
            <span className="block text-[clamp(48px,6.8vw,96px)] tracking-[-.075em] text-transparent [-webkit-text-stroke:1px_#c3c4ca] max-[980px]:text-[clamp(46px,6.2vw,72px)] max-[720px]:text-[clamp(42px,8.5vw,68px)] max-[460px]:text-[clamp(37px,10.5vw,46px)]">CHANDRA DAS</span>
          </h1>
          <p className="mb-0 mt-[25px] max-w-[490px] text-sm leading-[1.9] text-copy max-[720px]:max-w-[530px] max-[720px]:text-[13px] max-[460px]:text-xs">
            Frontend developer with 2+ years of experience in React and
            TypeScript. I turn product ideas into accessible, responsive
            interfaces with care for the details.
          </p>
          <div className="mt-[26px] flex items-center gap-3 max-[460px]:flex-wrap max-[460px]:gap-[10px]">
            <a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-text px-[22px] font-mono text-[11px] font-medium text-[#101216] transition hover:-translate-y-0.5 hover:bg-[#d9dadd] max-[460px]:min-h-[45px] max-[460px]:px-[15px] max-[460px]:text-[10px]" href="#experience">
              View experience
            </a>
            <a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#111318] px-[17px] font-mono text-[11px] font-medium text-[#e2e3e7] transition hover:-translate-y-0.5 hover:border-lime/70 hover:text-lime max-[460px]:min-h-[45px] max-[460px]:px-[15px] max-[460px]:text-[10px]" href={profile.github} target="_blank" rel="noreferrer">
              <Github size={14} /> GitHub <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="relative grid min-h-[500px] place-items-center max-[980px]:min-h-[460px] max-[720px]:mt-1 max-[720px]:min-h-[440px] max-[460px]:min-h-[385px]">
          <div className="absolute size-[315px] rounded-full bg-lime/[.07] blur-[2px] max-[460px]:size-[230px]" />
          <div className="absolute size-[420px] animate-spin rounded-full border border-lime/10 border-t-lime/50 [animation-duration:48s] [animation-direction:reverse] motion-reduce:animate-none max-[980px]:size-[350px] max-[720px]:size-[350px] max-[460px]:size-[290px]" />
          <div className="absolute size-[350px] animate-spin rounded-full border border-dashed border-lime/25 [animation-duration:32s] motion-reduce:animate-none max-[980px]:size-[295px] max-[720px]:size-[295px] max-[460px]:size-[245px]" />
          <div className="relative z-[1] aspect-[3/4] w-[min(350px,74%)] rotate-2 overflow-hidden rounded-[22px_22px_110px_22px] border border-lime/40 bg-lime/5 p-[7px] shadow-[0_35px_90px_#05152e80] max-[720px]:w-[min(330px,71%)] max-[460px]:w-[min(280px,76%)]">
            <img className="h-full w-full rounded-[16px_16px_102px_16px] object-cover object-[center_45%] brightness-[.86] contrast-[1.08] saturate-[.92]" src={profile.portrait} alt={profile.name} width="1050" height="1400" fetchpriority="high" />
            <span className="pointer-events-none absolute inset-[7px] rounded-[16px_16px_102px_16px] border border-white/20" />
          </div>
          <div className="absolute right-[4%] top-[38px] z-[2] grid rotate-1 gap-1 rounded-lg border border-lime/20 bg-panel/95 px-[14px] py-[11px] font-mono text-[8px] font-medium leading-[1.5] tracking-[.08em] text-[#d3d4d8] max-[720px]:right-[8%] max-[460px]:right-[1%] max-[460px]:top-6 max-[460px]:px-[10px] max-[460px]:py-2 max-[460px]:text-[7px]">
            <span className="text-lime">01 / 02</span>
            <span>FRONTEND ENGINEER</span>
          </div>
          <div className="absolute bottom-[25px] left-[-1%] z-[2] w-[225px] -rotate-2 rounded-[10px] border border-lime/25 bg-[#0e1014f2] px-[14px] pb-3 pt-[11px] font-mono text-[9px] leading-[1.55] shadow-[0_16px_42px_#04122675] max-[980px]:left-[-2%] max-[980px]:w-[200px] max-[720px]:left-[8%] max-[460px]:bottom-[2px] max-[460px]:left-0 max-[460px]:w-[182px] max-[460px]:text-[8px]" aria-label="Frontend stack">
            <div className="mb-[9px] flex items-center gap-[5px] border-b border-lime/20 pb-2 text-[7px] text-muted"><i className="size-[6px] rounded-full bg-lime" /><i className="size-[6px] rounded-full bg-[#c9ff4f]" /><i className="mr-auto size-[6px] rounded-full bg-[#34363c]" /><span>current-stack.js</span></div>
            <p className="my-0.5 text-[#c3c4ca]"><b className="font-medium text-copy">const</b> stack = [</p>
            <p className="my-0.5 pl-[15px] text-[#c3c4ca]"><em className="not-italic text-lime">&quot;React&quot;</em>, <em className="not-italic text-lime">&quot;TypeScript&quot;</em>,</p>
            <p className="my-0.5 pl-[15px] text-[#c3c4ca]"><em className="not-italic text-lime">&quot;Tailwind CSS&quot;</em></p>
            <p className="my-0.5 text-[#c3c4ca]">];</p>
          </div>
          <span className="absolute bottom-[72px] right-[3%] inline-flex rotate-[5deg] items-center gap-[5px] font-mono text-[7px] font-medium tracking-[.1em] text-copy max-[460px]:right-0 max-[460px]:bottom-[41px] max-[460px]:text-[6px]">BUILT WITH CARE <ArrowUpRight size={12} /></span>
        </div>
      </div>

      <a className="absolute bottom-[82px] right-[5.3%] inline-flex items-center gap-[9px] font-mono text-[8px] font-medium tracking-[.12em] text-subtle max-[720px]:hidden" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={14} />
      </a>

      <div className="relative overflow-hidden border-y border-lime/15 bg-page/50 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-[1] before:w-20 before:bg-gradient-to-r before:from-[#08090b] before:to-transparent before:content-[''] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-[1] after:w-20 after:bg-gradient-to-l after:from-[#08090b] after:to-transparent after:content-['']" aria-label="Tools and technologies">
        <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((repeat) => (
            <div className="flex w-max items-center gap-[42px] px-[21px] py-[19px] max-[460px]:gap-[25px] max-[460px]:p-4" key={repeat} aria-hidden={repeat === 1}>
              {marqueeSkills.map((skill) => (
                <span className="inline-flex items-center gap-[10px] whitespace-nowrap font-mono text-[9px] font-medium uppercase tracking-[.12em] text-[#c3c4ca]" key={`${repeat}-${skill}`}><i className="size-[6px] rounded-full bg-lime" />{skill}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
