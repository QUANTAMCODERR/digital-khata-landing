
import Image from "next/image";

const problems = [
  {
    number: "01",
    icon: "📒",
    title: "Scattered Records",
    description:
      "Customer transactions are spread across notebooks and loose papers, making records difficult to organize and find.",
  },
  {
    number: "02",
    icon: "⏳",
    title: "Missed Payments",
    description:
      "Keeping track of who owes what and when to follow up can become difficult when everything is managed manually.",
  },
  {
    number: "03",
    icon: "✍️",
    title: "Repetitive Manual Work",
    description:
      "Writing every transaction, updating balances, and calculating outstanding amounts takes valuable time.",
  },
  {
    number: "04",
    icon: "📉",
    title: "Limited Business Insights",
    description:
      "Without organized records, understanding customer balances and the overall business position becomes harder.",
  },
];

export default function ProblemSection() {
  return (
    <section id="problem" className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            The everyday challenge
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            Running a business is hard.
            <span className="text-gray-400"> Managing the khata shouldn't be.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            Every day, shopkeepers manage customers, credit, payments, and
            records. But traditional bookkeeping can make these simple tasks
            unnecessarily complicated.
          </p>
        </div>

        {/* Traditional Paper Khata Image */}
        <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-gray-100 shadow-xl shadow-gray-900/10">
          <Image
            src="/images/general/paper-khata.png"
            alt="Indian shopkeeper maintaining customer credit records in a traditional paper khata"
            width={1648}
            height={928}
            className="h-auto w-full object-cover"
            sizes="(max-width: 1024px) 100vw, 900px"
          />
        </div>

        {/* Problem Cards */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem) => (
            <div
              key={problem.number}
              className="group rounded-2xl border border-gray-100 bg-[#FAFCFA] p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-xl hover:shadow-gray-900/5"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl shadow-sm">
                  {problem.icon}
                </div>

                <span className="text-sm font-semibold text-gray-300">
                  {problem.number}
                </span>
              </div>

              <h3 className="mt-8 text-lg font-bold text-gray-900">
                {problem.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Transition Statement */}
        <div className="mt-14 rounded-2xl bg-gray-950 px-7 py-10 text-center sm:px-12">
          <p className="text-lg font-medium leading-8 text-white sm:text-2xl">
            You started your business to serve customers,
            <span className="text-emerald-400">
              {" "}not to spend hours managing paperwork.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
