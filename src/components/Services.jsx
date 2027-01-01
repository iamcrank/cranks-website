import Container from "./Container";
import { ArrowUpRight, Monitor, Layers3 } from "lucide-react";

function Services() {
  const services = [
    {
      number: "01",
      title: "Website Development",
      description:
        "Custom website development for startups and growing businesses. We build professional, responsive websites that communicate your brand, build trust and strengthen your digital presence.",
      features: [
        "Business & Corporate Websites",
        "Custom Website Development",
        "Landing Pages & Web Interfaces",
      ],
      icon: Monitor,
    },
    {
      number: "02",
      title: "SaaS Product Development",
      description:
        "Custom SaaS product development for startups and growing businesses. We build purpose-driven web applications that solve real problems, streamline workflows and support business growth.",
      features: [
        "Custom SaaS Development",
        "Business Workflow Solutions",
        "Scalable SaaS Product Foundations",
      ],
      icon: Layers3,
    },
  ];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-16 bg-graphite-black py-14 sm:scroll-mt-20 sm:py-20 lg:py-36"
    >
      <Container>
        {/* Section introduction */}
        <div className="mb-8 max-w-2xl sm:mb-12 lg:mb-20">
          <p className="mb-4 flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-platinum sm:mb-6 sm:gap-3 sm:text-xs sm:tracking-[0.22em]">
            <span
              aria-hidden="true"
              className="h-px w-6 shrink-0 bg-platinum/60 sm:w-8"
            />
            What We Do
          </p>

          <h2
            id="services-heading"
            className="font-heading text-[clamp(1.75rem,6vw,2.5rem)] font-bold leading-[1.2] tracking-tight text-white lg:text-5xl"
          >
            Digital solutions,
            <span className="text-platinum">
              {" "}built with purpose.
            </span>
          </h2>

          <p className="mt-4 max-w-xl font-body text-[15px] leading-7 text-platinum/80 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
            We specialise in website development and SaaS product
            development, helping startups and growing businesses
            turn practical ideas into purposeful digital solutions.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                aria-labelledby={`service-${service.number}-heading`}
                className="group relative flex min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition-colors duration-300 hover:border-platinum/40 hover:bg-white/[0.055] motion-reduce:transition-none min-[375px]:p-5 sm:p-8 lg:p-10"
              >
                {/* Card top */}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-medium tracking-[0.16em] text-platinum/80 sm:text-xs sm:tracking-[0.2em]">
                    SERVICE / {service.number}
                  </span>

                  <div
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 sm:size-12"
                  >
                    <Icon
                      size={22}
                      strokeWidth={1.5}
                      className="text-platinum"
                      aria-hidden="true"
                      focusable="false"
                    />
                  </div>
                </div>

                {/* Card content */}
                <h3
                  id={`service-${service.number}-heading`}
                  className="mt-6 font-heading text-xl font-semibold leading-tight tracking-tight text-white sm:mt-8 sm:text-2xl lg:mt-12 lg:text-3xl"
                >
                  {service.title}
                </h3>

                <p className="mt-3 max-w-lg font-body text-[15px] leading-7 text-platinum/80 sm:mt-5 sm:text-base">
                  {service.description}
                </p>

                {/* Features */}
                <div className="mt-6 border-t border-white/10 pt-5 sm:mt-9 sm:pt-7">
                  <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-platinum/80 sm:mb-5 sm:tracking-[0.2em]">
                    What this includes
                  </p>

                  <ul className="space-y-3 sm:space-y-4">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-platinum/90"
                      >
                        <span
                          className="mt-2.5 size-1.5 shrink-0 rounded-full bg-platinum/70"
                          aria-hidden="true"
                        />

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card footer */}
                <a
                  href="#contact"
                  aria-label={`Discuss your ${service.title} project`}
                  className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-white transition-colors hover:text-platinum focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-platinum motion-reduce:transition-none sm:gap-3 sm:pt-10"
                >
                  Discuss Your Project

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none"
                    aria-hidden="true"
                    focusable="false"
                  />
                </a>
              </article>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-8 flex flex-col items-start gap-4 border-t border-white/10 pt-5 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:pt-8 lg:mt-14">
          <p className="max-w-lg text-sm leading-6 text-platinum/80 sm:leading-7">
            Every project starts with understanding the problem,
            the people and the purpose behind it.
          </p>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-platinum focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-platinum motion-reduce:transition-none"
          >
            Let's discuss your idea

            <ArrowUpRight
              size={17}
              aria-hidden="true"
              focusable="false"
            />
          </a>
        </div>
      </Container>
    </section>
  );
}

export default Services;