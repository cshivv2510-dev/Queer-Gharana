import type { Resource } from "@/lib/data/resources";

type ResourceListItemProps = {
  resource: Resource;
};

export default function ResourceListItem({ resource }: ResourceListItemProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-4 p-5 bg-white rounded-brand border border-black/6 shadow-soft hover:shadow-brand hover:border-[#DB5E81]/20 transition-all duration-200">
      {/* Left */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <h3 className="font-display font-bold text-base text-black">
            {resource.name}
          </h3>
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-body font-medium ${
              resource.isOnline
                ? "bg-green-50 text-green-700"
                : "bg-[#DB5E81]/8 text-[#DB5E81]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                resource.isOnline ? "bg-green-500" : "bg-[#DB5E81]"
              }`}
              aria-hidden="true"
            />
            {resource.isOnline ? "Online" : resource.city}
          </span>
        </div>
        <p className="text-sm text-black/65 font-body leading-relaxed mb-3">
          {resource.description}
        </p>
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {resource.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded bg-[#FDF8F9] text-xs text-black/50 font-body border border-black/6"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Right — contact actions */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        {resource.link && (
          <a
            href={resource.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-brand bg-[#DB5E81] text-white text-sm font-display font-semibold hover:bg-[#C24A6B] transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#DB5E81] focus-visible:ring-offset-1"
          >
            Visit
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        )}
        {resource.phone && (
          <a
            href={`tel:${resource.phone}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-brand border border-black/12 text-black/70 text-sm font-display font-medium hover:border-[#DB5E81] hover:text-[#DB5E81] transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#DB5E81]"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call
          </a>
        )}
      </div>
    </div>
  );
}
