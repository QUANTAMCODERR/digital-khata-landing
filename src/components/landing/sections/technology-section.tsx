
const technologyGroups = [
  {
    category: "Frontend",
    description: "Building the user experience",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    icon: "🎨",
  },
  {
    category: "Backend",
    description: "Powering application logic and APIs",
    technologies: ["Python", "FastAPI"],
    icon: "⚙️",
  },
  {
    category: "Database",
    description: "Managing structured business records",
    technologies: ["PostgreSQL", "SQLAlchemy"],
    icon: "🗄️",
  },
  {
    category: "Authentication",
    description: "Securing user access",
    technologies: ["JWT"],
    icon: "🔐",
  },
  {
    category: "AI & Voice Processing",
    description: "Enabling voice-based transaction input",
    technologies: ["Groq Whisper"],
    icon: "🤖",
  },
];

export default function TechnologySection() {
  return (
    <section className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            Built with modern technology
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            The technology behind{" "}
            <span className="text-emerald-600">Digital Khata.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            A modern full-stack architecture combining web technologies,
            reliable data management, secure authentication, and AI-powered
            voice processing.
          </p>
        </div>

        {/* Technology Cards */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technologyGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-gray-100 bg-[#FAFCFA] p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-xl hover:shadow-gray-900/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl">
                {group.icon}
              </div>

              <h3 className="mt-6 text-lg font-bold text-gray-950">
                {group.category}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {group.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Architecture Statement */}
        <div className="mt-12 rounded-2xl bg-gray-950 px-7 py-9 text-center">
          <p className="text-lg font-semibold text-white sm:text-xl">
            Designed to bring intelligence into everyday bookkeeping.
          </p>
          <p className="mt-3 text-sm leading-7 text-gray-400">
            From the frontend experience to backend processing and voice
            transcription, every layer works together to power Digital Khata.
          </p>
        </div>
      </div>
    </section>
  );
}
