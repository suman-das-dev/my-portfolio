import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../../../data/portfolio.js";
import SectionHeading from "../../ui/SectionHeading.jsx";

function ContactSection() {
  return (
    <section className="bg-page-soft py-[clamp(76px,9vw,120px)]" id="contact">
      <div className="mx-auto w-[calc(100%-38px)] max-w-[1200px] min-[641px]:w-[calc(100%-64px)]">
        <SectionHeading
          number="05"
          eyebrow="LET'S BUILD SOMETHING GOOD"
          description="Have a project, an opportunity, or an idea you want to explore? I’d love to hear about it."
        >
          Let&apos;s make
          <br />
          something <em>matter.</em>
        </SectionHeading>

        <div className="relative grid grid-cols-[minmax(0,1fr)_minmax(240px,.7fr)] gap-[30px] overflow-hidden rounded-[20px] border border-lime/25 bg-[radial-gradient(ellipse_at_87%_14%,rgba(201,255,79,0.07),transparent_34%),linear-gradient(130deg,#111318,#15171c_70%,#191c21)] p-[clamp(25px,5vw,55px)] text-text shadow-[0_25px_65px_#00000040] max-[720px]:grid-cols-1 max-[720px]:gap-[30px] max-[720px]:px-[23px] max-[720px]:py-[26px]" data-reveal>
          <div className="pointer-events-none absolute -bottom-[180px] right-[12%] size-[360px] rounded-full border border-lime/20 shadow-[0_0_0_30px_#c9ff4f0e,0_0_0_60px_#c9ff4f08]" />
          <div className="relative z-[1]">
            <span className="inline-flex items-center gap-2 font-mono text-[8px] font-medium tracking-[.1em] text-lime"><i className="size-[7px] rounded-full bg-lime shadow-[0_0_0_4px_#c9ff4f24]" /> OPEN TO A GOOD CONVERSATION</span>
            <h3 className="mb-6 mt-5 font-display text-[clamp(31px,4vw,48px)] font-bold leading-[1.07] tracking-[-.06em] max-[720px]:my-[17px]">Tell me what<br />you&apos;re working on.</h3>
            <a className="inline-flex items-center gap-2 text-xs text-[#d3d4d8]" href={`mailto:${profile.email}`}>
              {profile.email} <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="relative z-[1] grid content-center gap-[17px]">
            <a className="flex min-h-[54px] items-center justify-between gap-4 rounded-[9px] bg-lime px-[17px] text-xs font-bold text-[#101216] transition hover:-translate-y-0.5 hover:bg-[#d7ff70]" href={`mailto:${profile.email}`}>
              <span className="inline-flex items-center gap-[10px]"><Mail size={18} /> Send me an email</span>
              <ArrowUpRight size={18} />
            </a>
            <a className="inline-flex items-center gap-[9px] text-[11px] text-[#c3c4ca] hover:text-white" href={`tel:${profile.phoneLink}`}><Phone className="text-copy" size={15} /> {profile.phone}</a>
            <span className="inline-flex items-center gap-[9px] text-[11px] text-[#c3c4ca]"><MapPin className="text-copy" size={15} /> {profile.location}</span>
          </div>
          <span className="pointer-events-none absolute bottom-[17px] right-[25px] text-right font-display text-[78px] font-extrabold leading-[.78] tracking-[-.09em] text-lime/[.07] max-[720px]:bottom-[14px] max-[720px]:right-[14px] max-[720px]:text-[58px]">LET&apos;S<br />TALK<span className="text-lime">.</span></span>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
