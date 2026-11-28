
const APP_URL = "https://apna-digital-khata.vercel.app";

export default function CTASection() {
  return (
    <section className="bg-white px-6 py-20 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gray-950 px-7 py-16 text-center sm:px-12 lg:py-20">
        {/* Background Decorations */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-emerald-300">
            YOUR SMARTER BUSINESS JOURNEY STARTS HERE
          </span>

          <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to give your business a{" "}
            <span className="text-emerald-400">smarter khata?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
            Bring your customer records, credit transactions, payments,
            and AI-powered assistance together in one digital workspace.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={`${APP_URL}/register`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-400"
            >
              Get Started Today
              <span aria-hidden="true">→</span>
            </a>

            <a
              href={`${APP_URL}/login`}
              className="inline-flex items-center justify-center rounded-xl border border-white/20 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Already have an account? Sign In
            </a>
          </div>

          <p className="mt-7 text-xs text-gray-400">
            Start organizing your business records with Digital Khata.
          </p>
        </div>
      </div>
    </section>
  );
}
