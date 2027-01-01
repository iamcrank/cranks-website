import Container from "./Container";
import { ArrowDownRight } from "lucide-react";

function Intro() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="scroll-mt-16 bg-white py-14 sm:scroll-mt-20 sm:py-20 lg:py-36"
    >
      <Container>
        <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-2 lg:gap-20">

          {/* Left column */}
          <div className="min-w-0">
            <p className="mb-4 flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-steel-grey sm:mb-6 sm:gap-3 sm:text-xs sm:tracking-[0.22em] lg:mb-8">
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-platinum sm:w-8"
              />
              A Purpose-Driven Approach
            </p>

            <h2
              id="intro-heading"
              className="max-w-xl font-heading text-[clamp(1.75rem,6vw,2.5rem)] font-bold leading-[1.2] tracking-tight text-graphite-black lg:text-5xl"
            >
              Technology should do more than look good.
              <span className="text-steel-grey">
                {" "}It should make things work better.
              </span>
            </h2>
          </div>

          {/* Right column */}
          <div className="flex min-w-0 flex-col justify-end lg:pb-2">
            <p className="max-w-xl font-body text-[15px] leading-7 text-steel-grey sm:text-base sm:leading-8 lg:text-lg">
              At CRANKS, we believe meaningful digital experiences
              begin with understanding real needs. Through custom
              website development and SaaS product development,
              we bring ideas to life for startups and growing
              businesses — combining design, technology and purpose
              to create solutions that work.
            </p>

            <div className="mt-6 flex items-center gap-3 sm:mt-9 sm:gap-4">
              <div
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-platinum/60 sm:size-11"
              >
                <ArrowDownRight
                  size={19}
                  strokeWidth={1.5}
                  className="text-graphite-black"
                />
              </div>

              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-graphite-black sm:text-xs sm:tracking-[0.18em]">
                Built with purpose
              </span>
            </div>
          </div>

        </div>

        {/* Bottom divider */}
        <div
          aria-hidden="true"
          className="mt-10 h-px w-full bg-graphite-black/10 sm:mt-16 lg:mt-20"
        />
      </Container>
    </section>
  );
}

export default Intro;