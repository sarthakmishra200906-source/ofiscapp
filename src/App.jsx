
import Navbar from "./component/Navbar";

const features = [
  {
    title: "Easy to customize",
    description: "Replace this text with a short description of your product or service.",
  },
  {
    title: "Made for your team",
    description: "Use this space to explain who your app is for and what it helps them do.",
  },
  {
    title: "Ready to grow",
    description: "Add the details, links, and features that matter to your project.",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-black dark:text-white">
      <Navbar />

      <main className="pt-16">
        <section
          className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
          id="overview"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-orange-400">
                A flexible starting point
              </p>

              <h1 className="mt-5 text-4xl font-bold tracking-tight dark:text-white sm:text-5xl lg:text-6xl dark:text-white">
                Build something that works for you.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-[#D4D4D4]">
                Use this space to introduce your app, share what it does, and
                help visitors take the next step.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:bg-orange-600 dark:hover:bg-orange-500"
                  href="/register"
                >
                  Get started
                </a>

                <a
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:dark:bg-[#0A0A0A] dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  href="#features"
                >
                  Learn more
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-20 bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 dark:bg-black"
          id="features"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                A simple place to start
              </h2>

              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                Update these sections with your own content whenever you are
                ready.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <article
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors duration-300 dark:border-[#292929] dark:bg-[#141414]"
                  key={feature.title}
                >
                  <h3 className="text-lg font-semibold">{feature.title}</h3>

                  <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
          id="about"
        >
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-bold tracking-tight">About</h2>

            <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-400">
              Add a little more information about your project here. This
              starter layout uses responsive Tailwind utilities and can be
              adapted to your needs.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
