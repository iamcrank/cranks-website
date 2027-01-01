
import React, { useState } from "react";
import {
  ArrowUpRight,
  MessageSquare,
  Mail,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";
import Container from "./Container";

function Contact() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();

    if (status === "sending") return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    if (!endpoint) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full min-w-0 rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-base text-white outline-none transition-colors placeholder:text-platinum/60 focus-visible:border-platinum focus-visible:ring-2 focus-visible:ring-platinum sm:text-sm";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate scroll-mt-16 overflow-hidden bg-graphite-black py-16 sm:scroll-mt-20 sm:py-24 lg:py-32"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[260px] w-[260px] rounded-full bg-platinum/10 blur-[90px] sm:-right-40 sm:h-[450px] sm:w-[450px] sm:blur-[130px]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-2 lg:gap-24">

          {/* Left: Contact introduction */}
          <div className="min-w-0">
            <p className="mb-4 flex items-center gap-3 font-body text-[10px] font-semibold uppercase tracking-[0.22em] text-platinum sm:mb-7 sm:text-xs">
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-platinum/60 sm:w-8"
              />
              Get in Touch
            </p>

            <h2
              id="contact-heading"
              className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Have an idea in mind?

              <span className="block text-platinum">
                Let's build it.
              </span>
            </h2>

            <p className="mt-5 max-w-lg font-body text-sm leading-7 text-platinum sm:mt-7 sm:text-lg sm:leading-8">
              Whether you're looking for website development
              or SaaS product development, let's start with
              a conversation about your business goals.
            </p>

            {/* Conversation information */}
            <div className="mt-7 flex items-start gap-3 sm:mt-10 sm:gap-4">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-platinum/20 bg-white/5 text-platinum sm:h-12 sm:w-12"
              >
                <MessageSquare
                  size={22}
                  strokeWidth={1.6}
                />
              </div>

              <div>
                <h3 className="font-heading text-base font-semibold text-white sm:text-lg">
                  Start a Conversation
                </h3>

                <p className="mt-2 max-w-sm font-body text-sm leading-6 text-platinum">
                  Share your project requirements, ideas, or
                  business challenges. We'll explore the right
                  digital solution together.
                </p>
              </div>
            </div>
            {/* Official business email */}
              <div className="mt-5 flex items-start gap-3 sm:gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-platinum/20 bg-white/5 text-platinum sm:h-12 sm:w-12"
                  >
                    <Mail size={22} strokeWidth={1.6} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-heading text-base font-semibold text-white sm:text-lg">
                      Email Us
                    </h3>

                    <a
                      href="mailto:hello@cranksweb.com"
                      className="mt-2 inline-block break-all font-body text-sm text-platinum transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-platinum"
                    >
                      hello@cranksweb.com
                    </a>
                  </div>
              </div>
          </div>

          {/* Right: Enquiry form */}
          <div className="min-w-0 rounded-xl border border-white/10 bg-white/[0.04] p-5 sm:rounded-2xl sm:p-8 lg:p-9">
            <h3
              id="enquiry-heading"
              className="font-heading text-xl font-bold text-white sm:text-2xl"
            >
              Project Enquiry
            </h3>

            <p className="mt-2 font-body text-sm leading-6 text-platinum">
              Tell us about your website or SaaS product
              requirements to get started.
            </p>

            <form
              aria-labelledby="enquiry-heading"
              className="mt-6 space-y-4 sm:mt-8 sm:space-y-5"
              onSubmit={handleSubmit}
            >
              {/* Spam protection */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-soft-platinum"
                >
                  Full Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your name"
                  required
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-soft-platinum"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  required
                  className={inputClass}
                />
              </div>

              {/* Project type */}
              <div>
                <label
                  htmlFor="project-type"
                  className="mb-2 block text-sm font-medium text-soft-platinum"
                >
                  Project Type
                </label>

                <select
                  id="project-type"
                  name="projectType"
                  defaultValue=""
                  required
                  className="w-full min-w-0 rounded-lg border border-white/15 bg-deep-graphite px-4 py-3 text-base text-white outline-none transition-colors focus-visible:border-platinum focus-visible:ring-2 focus-visible:ring-platinum sm:text-sm"
                >
                  <option value="" disabled>
                    Select project type
                  </option>

                  <option value="Website">
                    Website Development
                  </option>

                  <option value="SaaS Product">
                    SaaS Product Development
                  </option>

                  <option value="Not Sure Yet">
                    Not Sure Yet
                  </option>
                </select>
              </div>

              {/* Project description */}
              <div>
                <label
                  htmlFor="project-details"
                  className="mb-2 block text-sm font-medium text-soft-platinum"
                >
                  Project Details
                </label>

                <textarea
                  id="project-details"
                  name="details"
                  rows={5}
                  placeholder="ell us about your project goals and requirements..."
                  required
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-graphite-black transition-colors duration-300 hover:bg-soft-platinum focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-platinum disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    Sending...

                    <LoaderCircle
                      size={18}
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <>
                    Send Enquiry

                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>

              {/* Accessible submission feedback */}
              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                {status === "success" && (
                  <div className="flex items-start gap-3 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300">
                    <CheckCircle2
                      size={20}
                      className="shrink-0"
                      aria-hidden="true"
                    />

                    <p>
                      Thank you for contacting Cranks!
                      Your project enquiry has been sent successfully.
                    </p>
                  </div>
                )}
              </div>

              {/* Error message */}
              <div role="alert" aria-atomic="true">
                {status === "error" && (
                  <div className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                    <AlertCircle
                      size={20}
                      className="shrink-0"
                      aria-hidden="true"
                    />

                    <p>
                     Unable to send your enquiry. Please try again
                     or email us at hello@cranksweb.com.
                    </p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;
