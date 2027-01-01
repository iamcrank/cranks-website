import Container from "./Container";
import Button from "./Button";
import HeroVisual from "./HeroVisual";

function Home() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-graphite-black pt-16 lg:pt-20"
    >
      {/* Background gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#111318_0%,#20242B_55%,#292D34_100%)]"
      />

      {/* Platinum glow */}
      <div
        aria-hidden="true"
        className="absolute -right-20 top-10 -z-10 h-[250px] w-[250px] rounded-full bg-platinum/10 blur-[100px] lg:-right-40 lg:h-[500px] lg:w-[500px] lg:blur-[130px]"
      />

      {/* Steel grey glow */}
      <div
        aria-hidden="true"
        className="absolute -left-20 bottom-0 -z-10 h-[200px] w-[200px] rounded-full bg-steel-grey/10 blur-[100px] lg:-left-40 lg:h-[400px] lg:w-[400px] lg:blur-[120px]"
      />

      {/* Subtle grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* Hero content */}
      <Container className="relative w-full py-12 sm:py-16 lg:py-24">
        <div className="grid w-full grid-cols-1 items-center gap-10 sm:gap-14 lg:grid-cols-2 lg:gap-12 xl:gap-16">

          {/* Hero text */}
          <div className="mx-auto w-full max-w-2xl text-center lg:mx-0 lg:text-left">

            <p className="mb-5 font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-platinum sm:mb-6 sm:text-xs sm:tracking-[0.25em] lg:mb-7 lg:text-sm">
              Websites & SaaS Products
            </p>

            <h1
              id="hero-heading"
              className="font-heading text-[clamp(2rem,9vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-white lg:text-6xl xl:text-7xl"
            >
              Crafting the
              <span className="block text-platinum">
                Digital Future.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl font-body text-sm leading-7 text-platinum sm:mt-7 sm:text-base sm:leading-8 lg:mx-0 lg:text-lg">
              We are a web development company building professional
              websites and SaaS products for startups and growing
              businesses. We believe good technology should
              serve a real purpose.
            </p>

            {/* Hero buttons */}
            <div className="mx-auto mt-7 flex w-full max-w-[340px] flex-col gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:justify-center lg:mx-0 lg:justify-start">

              <Button href="#contact">
                Let's Build Something
              </Button>

              <Button href="#work" variant="secondary">
                Explore Our Work
              </Button>

            </div>
          </div>

          {/* Product visual */}
          <div className="relative mx-auto w-full min-w-0 max-w-[360px] sm:max-w-[440px] lg:max-w-none">
            <HeroVisual />
          </div>

        </div>
      </Container>

      {/* Bottom visual accent */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-platinum/40 to-transparent"
      />
    </section>
  );
}

export default Home;