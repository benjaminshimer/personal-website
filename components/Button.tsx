import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  external?: boolean;
  className?: string;
};

const VARIANT_STYLES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-signal-500 text-white hover:bg-signal-600 shadow-[0_0_0_1px_rgba(59,130,246,0.4),0_8px_24px_-8px_rgba(59,130,246,0.55)]",
  secondary:
    "bg-navy-800 text-fog-100 border border-white/10 hover:border-signal-400/50 hover:bg-navy-700",
  ghost: "text-fog-300 hover:text-fog-100 border border-white/10 hover:border-white/20",
};

export default function Button({
  href,
  children,
  variant = "primary",
  icon,
  external = false,
  className = "",
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-all duration-200 ${VARIANT_STYLES[variant]} ${className}`;

  if (external) {
    return (
      <Link href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <Link href={href} className={classes}>
      {icon}
      {children}
    </Link>
  );
}
