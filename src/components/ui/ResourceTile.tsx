import Link from "next/link";

type ResourceTileProps = {
  icon: string;
  label: string;
  description: string;
  href: string;
};

export default function ResourceTile({
  icon,
  label,
  description,
  href,
}: ResourceTileProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-4 p-6 bg-white rounded-brand-lg border border-black/6 shadow-soft hover:shadow-brand hover:-translate-y-1 hover:border-[#DB5E81]/25 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#DB5E81]"
      aria-label={`${label}: ${description}`}
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-brand bg-[#DB5E81]/10 flex items-center justify-center text-2xl group-hover:bg-[#DB5E81]/20 transition-colors duration-200">
        {icon}
      </div>

      {/* Content */}
      <div>
        <h3 className="font-display font-bold text-lg text-black group-hover:text-[#DB5E81] transition-colors duration-200 mb-1.5">
          {label}
        </h3>
        <p className="text-sm text-black/55 font-body leading-relaxed">
          {description}
        </p>
      </div>

      {/* Arrow */}
      <div className="flex items-center gap-1 text-[#DB5E81] text-sm font-display font-semibold mt-auto">
        <span>Explore</span>
        <svg
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </Link>
  );
}
