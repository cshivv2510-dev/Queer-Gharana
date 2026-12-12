import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ResourceListItem from "@/components/ui/ResourceListItem";
import { getResourcesByCategory } from "@/lib/data/resources";

export const metadata: Metadata = {
  title: "Safe Spaces Directory",
  description:
    "Physical and digital safe spaces where queer people are welcome, seen, and supported in India.",
};

export default function SafeSpacesPage() {
  const resources = getResourcesByCategory("safe-spaces");

  return (
    <>
      <section className="bg-black border-b border-black py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-4xl mb-4">🏡</div>
          <h1 className="font-display font-black text-white mb-4">
            Safe Spaces
          </h1>
          <p className="text-lg text-white/65 font-body leading-relaxed max-w-2xl">
            Physical drop-in centres, queer-friendly cafés, and digital
            communities where you can exist without performance.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={`${resources.length} spaces`}
            heading="Places You Can Be Yourself"
            className="mb-8"
          />
          <div className="flex flex-col gap-4">
            {resources.map((resource) => (
              <div key={resource.id} className="animate-on-scroll">
                <ResourceListItem resource={resource} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
