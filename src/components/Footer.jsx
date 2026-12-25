
import React from "react";
import { ArrowUp } from "lucide-react";
import Container from "./Container";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-graphite-black">
      <Container>
        <div className="py-10 sm:py-14 lg:py-16">

          {/* Main footer content */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="flex flex-col items-center">

              {/* Brand logo */}
              <a
                href="#home"
                aria-label="Cranks — Back to home"
                className="inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-platinum"
              >
                <img
                  src="/brand/logo-light.svg"
                  alt=""
                  aria-hidden="true"
                  className="hidden h-5 w-auto sm:block lg:h-6"
                />

                <img
                  src="/brand/mono-light.svg"
                  alt=""
                  aria-hidden="true"
                  className="block h-9 w-9 object-contain sm:hidden"
                />
              </a>

              {/* Brand tagline */}
              <p className="mt-4 font-body text-sm text-platinum sm:text-base">
                Crafting the Digital Future.
              </p>

              {/* Brand positioning */}
              <p className="mt-2 font-body text-xs text-steel-grey sm:text-sm">
                Websites & SaaS Products
              </p>

            </div>
          </div>

          {/* Bottom footer */}
          <div className="mt-8 flex flex-col items-center gap-4 border-t border-white/10 pt-6 text-center sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:text-left">

            <p className="font-body text-xs text-steel-grey sm:text-sm">
              © {currentYear} CRANKS. All rights reserved.
            </p>

            <a
              href="#home"
              aria-label="Back to top of page"
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-sm font-body text-sm text-platinum transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-platinum"
            >
              Back to Top

              <ArrowUp
                size={16}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </a>

          </div>

        </div>
      </Container>
    </footer>
  );
}

export default Footer;
