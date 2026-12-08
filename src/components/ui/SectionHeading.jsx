function SectionHeading({ number, eyebrow, children, description, light = false }) {
  return (
    <div className="mb-[42px] max-[640px]:mb-[30px]" data-reveal>
      <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase leading-[1.5] tracking-[.12em] text-muted">
        <span className="text-lime">{number}</span>
        <i className="h-px w-[30px] bg-[#555860]" />
        <span>{eyebrow}</span>
      </div>
      <div className="mt-[21px] flex items-end justify-between gap-7 max-[640px]:mt-4 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-[13px]">
        <h2 className="m-0 max-w-[760px] font-display text-[clamp(38px,5vw,66px)] font-bold leading-[1.02] tracking-[-.065em] max-[640px]:text-[clamp(36px,10vw,50px)]">
          {children}
        </h2>
        {description && (
          <p className={`m-0 mb-1 max-w-[305px] text-[13px] leading-[1.8] max-[640px]:text-xs ${light ? "text-copy" : "text-muted"}`}>
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export default SectionHeading;
