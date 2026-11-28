
const statistics = [
  {
    value: "22,167+ Crore",
    title: "Retail digital payment transactions",
    description: "Recorded across India during FY 2024–25.",
  },
  {
    value: "81%",
    title: "Share of UPI in retail digital payments",
    description: "UPI accounted for 81% of retail digital payment transactions.",
  },
  {
    value: "5.8 Crore",
    title: "Digital payment touchpoints",
    description: "Deployed under the Payment Infrastructure Development Fund.",
  },
];

const sourceUrl =
  "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2240723&lang=2&reg=48";

export default function StatisticsSection() {
  return (
    <section className="bg-[#F7FAF8] px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            The digital shift
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            India is moving towards a{" "}
            <span className="text-emerald-600">digital economy.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600">
            Digital payments are becoming an important part of everyday
            business. Organized digital records are another step towards
            smarter business management.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {statistics.map((statistic, index) => (
            <div
              key={statistic.title}
              className="rounded-2xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-900/5"
            >
              <span className="text-sm font-semibold text-emerald-600">
                0{index + 1}
              </span>

              <p className="mt-5 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
                {statistic.value}
              </p>

              <h3 className="mt-4 text-base font-bold text-gray-900">
                {statistic.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {statistic.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs leading-6 text-gray-500">
            Source: Ministry of Finance, Government of India, PIB release
            dated 16 March 2026. Figures refer to FY 2024–25.
          </p>

          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
          >
            View official source <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
