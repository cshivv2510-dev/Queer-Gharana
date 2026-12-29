import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Queer Gharana's privacy policy — how we handle your personal data.",
};

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: "Who we are",
      paragraphs: [
        "Queer Gharana is an inclusive LGBTQIA+ community space in Navi Mumbai for queer, trans, and non-binary people and allies.",
        "For any questions, concerns, or other communication, contact queergharana@gmail.com.",
      ],
    },
    {
      title: "Information you may share",
      paragraphs: [
        "A person may voluntarily share personal information when contacting Queer Gharana by email. This may include their name, email address, pronouns, city, or details about their questions or needs.",
      ],
    },
    {
      title: "How we use information",
      paragraphs: [
        "When someone contacts Queer Gharana, we may use the information they voluntarily share to:",
      ],
      bullets: [
        "Understand community needs.",
        "Help maintain safety in Queer Gharana's community spaces.",
      ],
    },
    {
      title: "Information handling",
      paragraphs: [
        "Please share only the information you are comfortable providing. We ask that you avoid sending sensitive information unless it is needed to communicate with us.",
        "If you would like to ask about information you have shared or request that we delete it, contact queergharana@gmail.com.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "You may contact Queer Gharana to:",
      ],
      bullets: [
        "Ask what information you have shared with us.",
        "Request correction of information you have provided.",
        "Request deletion of information you have provided.",
      ],
    },
    {
      title: "Contact",
      paragraphs: [
        "For privacy questions, general enquiries, concerns, or other communication, email queergharana@gmail.com.",
      ],
    },
  ];

  return (
    <>
      <section className="bg-black border-b border-black py-10 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-black text-white mb-4 lg:text-5xl">Privacy Policy</h1>
          <p className="text-lg text-white/65 font-body leading-relaxed max-w-xl">
            We take your privacy seriously. This page explains what data we
            collect, how we use it, and your rights.
          </p>
          <p className="text-sm text-white/40 font-body mt-4">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {sections.map((section, i) => (
              <div key={section.title}>
                <h2 className="font-display font-bold text-xl text-black mb-4">
                  {i + 1}. {section.title}
                </h2>
                <div className="space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base text-black/70 font-body leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-5 text-base text-black/70 font-body leading-relaxed">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
                {i < sections.length - 1 && (
                  <div className="mt-8 border-b border-black/6" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 p-5 rounded-brand-lg bg-[#FDF8F9] border border-black/8">
            <p className="text-sm text-black/60 font-body">
              Questions about this policy?{" "}
              Email{" "}
              <a href="mailto:queergharana@gmail.com" className="text-[#DB5E81] hover:underline">
                queergharana@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
