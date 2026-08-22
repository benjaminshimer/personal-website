import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type BaseButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  className?: string;
};

type LinkButtonProps = BaseButtonProps & {
  href: string;
  external?: boolean;
  type?: never;
};

type SubmitButtonProps = BaseButtonProps & {
  href?: never;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
};

type ButtonProps = LinkButtonProps | SubmitButtonProps;

const VARIANT_STYLES: Record<NonNullable<BaseButtonProps["variant"]>, string> = {
  primary:
    "bg-signal-500 text-white hover:bg-signal-600 shadow-[0_0_0_1px_rgba(59,130,246,0.4),0_8px_24px_-8px_rgba(59,130,246,0.55)] disabled:cursor-not-allowed disabled:opacity-60",
  secondary:
    "bg-navy-800 text-fog-100 border border-white/10 hover:border-signal-400/50 hover:bg-navy-700 disabled:cursor-not-allowed disabled:opacity-60",
  ghost: "text-fog-300 hover:text-fog-100 border border-white/10 hover:border-white/20 disabled:cursor-not-allowed disabled:opacity-60",
};

export default function Button(props: ButtonProps) {
  const { children, variant = "primary", icon, className = "" } = props;
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-all duration-200 ${VARIANT_STYLES[variant]} ${className}`;

  if (typeof (props as { href?: string }).href === "string") {
    const { href, external = false } = props as LinkButtonProps;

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

  const { type = "button", disabled = false } = props as SubmitButtonProps;

  return (
    <button type={type} disabled={disabled} className={classes}>
      {icon}
      {children}
    </button>
  );
}
