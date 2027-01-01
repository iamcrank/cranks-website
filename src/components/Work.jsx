import React from "react";
import Container from "./Container";
import { ArrowUpRight } from "lucide-react";

function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-16 bg-graphite-black py-16 sm:scroll-mt-20 sm:py-24 lg:py-36"
    >
      <Container>

        {/* Section introduction */}
        <div className="max-w-2xl">

          <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-platinum sm:mb-7 sm:text-xs">
            <span
              aria-hidden="true"
              className="h-px w-6 shrink-0 bg-platinum/60 sm:w-8"
            />
            Selected Work
          </p>

          <h2
            id="work-heading"
            className="font-heading text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Every project is
            <span className="text-platinum">
              {" "}a step forward.
            </span>
          </h2>

          <p className="mt-4 max-w-xl font-body text-sm leading-7 text-platinum/80 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
           We believe in letting our work speak for itself.
           Explore our first outsourced web application project
           and the SaaS product concept we're currently exploring.
          </p>

        </div>

        {/* Project 01 - EXIN */}
        <article
          aria-labelledby="exin-heading"
          className="mt-10 border-y border-white/15 sm:mt-16 lg:mt-20"
        >

          <div className="grid grid-cols-1 gap-5 py-8 sm:gap-7 sm:py-12 lg:grid-cols-[140px_minmax(0,1fr)_160px] lg:gap-10 lg:py-14">

            {/* Project number and status */}
            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-platinum/80 sm:text-xs">
                Project / 01
              </p>

              <p className="mt-2 text-xs font-medium text-platinum sm:mt-3">
                First Project
              </p>

            </div>

            {/* Project details */}
            <div className="min-w-0">

              <h3
                id="exin-heading"
                className="font-heading text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                <a
                  href="https://exins.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="EXIN Expense Tracker (opens in a new tab)"
                  className="group inline-flex max-w-full items-center gap-2 rounded-sm transition-colors hover:text-platinum focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-platinum motion-reduce:transition-none sm:gap-3"
                >
                  EXIN Expense Tracker

                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-platinum transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none sm:size-6"
                  />
                </a>
              </h3>

              <p className="mt-4 max-w-2xl font-body text-sm leading-7 text-platinum/80 sm:mt-6 sm:text-base sm:leading-8">
                EXIN is an expense management web application developed
                as our first outsourced project. It gives users a
                straightforward way to track income, manage expenses
                and review transactions through a practical,
                user-friendly interface.
              </p>

              {/* Technology stack */}
              <ul
                aria-label="Technologies used"
                role="list"
                className="mt-5 flex flex-wrap gap-2 sm:mt-7"
              >
                {["React", "Node.js", "Express", "MongoDB"].map(
                  (technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-platinum/80"
                    >
                      {technology}
                    </li>
                  )
                )}
              </ul>

            </div>

            {/* Project link */}
            <div className="flex items-start lg:justify-end">

              <a
                href="https://exins.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Explore EXIN Expense Tracker (opens in a new tab)"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-white transition-colors hover:text-platinum focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-platinum motion-reduce:transition-none"
              >
                Explore EXIN

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </a>

            </div>

          </div>

        </article>

        {/* Project 02 - Upcoming */}
        <article
          aria-labelledby="salon-heading"
          className="border-b border-white/15"
        >

          <div className="grid grid-cols-1 gap-5 py-8 sm:gap-7 sm:py-12 lg:grid-cols-[140px_minmax(0,1fr)_160px] lg:gap-10 lg:py-14">

            {/* Project number and status */}
            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-platinum/80 sm:text-xs">
                Project / 02
              </p>

              <p className="mt-2 text-xs font-medium text-platinum sm:mt-3">
                Upcoming Project
              </p>

            </div>

            {/* Project details */}
            <div className="min-w-0">

              <h3
                id="salon-heading"
                className="font-heading text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                Salon Management SaaS
              </h3>

              <p className="mt-4 max-w-2xl font-body text-sm leading-7 text-platinum/80 sm:mt-6 sm:text-base sm:leading-8">
                A salon management SaaS concept currently in exploration.
                The vision is to bring appointment bookings, billing
                and essential daily operations into one practical
                platform for salon owners.
              </p>

              {/* Project categories */}
              <ul
                aria-label="Project categories"
                role="list"
                className="mt-5 flex flex-wrap gap-2 sm:mt-7"
              >
                {["Product Research", "Concept Development"].map(
                  (item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-platinum/80"
                    >
                      {item}
                    </li>
                  )
                )}
              </ul>

            </div>

            {/* Upcoming status */}
            <div className="flex items-start lg:justify-end">

              <span className="rounded-full border border-platinum/25 px-4 py-2 text-xs font-medium text-platinum">
                In Exploration
              </span>

            </div>

          </div>

        </article>

      </Container>
    </section>
  );
}

export default Work;