import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ResourceListItem from "@/components/ui/ResourceListItem";
import { getResourcesByCategory } from "@/lib/data/resources";

export const metadata: Metadata = {
  title: "Mental Health Resources",
  description:
    "LGBTQ+ affirming therapists, counsellors, and crisis helplines in India.",
};

export default function MentalHealthPage() {
  const resources = getResourcesByCategory("mental-health");

  return (
    <>
      <section className="bg-black border-b border-black py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-4xl mb-4">🧠</div>
          <h1 className="font-display font-black text-white mb-4">
            Mental Health Resources
          </h1>
          <p className="text-lg text-white/65 font-body leading-relaxed max-w-2xl">
            Affirming therapists, counsellors, and crisis support lines — curated
            to make sure you don&apos;t spend energy explaining yourself before
            getting help.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={`${resources.length} resources`}
            heading="Affirming Mental Health Support"
            className="mb-8"
          />
          <div className="flex flex-col gap-4">
            {resources.map((resource) => (
              <div key={resource.id} className="animate-on-scroll">
                <ResourceListItem resource={resource} />
              </div>
            ))}
          </div>

          <div className="mt-10 p-5 rounded-brand-lg bg-[#DB5E81]/8 border border-[#DB5E81]/15">
            <p className="font-display font-semibold text-black mb-1">
              In crisis right now?
            </p>
            <p className="text-sm text-black/65 font-body">
              Call <strong>iCall: 9152987821</strong> or the Vandrevala
              Foundation: <strong>1860-2662-345</strong> (available 24/7).
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
