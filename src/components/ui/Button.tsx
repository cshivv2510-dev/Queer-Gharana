import Link from "next/link";
import { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonBaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  ComponentPropsWithoutRef<"button"> & { href?: never };

type ButtonAsLink = ButtonBaseProps & { href: string; target?: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const baseClasses =
  "inline-flex items-center gap-2 font-display font-semibold rounded-brand transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 cursor-pointer select-none";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#DB5E81] text-white hover:bg-[#C24A6B] active:scale-[0.97] focus-visible:ring-[#DB5E81] shadow-brand hover:shadow-brand-md",
  secondary:
    "border-2 border-[#DB5E81] text-[#DB5E81] bg-transparent hover:bg-[#DB5E81] hover:text-white active:scale-[0.97] focus-visible:ring-[#DB5E81]",
  ghost:
    "text-[#DB5E81] bg-transparent hover:bg-[#DB5E81]/10 active:scale-[0.97] focus-visible:ring-[#DB5E81]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-base",
  lg: "h-13 px-8 text-lg",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  href,
  ...props
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    const { target } = props as ButtonAsLink;
    return (
      <Link
        href={href}
        className={classes}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ComponentPropsWithoutRef<"button">)}>
      {children}
    </button>
  );
}
