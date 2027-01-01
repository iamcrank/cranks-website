import React from "react";
import Container from "./Container";
import Button from "./Button";
import { Compass, Lightbulb, Target } from "lucide-react";

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 bg-white py-16 sm:scroll-mt-20 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-2 lg:gap-24">

          {/* Left: Founder story */}
          <div className="min-w-0">

            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-steel-grey sm:mb-7 sm:text-xs">
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-platinum sm:w-8"
              />
              Behind CRANKS
            </p>

            <h2
              id="about-heading"
              className="max-w-xl font-heading text-3xl font-bold leading-[1.2] tracking-tight text-graphite-black sm:text-4xl lg:text-5xl"
            >
              A vision shaped by
              <span className="text-steel-grey">
                {" "}building.
              </span>
            </h2>

            {/* Founder identity */}
            <div className="mt-6 border-l-2 border-platinum pl-4 sm:mt-10 sm:pl-6">

              <p className="font-heading text-xl font-bold text-graphite-black sm:text-2xl">
                Chand Khan
              </p>

              <p className="mt-1 text-sm font-medium text-steel-grey">
                Founder, CRANKS
              </p>

            </div>

            {/* Founder story */}
            <div className="mt-6 space-y-4 font-body text-sm leading-7 text-steel-grey sm:mt-9 sm:space-y-5 sm:text-base sm:leading-8">
              <p>
                CRANKS comes from a simple belief: technology
                should do more than look impressive. It should
                serve a purpose and make something better.
              </p>

              <p>
                My journey into website development and digital
                product building has been driven by curiosity,
                continuous learning and the desire to turn ideas
                into working solutions. Each experience has
                strengthened my understanding of how thoughtful
                technology can address real business needs.
              </p>

              <p>
                CRANKS is the direction I want to take that
                mindset — building websites and SaaS products
                with clarity, responsibility and a long-term vision.
              </p>

            </div>

            {/* CTA */}
            <div className="mt-7 sm:mt-10">
              <Button href="#contact">
                Start a Conversation
              </Button>
            </div>

          </div>

          {/* Right: Vision and direction */}
          <div className="flex min-w-0 flex-col justify-center gap-4 sm:gap-5">

            {/* Vision card */}
            <article
              aria-labelledby="vision-heading"
              className="rounded-xl border border-gray-200 bg-[#F8F9FA] p-5 sm:rounded-2xl sm:p-8 lg:p-9"
            >

              <div
                aria-hidden="true"
                className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-graphite-black text-white sm:mb-6 sm:h-11 sm:w-11"
              >
                <Lightbulb
                  size={21}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </div>

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-steel-grey sm:text-xs">
                The Vision
              </p>

              <h3
                id="vision-heading"
                className="font-heading text-xl font-bold leading-snug text-graphite-black sm:text-2xl"
              >
                To create digital products that make a meaningful difference.
              </h3>

              <p className="mt-3 font-body text-sm leading-6 text-steel-grey sm:mt-4 sm:leading-7">
                Build technology with purpose — where every
                idea begins with a real need and every solution
                is designed to be useful, reliable and adaptable.
              </p>

            </article>

            {/* Direction card */}
            <article
              aria-labelledby="direction-heading"
              className="rounded-xl border border-gray-200 bg-[#F8F9FA] p-5 sm:rounded-2xl sm:p-8 lg:p-9"
            >

              <div
                aria-hidden="true"
                className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-graphite-black text-white sm:mb-6 sm:h-11 sm:w-11"
              >
                <Compass
                  size={21}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </div>

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-steel-grey sm:text-xs">
                The Direction
              </p>

              <h3
                id="direction-heading"
                className="font-heading text-xl font-bold leading-snug text-graphite-black sm:text-2xl"
              >
                Focused on Website & SaaS Product Development.
              </h3>

              <p className="mt-3 font-body text-sm leading-6 text-steel-grey sm:mt-4 sm:leading-7">
                 Our direction is focused on professional website
                 development and custom SaaS products for startups
                 and growing businesses, built around real-world
                 requirements.
              </p>

            </article>

            {/* Closing statement */}
            <div className="flex items-start gap-3 px-1 pt-2 sm:items-center sm:gap-4 sm:px-2 sm:pt-4">

              <Target
                size={22}
                strokeWidth={1.6}
                aria-hidden="true"
                className="mt-1 shrink-0 text-steel-grey sm:mt-0"
              />

              <p className="font-body text-sm leading-6 text-steel-grey">
                A clear direction. A practical mindset.
                A commitment to keep building.
              </p>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}

export default About;