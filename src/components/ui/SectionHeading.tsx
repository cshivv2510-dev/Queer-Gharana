type SectionHeadingProps = {
  eyebrow?: string;
  heading: string;
  subtext?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean; // for dark backgrounds
};

export default function SectionHeading({
  eyebrow,
  heading,
  subtext,
  align = "left",
  className = "",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center text-xs font-display font-semibold uppercase tracking-[0.12em] ${
            light ? "text-white/60" : "text-[#DB5E81]"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display font-bold leading-tight ${
          light ? "text-white" : "text-black"
        }`}
      >
        {heading}
      </h2>
      {subtext && (
        <p
          className={`text-base leading-relaxed max-w-2xl ${
            light ? "text-white/70" : "text-black/60"
          } font-body`}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}
