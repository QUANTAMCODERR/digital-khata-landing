
import Image from "next/image";

const steps = [
  {
    number: "01",
    icon: "👤",
    title: "Create Your Account",
    description:
      "Register with your details or sign in to access your digital business workspace.",
    image: "/images/how-it-works/register.png",
    imageAlt: "Digital Khata account registration page",
  },
  {
    number: "02",
    icon: "🏪",
    title: "Register Your Shop",
    description:
      "Complete your shop onboarding by providing your business information.",
    image: "/images/how-it-works/dashboard.png",
    imageAlt: "Digital Khata shop workspace",
  },
  {
    number: "03",
    icon: "🤖",
    title: "Meet Your AI Assistant",
    description:
      "Enter your workspace and use the AI Assistant to record transactions through voice or text.",
    image: "/images/how-it-works/assistant.png",
    imageAlt: "Digital Khata AI assistant",
  },
  {
    number: "04",
    icon: "📊",
    title: "Explore Your Dashboard",
    description:
      "Get an overview of your business activity and customer records in one place.",
    image: "/images/how-it-works/dashboard.png",
    imageAlt: "Digital Khata business dashboard",
  },
  {
    number: "05",
    icon: "👥",
    title: "Manage Your Customers",
    description:
      "Add customers, open their profiles, and keep their transaction history organized.",
    image: "/images/how-it-works/customers.png",
    imageAlt: "Digital Khata customer management page",
  },
  {
    number: "06",
    icon: "💳",
    title: "Track Credit & Payments",
    description:
      "Update credit and payment transactions, check customer balances, and manage payment reminders.",
    image: "/images/how-it-works/transaction.png",
    imageAlt: "Digital Khata transaction management page",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#F7FAF8] px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            Simple by design
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            From signup to smarter bookkeeping,
            <span className="text-emerald-600">
              {" "}in a few simple steps.
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            Get your shop online, organize customer records, and manage
            everyday transactions through one connected workspace.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group relative rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-gray-900/5"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-50 text-2xl transition group-hover:bg-emerald-100">
                  {step.icon}
                </div>

                <span className="text-3xl font-bold text-gray-100 transition group-hover:text-emerald-100">
                  {step.number}
                </span>
              </div>

              {/* Step Screenshot */}
              <div className="mt-6 overflow-hidden rounded-xl border border-slate-700 bg-[#0B1220] p-3 shadow-lg shadow-black/10">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  width={800}
                  height={500}
                  className="h-56 w-full rounded-lg object-contain transition duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              <h3 className="mt-7 text-lg font-bold text-gray-950">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <p className="text-base font-medium text-gray-700">
            Your business journey starts with one simple step.
          </p>

          <a
            href="https://apna-digital-khata.vercel.app/register"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Create Your Account
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
