import { useEffect } from "react";

export function EventsPage() {
  useEffect(() => {
    document.title = "Події — Вихід";
  }, []);

  return (
    <section className="py-12 sm:py-20">
      <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-orange-700">
        Вихід · Event Planner
      </p>
      <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">
        Знайди час для нових вражень.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
        Події Гельсінкі, улюблені місця та власні плани.
      </p>
    </section>
  );
}
