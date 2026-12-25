import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Work", href: "#work" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  // Close mobile menu using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");

    const handleResize = (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    desktop.addEventListener("change", handleResize);

    return () => {
      desktop.removeEventListener("change", handleResize);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-graphite-black/95 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 min-[375px]:px-5 sm:h-20 sm:px-8 lg:px-12"
        aria-label="Main navigation"
      >
        {/* BRAND LOGO */}
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="CRANKS home"
          className="relative z-50 flex shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <img
            src="/brand/logo-light.svg"
            alt=""
            className="hidden h-8 w-auto lg:block"
          />

          <img
            src="/brand/mono-light.svg"
            alt=""
            className="block size-9 object-contain lg:hidden"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 xl:gap-9 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="rounded-sm text-sm font-medium text-platinum transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-graphite-black transition-colors duration-300 hover:bg-soft-platinum focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:inline-flex"
        >
          Let's Talk
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        {/* MOBILE AND TABLET MENU BUTTON */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="relative z-50 flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* MOBILE AND TABLET NAVIGATION */}
      <div
        id="mobile-navigation"
        className={`absolute left-0 top-full max-h-[calc(100dvh-5rem)] w-full overflow-y-auto border-b border-white/10 bg-graphite-black px-4 transition-all duration-300 min-[375px]:px-5 sm:px-8 lg:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
        inert={!menuOpen}
      >
        <div className="mx-auto flex max-w-[1440px] flex-col py-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className="border-b border-white/10 py-3.5 font-heading text-base font-medium text-white transition-colors hover:text-platinum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-graphite-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Let's Talk
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;