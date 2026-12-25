
import { ArrowUpRight, BarChart3, LayoutDashboard } from "lucide-react";

const chartHeights = [35, 52, 42, 68, 55, 82, 64, 92, 73, 100, 80, 94];

function HeroVisual() {
  return (
    <div
       className="pointer-events-none relative isolate mx-auto w-full min-w-0 max-w-[560px] pb-2 sm:pb-5"
      aria-hidden="true"
    >
      {/* Soft background glow */}
      <div className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-platinum/10 blur-[60px] sm:blur-[100px]" />

      {/* Main browser window */}
      <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#191C22] shadow-2xl shadow-black/40 sm:rounded-2xl">

        {/* Browser top bar */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2.5 sm:px-5 sm:py-4">

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className="size-2 rounded-full bg-steel-grey sm:size-2.5" />
            <span className="size-2 rounded-full bg-platinum/60 sm:size-2.5" />
            <span className="size-2 rounded-full bg-white/70 sm:size-2.5" />
          </div>

          <div className="min-w-0 truncate rounded-md border border-white/10 bg-white/5 px-3 py-1 text-[10px] text-platinum/70 sm:px-8 sm:py-1.5">
            cranksweb.com
          </div>

          <ArrowUpRight size={15} aria-hidden="true" focusable="false" className="hidden shrink-0 text-platinum/60 sm:block"/>
        </div>

        {/* Dashboard interface */}
        <div className="p-3 min-[375px]:p-4 sm:p-6 lg:p-7">

          {/* Dashboard heading */}
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[9px] uppercase tracking-[0.15em] text-platinum/70 sm:text-[10px]">
                Overview
              </p>

              <h3 className="mt-1 font-heading text-base font-semibold leading-snug text-white sm:mt-2 sm:text-xl">
                Your business, simplified.
              </h3>
            </div>

            <div className="shrink-0 rounded-lg border border-white/10 bg-white/5 p-2 sm:rounded-xl sm:p-3">
              <LayoutDashboard size={17} aria-hidden="true" focusable="false" className="text-platinum sm:size-[19px]"/>
            </div>
          </div>

          {/* Metric cards */}
          <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-7 sm:gap-3">

            <div className="min-w-0 rounded-lg border border-white/10 bg-white/[0.035] p-2.5 sm:rounded-xl sm:p-4">
              <p className="text-[10px] text-platinum/70 sm:text-xs">
                Performance
              </p>

              <p className="mt-2 font-heading text-base font-semibold text-white sm:mt-3 sm:text-2xl">
                Smarter
              </p>

              <p className="mt-1 hidden text-[10px] text-platinum/60 sm:block">
                Built around your goals
              </p>
            </div>

            <div className="min-w-0 rounded-lg border border-white/10 bg-white/[0.035] p-2.5 sm:rounded-xl sm:p-4">
              <p className="text-[10px] text-platinum/70 sm:text-xs">
                Technology
              </p>

              <p className="mt-2 font-heading text-base font-semibold text-white sm:mt-3 sm:text-2xl">
                Purposeful
              </p>

              <p className="mt-1 hidden text-[10px] text-platinum/60 sm:block">
                Designed to work for you
              </p>
            </div>

          </div>

          {/* Abstract chart panel */}
          <div className="mt-2 rounded-lg border border-white/10 bg-white/[0.035] p-3 sm:mt-3 sm:rounded-xl sm:p-4">

            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-medium text-white sm:text-xs">
                Built for progress
              </p>
              <BarChart3 size={16} aria-hidden="true" focusable="false" className="shrink-0 text-platinum/70"/>
            </div>

            <div className="mt-3 flex h-14 items-end gap-1 sm:mt-5 sm:h-24 sm:gap-2">
              {chartHeights.map((height, index) => (
                <div
                  key={index}
                  className="min-w-0 flex-1 rounded-t-sm bg-gradient-to-t from-platinum/20 to-platinum/80"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Floating label — tablet and desktop */}
      <div className="absolute -bottom-5 left-3 hidden rounded-xl border border-white/15 bg-[#22262E] px-4 py-3 shadow-xl sm:block lg:-left-6">

        <p className="text-[9px] uppercase tracking-[0.18em] text-platinum/60">
          Our focus
        </p>

        <p className="mt-1 text-sm font-semibold text-white">
          Ideas into digital products.
        </p>

      </div>
    </div>
  );
}

export default HeroVisual;
