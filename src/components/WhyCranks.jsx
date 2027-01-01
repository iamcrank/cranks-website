import React from "react";
import Container from "./Container";
import {
  Target,
  Lightbulb,
  Handshake,
  TrendingUp,
} from "lucide-react";

function WhyCranks() {
  const principles = [
    {
      number: "01",
      title: "Purpose before technology",
      description:
        "We start by understanding the problem, not by choosing tools. The right solution begins with the right questions.",
      icon: Target,
    },
    {
      number: "02",
      title: "Thoughtful execution",
      description:
        "Every decision should have a reason, from the overall structure to the smallest detail.",
      icon: Lightbulb,
    },
    {
      number: "03",
      title: "Honest collaboration",
      description:
        "Clear communication, realistic expectations and transparency throughout the project.",
      icon: Handshake,
    },
    {
      number: "04",
      title: "Built for what's next",
      description:
        "We think beyond the immediate requirement and consider how a solution can evolve over time.",
      icon: TrendingUp,
    },
  ];

  return (
    <section
      id="why-cranks"
      aria-labelledby="why-cranks-heading"
      className="scroll-mt-16 bg-[#191C22] py-16 sm:scroll-mt-20 sm:py-24 lg:py-36"
    >
      <Container>
        {/* Section introduction */}
        <div className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-platinum sm:mb-7 sm:text-xs">
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-platinum/60 sm:w-8"
              />
              Why CRANKS
            </p>

            <h2
              id="why-cranks-heading"
              className="max-w-xl font-heading text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Technology is only as good as
              <span className="text-platinum">
                {" "}the thinking behind it.
              </span>
            </h2>
          </div>

          <div className="flex items-end">
            <p className="max-w-xl font-body text-sm leading-7 text-platinum/80 sm:text-base sm:leading-8 lg:text-lg">
              At CRANKS, we approach website development and SaaS
              product development with a clear purpose: understanding
              your business, making thoughtful decisions and building
              solutions around real needs.
            </p>
          </div>
        </div>

        {/* Principle cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:gap-5">
          {principles.map((principle) => {
            const Icon = principle.icon;

            return (
              <article
                key={principle.number}
                aria-labelledby={`principle-${principle.number}-heading`}
                className="group rounded-xl border border-white/10 bg-white/[0.035] p-5 transition-colors duration-300 hover:border-platinum/35 hover:bg-white/[0.06] motion-reduce:transition-none sm:rounded-2xl sm:p-7 lg:p-9"
              >
                {/* Card top */}
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="text-[10px] font-semibold tracking-[0.2em] text-platinum/70 sm:text-xs"
                  >
                    {principle.number}
                  </span>

                  <Icon
                    size={23}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-platinum/70 transition-transform duration-300 group-hover:scale-110 group-hover:text-white motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </div>

                {/* Card content */}
                <h3
                  id={`principle-${principle.number}-heading`}
                  className="mt-6 font-heading text-xl font-semibold leading-tight tracking-tight text-white sm:mt-8 sm:text-2xl lg:mt-10"
                >
                  {principle.title}
                </h3>

                <p className="mt-3 max-w-md font-body text-sm leading-6 text-platinum/80 sm:mt-4 sm:text-base sm:leading-7">
                  {principle.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Closing statement */}
        <div className="mt-10 border-t border-white/10 pt-6 sm:mt-16 sm:pt-8">
          <p className="max-w-2xl font-heading text-base font-medium leading-7 text-platinum sm:text-xl sm:leading-8">
            No unnecessary complexity. No empty promises.
            Just thoughtful development, honest collaboration
            and reliable solutions built around real needs.
          </p>
        </div>
      </Container>
    </section>
  );
}

export default WhyCranks;