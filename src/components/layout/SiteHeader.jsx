import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "../../data/portfolio.js";

const links = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="relative z-10 mx-auto mt-[18px] flex min-h-[76px] w-[calc(100%-36px)] max-w-[1200px] items-center justify-between rounded-[20px] border border-white/[.08] bg-[#111318e8] px-4 py-[10px] shadow-[0_16px_48px_#00000045] backdrop-blur-2xl min-[641px]:w-[calc(100%-64px)] max-[760px]:mt-3 max-[760px]:min-h-[68px] max-[760px]:rounded-[18px] max-[760px]:px-3">
      <a className="inline-flex min-w-0 items-center gap-3 text-text" href="#home" aria-label={`${profile.name}, home`} onClick={closeMenu}>
        <span className="grid size-[42px] shrink-0 place-items-center rounded-[14px] bg-lime font-display text-sm font-extrabold tracking-[-.08em] text-[#101216] shadow-[0_0_24px_#c9ff4f30] max-[760px]:size-[40px]">SD</span>
        <span className="grid min-w-0 gap-[3px]">
          <span className="truncate font-display text-[13px] font-bold leading-tight tracking-[-.02em] text-white max-[400px]:text-xs">SUMAN CHANDRA DAS</span>
          <span className="font-mono text-[8px] font-medium uppercase tracking-[.14em] text-muted">Frontend Developer</span>
        </span>
      </a>
      <button
        className="hidden size-[42px] shrink-0 items-center justify-center rounded-[13px] border border-white/10 bg-white/[.04] text-text transition hover:border-lime/40 hover:bg-lime/10 max-[760px]:inline-flex"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={`flex items-center gap-1 max-[760px]:absolute max-[760px]:left-0 max-[760px]:right-0 max-[760px]:top-[calc(100%+10px)] max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:gap-1 max-[760px]:rounded-[18px] max-[760px]:border max-[760px]:border-white/10 max-[760px]:bg-[#111318f5] max-[760px]:p-[9px] max-[760px]:shadow-[0_18px_36px_#00000070] ${menuOpen ? "max-[760px]:flex" : "max-[760px]:hidden"}`} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a className="inline-flex min-h-[40px] items-center justify-center rounded-[12px] px-3 font-mono text-[10px] font-medium tracking-[.04em] text-[#aeb0b7] transition-colors hover:bg-white/[.05] hover:text-white max-[760px]:justify-start max-[760px]:px-[14px] max-[760px]:text-[12px]" key={href} href={href} onClick={closeMenu}>{label}</a>
        ))}
        <a className="ml-2 inline-flex min-h-[40px] items-center justify-center gap-[7px] rounded-[12px] bg-lime px-[14px] font-mono text-[10px] font-bold tracking-[.03em] text-[#101216] transition hover:-translate-y-0.5 hover:bg-[#d7ff70] max-[760px]:ml-0 max-[760px]:mt-1 max-[760px]:justify-between max-[760px]:px-[14px] max-[760px]:text-xs" href={profile.linkedin} target="_blank" rel="noreferrer" onClick={closeMenu}>
          <span>Let&apos;s talk</span> <ArrowUpRight size={14} />
        </a>
      </nav>
    </header>
  );
}

export default SiteHeader;
