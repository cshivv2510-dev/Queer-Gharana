import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center py-20 bg-[#FDF8F9]">
      <div className="max-w-lg mx-auto px-4 text-center">
        <div className="w-24 h-24 rounded-full bg-[#DB5E81]/10 flex items-center justify-center mx-auto mb-6">
          <span className="text-5xl">🌸</span>
        </div>
        <h1 className="font-display font-black text-5xl text-black mb-3">404</h1>
        <h2 className="font-display font-bold text-2xl text-black mb-4">
          This page doesn&apos;t exist (yet)
        </h2>
        <p className="text-black/60 font-body leading-relaxed mb-8">
          The link you followed might be broken, or the page may have moved.
          Come back to the home?
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] bg-[#DB5E81] text-white font-display font-semibold hover:bg-[#C24A6B] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] border-2 border-[#DB5E81] text-[#DB5E81] font-display font-semibold hover:bg-[#DB5E81] hover:text-white transition-colors"
          >
            Explore Resources
          </Link>
        </div>
      </div>
    </section>
  );
}
