import type { ComponentProps } from "react";

type Variant = "primary" | "secondary";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.95rem] font-medium transition-[background-color,border-color,box-shadow,scale] duration-300 active:scale-[0.98] disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-violet text-ink hover:bg-[#bba6ff] hover:shadow-[0_10px_40px_-10px_rgb(167_139_255/0.65)]",
  secondary: "border border-line-strong bg-white/[0.03] text-fg hover:border-violet/60 hover:bg-violet/10",
};

export function buttonClass(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

interface ButtonLinkProps extends ComponentProps<"a"> {
  variant?: Variant;
  external?: boolean;
}

export function ButtonLink({ variant, external, className, children, ...props }: ButtonLinkProps) {
  return (
    <a
      className={buttonClass(variant, className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    >
      {children}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
