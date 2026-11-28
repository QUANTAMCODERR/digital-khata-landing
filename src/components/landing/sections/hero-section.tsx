
import Image from "next/image";

const APP_URL = "https://apna-digital-khata.vercel.app";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAFCFA] px-6 py-20 lg:px-8 lg:py-28"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left Content */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            A smarter way to manage your business
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
            Your Business Deserves a{" "}
            <span className="text-emerald-600">Smarter Khata.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            Stop struggling with paper records and scattered entries.
            Manage customers, track udhar, record payments, and understand
            your business — all from one intelligent digital khata.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={`${APP_URL}/register`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700"
            >
              Get Started
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#product-video"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-7 py-4 text-sm font-semibold text-gray-700 transition hover:border-emerald-300 hover:text-emerald-700"
            >
              <span aria-hidden="true">▶</span>
              Watch Demo
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <span className="font-bold text-emerald-600">✓</span>
              Simple to use
            </span>
            <span className="flex items-center gap-2">
              <span className="font-bold text-emerald-600">✓</span>
              Voice-based entries
            </span>
            <span className="flex items-center gap-2">
              <span className="font-bold text-emerald-600">✓</span>
              Smart business insights
            </span>
          </div>
        </div>

        {/* Right Dashboard Preview */}
        <div className="relative">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-emerald-100 to-blue-100 opacity-70 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-900/10">
            <Image
              src="/images/hero/hero-dashboard.png"
              alt="Digital Khata business dashboard showing customers, transactions, credit and payments"
              width={1648}
              height={928}
              priority
              className="h-auto w-full"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Floating Label */}
          <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-gray-100 bg-white px-5 py-3 shadow-xl sm:block">
            <p className="text-xs text-gray-500">Your records, organized</p>
            <p className="mt-1 text-sm font-bold text-emerald-600">
              Simple. Smart. Digital.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
