import { ArrowUpRight } from "lucide-react";

function Button({
  children,
  href,
  variant = "primary",
  className = "",
}) {
  const styles = {
    primary:
      "bg-white text-graphite-black hover:bg-soft-platinum",

    secondary:
      "border border-steel-grey/50 text-white hover:bg-white/10",
  };

  return (
    <a
      href={href}
      className={`
        inline-flex items-center justify-center gap-3
        rounded-full px-6 py-3.5
        text-sm font-semibold
        transition-colors duration-300
        motion-reduce:transition-none
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-white
        ${styles[variant] ?? styles.primary}
        ${className}
      `}
    >
      {children}

      <ArrowUpRight
        size={17}
        strokeWidth={1.7}
        aria-hidden="true"
        focusable="false"
      />
    </a>
  );
}

export default Button;