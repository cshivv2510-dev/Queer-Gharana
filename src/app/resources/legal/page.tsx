import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ResourceListItem from "@/components/ui/ResourceListItem";
import { getResourcesByCategory } from "@/lib/data/resources";

export const metadata: Metadata = {
  title: "Legal Support Resources",
  description:
    "Legal aid and rights resources for LGBTQ+ people in India.",
};

export default function LegalPage() {
  const resources = getResourcesByCategory("legal");

  return (
    <>
      <section className="bg-black border-b border-black py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-4xl mb-4">⚖️</div>
          <h1 className="font-display font-black text-white mb-4">
            Legal Support & Rights
          </h1>
          <p className="text-lg text-white/65 font-body leading-relaxed max-w-2xl">
            Know your rights. Organizations offering legal aid, documentation
            support, and advocacy for queer people in India.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={`${resources.length} resources`}
            heading="Legal Aid & Advocacy"
            className="mb-8"
          />
          <div className="flex flex-col gap-4">
            {resources.map((resource) => (
              <div key={resource.id} className="animate-on-scroll">
                <ResourceListItem resource={resource} />
              </div>
            ))}
          </div>

          <div className="mt-10 p-5 rounded-brand-lg bg-[#FDF8F9] border border-black/8">
            <p className="font-display font-semibold text-black mb-2">
              Know your rights in India
            </p>
            <ul className="list-disc list-inside text-sm text-black/65 font-body space-y-1.5">
              <li>Section 377 was read down in 2018 — consensual same-sex relations between adults are not criminal.</li>
              <li>The Transgender Persons (Protection of Rights) Act 2019 provides legal recognition for trans people.</li>
              <li>Workplace discrimination based on gender identity may be challenged under constitutional provisions.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
