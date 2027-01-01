import React from "react";
import Container from "./Container";
import { ArrowUpRight } from "lucide-react";

function Approach() {
 const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand your business goals, target users and the real problem your website or SaaS product needs to solve.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "Establish the project scope, priorities, structure and the right technical direction for your business.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Bring your website or SaaS product to life through thoughtful design and development.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "Test functionality, improve the experience and prepare the finished product for a reliable launch.",
  },
];

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="scroll-mt-16 bg-white py-16 sm:scroll-mt-20 sm:py-24 lg:py-36"
    >
      <Container>
        {/* Section introduction */}
        <div className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-steel-grey sm:mb-7 sm:text-xs">
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-platinum sm:w-8"
              />
              How We Work
            </p>

            <h2
              id="approach-heading"
              className="max-w-xl font-heading text-3xl font-bold leading-[1.2] tracking-tight text-graphite-black sm:text-4xl lg:text-5xl"
            >
              A clear process.
              <span className="text-steel-grey">
                {" "}A purposeful outcome.
              </span>
            </h2>
          </div>

          <div className="flex items-end">
            <p className="max-w-xl font-body text-sm leading-7 text-steel-grey sm:text-base sm:leading-8 lg:text-lg">
              Great websites and SaaS products aren't built by jumping
              straight into code. They begin with understanding the
              problem, making thoughtful decisions and refining every
              detail along the way.
            </p>
          </div>
        </div>

        {/* Process steps */}
        <ol
          role="list"
          className="mt-10 border-t border-graphite-black/10 sm:mt-16 lg:mt-24"
        >
          {steps.map((step) => (
            <li
              key={step.number}
              className="group grid grid-cols-[40px_1fr] gap-x-3 gap-y-1 border-b border-graphite-black/10 py-6 transition-colors duration-300 hover:bg-graphite-black/[0.02] motion-reduce:transition-none sm:grid-cols-[60px_1fr_1.2fr] sm:gap-x-6 sm:py-9 lg:grid-cols-[80px_1fr_1.2fr] lg:gap-x-8 lg:py-11"
            >
              {/* Number */}
              <span
                aria-hidden="true"
                className="font-heading text-lg font-semibold tracking-tight text-steel-grey sm:text-xl lg:text-2xl"
              >
                {step.number}
              </span>

              {/* Title */}
              <h3 className="font-heading text-xl font-semibold tracking-tight text-graphite-black transition-colors duration-300 group-hover:text-steel-grey motion-reduce:transition-none sm:text-2xl lg:text-3xl">
                {step.title}
              </h3>

              {/* Description */}
              <p className="col-start-2 max-w-lg font-body text-sm leading-6 text-steel-grey sm:col-start-auto sm:pt-1 sm:text-base sm:leading-7">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Closing statement */}
        <div className="mt-8 flex flex-col gap-5 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg font-heading text-base font-medium leading-7 text-graphite-black sm:text-lg sm:leading-8">
            From the first conversation to the final launch,
            every decision is made with purpose.
          </p>

          <a
            href="#contact"
            className="inline-flex min-h-11 w-fit items-center gap-3 text-sm font-semibold text-graphite-black transition-colors hover:text-steel-grey focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-graphite-black motion-reduce:transition-none"
          >
            Start a Conversation

            <ArrowUpRight
              size={17}
              className="shrink-0"
              aria-hidden="true"
            />
          </a>
        </div>
      </Container>
    </section>
  );
}

export default Approach;