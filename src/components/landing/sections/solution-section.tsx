
import Image from "next/image";

const journey = [
  {
    number: "01",
    label: "Traditional",
    title: "The Paper Khata",
    description:
      "Handwritten entries, manual calculations, and pages of customer credit records.",
    icon: "📒",
    color: "bg-orange-50",
    accent: "text-orange-600",
  },
  {
    number: "02",
    label: "Digital",
    title: "The Digital Khata",
    description:
      "Organized customer records, transaction history, payment tracking, and business summaries.",
    icon: "📱",
    color: "bg-emerald-50",
    accent: "text-emerald-600",
  },
  {
    number: "03",
    label: "Intelligent",
    title: "The AI-Powered Khata",
    description:
      "Record transactions naturally using voice or text with an AI assistant.",
    icon: "✦",
    color: "bg-blue-50",
    accent: "text-blue-600",
  },
];

export default function SolutionSection() {
  return (
    <section className="overflow-hidden bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            A better way forward
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            From paper records to{" "}
            <span className="text-emerald-600">intelligent business management.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            Business bookkeeping is evolving. Digital Khata brings your
            everyday business records into one organized workspace, with
            an AI assistant to make transaction entry easier.
          </p>
        </div>

        {/* Digital Khata Image */}
        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-gray-100 shadow-xl shadow-gray-900/10">
          <Image
            src="/images/general/digital-khata.png"
            alt="Indian shopkeeper managing business records using Digital Khata on a smartphone"
            width={1648}
            height={928}
            className="h-auto max-h-[380px] w-full object-cover"
            sizes="(max-width: 1024px) 100vw, 800px"
          />
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {journey.map((item, index) => (
            <div key={item.number} className="relative">
              <div className="h-full rounded-2xl border border-gray-100 bg-[#FAFCFA] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-900/5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-400">
                    {item.number}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${item.color} ${item.accent}`}
                  >
                    {item.label}
                  </span>
                </div>

                <div
                  className={`mt-8 flex h-20 w-20 items-center justify-center rounded-2xl text-4xl ${item.color}`}
                >
                  {item.icon}
                </div>

                <h3 className="mt-7 text-xl font-bold text-gray-950">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>

              {index !== journey.length - 1 && (
                <div className="absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 text-2xl font-light text-emerald-500 lg:block">
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-emerald-100 bg-emerald-50/70 px-7 py-10 text-center sm:px-12">
          <p className="text-xl font-bold leading-8 text-gray-900 sm:text-2xl">
            Your khata. Your customers. Your business —{" "}
            <span className="text-emerald-700">all in one place.</span>
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-600">
            Less time managing entries. More time focusing on the people
            and business that matter.
          </p>
        </div>
      </div>
    </section>
  );
}
