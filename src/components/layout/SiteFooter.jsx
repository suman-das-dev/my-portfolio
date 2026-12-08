import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "../../data/portfolio.js";

function SiteFooter() {
  return (
    <footer className="bg-[#07080a] py-[22px] text-muted">
      <div className="mx-auto grid w-[calc(100%-38px)] max-w-[1200px] grid-cols-[1fr_auto_1fr] items-center gap-[15px] min-[641px]:w-[calc(100%-64px)] max-[600px]:grid-cols-[1fr_auto]">
        <a className="inline-flex items-center gap-[9px] font-mono text-[8px] font-medium tracking-[.1em] text-text" href="#home">
          <span className="grid size-[31px] place-items-center rounded-full bg-lime font-display text-[11px] font-extrabold tracking-[-.08em] text-[#101216]">SD</span>
          <span>SUMAN CHANDRA DAS</span>
        </a>
        <span className="font-mono text-[7px] font-medium tracking-[.08em] text-subtle max-[600px]:hidden">DESIGNED &amp; BUILT WITH CARE <i className="text-lime not-italic">✳</i></span>
        <div className="flex items-center justify-end gap-3">
          <a className="grid size-[30px] place-items-center rounded-full border border-lime/30 text-[#c3c4ca] transition-colors hover:bg-lime hover:text-[#101216]" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a className="grid size-[30px] place-items-center rounded-full border border-lime/30 text-[#c3c4ca] transition-colors hover:bg-lime hover:text-[#101216]" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a className="ml-[5px] inline-flex items-center gap-[5px] font-mono text-[7px] font-medium tracking-[.08em] text-[#c3c4ca]" href="#home">BACK TO TOP <ArrowUpRight size={13} /></a>
        </div>
        <span className="col-span-full border-t border-lime/15 pt-3 font-mono text-[7px] font-medium tracking-[.08em] text-subtle max-[600px]:text-[6px]">© {new Date().getFullYear()} SUMAN CHANDRA DAS</span>
      </div>
    </footer>
  );
}

export default SiteFooter;
