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
    <header className="relative z-10 mx-auto mt-[18px] flex min-h-[72px] w-[calc(100%-38px)] max-w-[1200px] items-center justify-between rounded-full border border-lime/20 bg-[#111318e8] px-[15px] py-2 shadow-[0_10px_40px_#0617332e] backdrop-blur-2xl min-[641px]:w-[calc(100%-64px)] max-[640px]:mt-3 max-[640px]:min-h-16 max-[640px]:rounded-[19px] max-[640px]:px-2 max-[640px]:py-[7px] max-[640px]:pl-3">
      <a className="inline-flex items-center gap-[11px] text-text" href="#home" aria-label={`${profile.name}, home`} onClick={closeMenu}>
        <span className="grid size-[43px] place-items-center rounded-full bg-lime font-display text-sm font-extrabold tracking-[-.08em] text-[#101216] max-[640px]:size-[39px]">SD</span>
        <span className="font-mono text-[10px] font-semibold tracking-[.12em] max-[640px]:text-[8px]">SUMAN <b className="font-medium text-lime">CHANDRA DAS</b></span>
      </a>
      <button
        className="hidden size-[42px] items-center justify-center rounded-full border border-lime/30 bg-transparent text-text max-[640px]:inline-flex"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={`flex items-center gap-[5px] max-[820px]:gap-0 max-[640px]:absolute max-[640px]:left-0 max-[640px]:right-0 max-[640px]:top-[calc(100%+9px)] max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:gap-1 max-[640px]:rounded-[18px] max-[640px]:border max-[640px]:border-lime/30 max-[640px]:bg-[#111318f5] max-[640px]:p-[10px] max-[640px]:shadow-[0_18px_36px_#071a37a3] ${menuOpen ? "max-[640px]:flex" : "max-[640px]:hidden"}`} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a className="inline-flex min-h-[42px] items-center justify-center gap-[5px] rounded-full px-[14px] text-xs text-[#c3c4ca] transition-colors hover:bg-lime/10 hover:text-white max-[820px]:px-[10px] max-[820px]:text-[11px] max-[640px]:justify-start max-[640px]:px-[14px] max-[640px]:text-[13px]" key={href} href={href} onClick={closeMenu}>{label}</a>
        ))}
        <a className="ml-[6px] inline-flex min-h-[42px] items-center justify-center gap-[5px] rounded-full border border-lime/70 px-[14px] text-xs text-lime transition-colors hover:bg-lime/10 max-[820px]:px-[10px] max-[820px]:text-[11px] max-[640px]:ml-0 max-[640px]:mt-1 max-[640px]:justify-between max-[640px]:px-[14px] max-[640px]:text-[13px]" href={profile.github} target="_blank" rel="noreferrer" onClick={closeMenu}>
          GitHub <ArrowUpRight size={14} />
        </a>
      </nav>
    </header>
  );
}

export default SiteHeader;
