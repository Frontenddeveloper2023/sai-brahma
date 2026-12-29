import React from "react";
import Link from "next/link";

const VARIANT_CLASSES = {
  primary:
    "bg-[#8E061D] text-[#FFF8EE] shadow-[0_6px_18px_rgba(142,6,29,0.22)] hover:bg-[#AA032F] focus-visible:ring-[#8E061D]",
  gold:
    "bg-[#E7B22F] text-[#1a0308] shadow-[0_6px_18px_rgba(231,178,47,0.3)] hover:bg-[#CF6A0B] hover:text-[#FFF8EE] focus-visible:ring-[#E7B22F]",
  outline:
    "border border-[#8E061D] text-[#8E061D] bg-transparent hover:bg-[#8E061D] hover:text-[#FFF8EE] focus-visible:ring-[#8E061D]",
  outlineLight:
    "border border-[#E7B22F]/50 bg-[#8E061D]/45 text-[#FFF8EE] hover:bg-[#AA032F]/75 hover:border-[#E7B22F] focus-visible:ring-[#E7B22F]",
};

const SIZE_CLASSES = {
  sm: "h-10 px-5 text-xs",
  md: "h-12 min-w-[180px] px-7 text-sm",
  lg: "h-13 min-w-[210px] px-9 text-base",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) {
  const classes = [
    "inline-flex items-center justify-center font-semibold tracking-[0.04em] whitespace-nowrap",
    "transition-colors duration-300 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;

