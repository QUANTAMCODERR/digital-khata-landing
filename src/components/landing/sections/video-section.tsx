
export default function VideoSection() {
  return (
    <section
      id="product-video"
      className="bg-[#F7FAF8] px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            See it in action
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
            Take a closer look at{" "}
            <span className="text-emerald-600">Digital Khata.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
            Discover how you can manage your shop, record transactions,
            organize customer accounts, and use your AI assistant in one place.
          </p>
        </div>

        {/* Video Placeholder */}
        <div className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl border border-gray-200 bg-gray-950 shadow-2xl shadow-gray-900/10">
          <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-emerald-950">
            {/* Decorative Background */}
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

            {/* Preview Content */}
            <div className="relative z-10 px-6 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-3xl text-white shadow-xl backdrop-blur-md">
                ▶
              </div>

              <span className="mt-7 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-emerald-300">
                PRODUCT WALKTHROUGH
              </span>

              <h3 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                Your Digital Khata, in action.
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-gray-300">
                A step-by-step look at how Digital Khata helps you manage
                everyday business activities.
              </p>

              <p className="mt-6 text-xs font-medium text-gray-400">
                Video coming soon
              </p>
            </div>

            {/* Bottom Label */}
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
              <span className="text-xs font-medium text-gray-400">
                DIGITAL KHATA
              </span>
              <span className="text-xs text-gray-400">
                Product Demo
              </span>
            </div>
          </div>
        </div>

        {/* Demo Highlights */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-3">
          {[
            "Explore your business dashboard",
            "Record transactions using AI",
            "Manage customers and payments",
          ].map((item, index) => (
            <div
              key={item}
              className="flex items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-4 text-center"
            >
              <span className="font-bold text-emerald-600">
                0{index + 1}
              </span>
              <span className="text-sm font-medium text-gray-700">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
