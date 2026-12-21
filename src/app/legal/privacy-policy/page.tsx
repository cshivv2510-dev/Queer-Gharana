import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Queer Gharana's privacy policy — how we handle your personal data.",
};

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: "Who we are",
      content: "Queer Gharana is an inclusive LGBTQIA+ community space in Navi Mumbai for queer, trans, and non-binary people and allies. For general enquiries, contact queergharana@gmail.com.",
    },
    {
      title: "What data we collect",
      content: "We collect information you provide directly, including:\n\n• Name and email address (when you sign up or contact us)\n• Pronouns and city (optional, provided at signup)\n• Messages you send via our contact form\n\nWe may also collect analytics data (such as page views) through privacy-respecting tools. We do not use invasive tracking or sell any data to third parties.",
    },
    {
      title: "How we use your data",
      content: "We use your data to:\n\n• Send the community newsletter and updates you signed up for\n• Respond to your messages\n• Improve our website and resources\n\nWe will never use your data to identify or out you to anyone, including family members, employers, or institutions.",
    },
    {
      title: "Data storage & security",
      content: "Your data is stored securely. We use industry-standard encryption for data in transit. We retain your data only as long as necessary for the purposes above, or until you ask us to delete it.",
    },
    {
      title: "Your rights",
      content: "You have the right to:\n\n• Access the personal data we hold about you\n• Request correction of inaccurate data\n• Request deletion of your data\n• Withdraw consent for communications at any time (unsubscribe from emails anytime)\n\nTo exercise any of these rights, email us at privacy@queergharana.in.",
    },
    {
      title: "Third-party services",
      content: "We use third-party services to run Queer Gharana, including hosting (Vercel) and email delivery. These services have their own privacy policies. We do not share your personal information beyond what is necessary to operate these services.",
    },
    {
      title: "Cookies",
      content: "We may use cookies for basic site functionality. We do not use advertising cookies or third-party tracking cookies. You can disable cookies in your browser settings.",
    },
    {
      title: "Contact",
      content: "For privacy-related enquiries: privacy@queergharana.in",
    },
  ];

  return (
    <>
      <section className="bg-black border-b border-black py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-black text-white mb-4">Privacy Policy</h1>
          <p className="text-lg text-white/65 font-body leading-relaxed max-w-xl">
            We take your privacy seriously. This page explains what data we
            collect, how we use it, and your rights.
          </p>
          <p className="text-sm text-white/40 font-body mt-4">Last updated: August 2026</p>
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
                  {section.content.split("\n\n").map((para, j) => (
                    <p key={j} className="text-base text-black/70 font-body leading-relaxed whitespace-pre-line">
                      {para}
                    </p>
                  ))}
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
              <Link href="/contact" className="font-semibold text-black underline decoration-[#DB5E81] decoration-2 underline-offset-4 hover:text-[#DB5E81]">
                Contact us
              </Link>{" "}
              or email{" "}
              <a href="mailto:privacy@queergharana.in" className="text-[#DB5E81] hover:underline">
                privacy@queergharana.in
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
