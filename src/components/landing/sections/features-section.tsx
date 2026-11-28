
import Image from "next/image";

const features = [
  {
    number: "01",
    icon: "🎙️",
    title: "AI Voice & Text Assistant",
    description:
      "Record transactions naturally using voice or text. Let your AI assistant help interpret transaction details.",
    highlight: true,
    tag: "AI POWERED",
    image: "/images/how-it-works/assistant.png",
    imageAlt: "Digital Khata AI voice and text assistant",
  },
  {
    number: "02",
    icon: "📊",
    title: "Business Dashboard",
    description:
      "Get a clear overview of your business activity, customer records, and outstanding balances.",
    highlight: false,
    tag: "BUSINESS OVERVIEW",
    image: "/images/how-it-works/dashboard.png",
    imageAlt: "Digital Khata business dashboard",
  },
  {
    number: "03",
    icon: "👥",
    title: "Customer Management",
    description:
      "Maintain organized customer profiles and access individual customer details whenever needed.",
    highlight: false,
    tag: "CUSTOMER RECORDS",
    image: "/images/how-it-works/customers.png",
    imageAlt: "Digital Khata customer management",
  },
  {
    number: "04",
    icon: "💰",
    title: "Credit & Payment Tracking",
    description:
      "Record credit given and payments received while keeping customer balances updated.",
    highlight: false,
    tag: "TRANSACTION CONTROL",
    image: "/images/how-it-works/transaction.png",
    imageAlt: "Digital Khata credit and payment tracking",
  },
  {
    number: "05",
    icon: "📖",
    title: "Transaction History",
    description:
      "View customer-specific transaction details and keep track of recorded financial activity.",
    highlight: false,
    tag: "ORGANIZED RECORDS",
    image: "/images/how-it-works/customer_details.png",
    imageAlt: "Digital Khata customer details and transaction history",
  },
  {
    number: "06",
    icon: "🔔",
    title: "Notifications & Reminders",
    description:
      "Stay informed with notifications and payment reminders to help manage customer follow-ups.",
    highlight: false,
    tag: "STAY INFORMED",
    image: "/images/how-it-works/notification.png",
    imageAlt: "Digital Khata notifications and reminders",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            Everything in one place
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            Powerful tools for your{" "}
            <span className="text-emerald-600">everyday business.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            From recording transactions to managing customers, Digital
            Khata brings your essential business activities together.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.number}
              className={`group relative overflow-hidden rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                feature.highlight
                  ? "border-blue-200 bg-blue-50/60 hover:shadow-blue-900/5"
                  : "border-gray-100 bg-[#FAFCFA] hover:border-emerald-200 hover:bg-white hover:shadow-gray-900/5"
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-xl text-2xl ${
                    feature.highlight ? "bg-blue-100" : "bg-white shadow-sm"
                  }`}
                >
                  {feature.icon}
                </div>

                <span
                  className={`rounded-full px-3 py-1.5 text-[10px] font-bold tracking-wider ${
                    feature.highlight
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {feature.tag}
                </span>
              </div>

              {/* Feature Screenshot */}
              <div className="mt-6 overflow-hidden rounded-xl border border-slate-700 bg-[#0B1220] p-3 shadow-lg shadow-black/10">
                <Image
                  src={feature.image}
                  alt={feature.imageAlt}
                  width={800}
                  height={500}
                  className="h-56 w-full rounded-lg object-contain transition duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              <h3 className="mt-7 text-lg font-bold text-gray-950">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {feature.description}
              </p>

              <div
                className={`mt-7 text-xs font-bold ${
                  feature.highlight ? "text-blue-700" : "text-emerald-700"
                }`}
              >
                {feature.highlight
                  ? "SMARTER TRANSACTION ENTRY"
                  : "EXPLORE FEATURE"}
                <span className="ml-2 transition group-hover:ml-3">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
