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
    "bg-white text-black hover:bg-white/85 disabled:cursor-not-allowed disabled:opacity-60",
  secondary:
    "bg-white/5 text-white border border-white/10 hover:border-white/30 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60",
  ghost: "text-white/60 hover:text-white border border-white/10 hover:border-white/20 disabled:cursor-not-allowed disabled:opacity-60",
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
