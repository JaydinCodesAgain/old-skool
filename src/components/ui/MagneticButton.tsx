"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SPRING_PHYSICS } from "@/components/motion/MotionPrimitives";

type ButtonVariant = "primary" | "secondary" | "green" | "brown" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
  type?: never;
  disabled?: never;
}

interface ActionButtonProps extends BaseProps {
  href?: undefined;
  external?: never;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

type MagneticButtonProps = LinkButtonProps | ActionButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "btn-tactile bg-brand-orange-cta text-white border border-brand-orange-cta hover:bg-brand-orange-hover hover:border-brand-orange-hover",
  secondary:
    "btn-tactile border border-brand-brown-dark/25 bg-white text-ink hover:border-brand-orange-cta hover:text-brand-orange-cta",
  green:
    "btn-tactile bg-brand-green text-white border border-brand-green hover:bg-brand-green-light hover:border-brand-green-light",
  brown:
    "btn-tactile bg-brand-brown-dark text-white border border-brand-brown-dark hover:bg-brand-brown hover:border-brand-brown",
  ghost:
    "btn-tactile bg-transparent text-ink hover:bg-brand-brown-soft hover:text-brand-brown",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 py-2 text-sm rounded-sm gap-2",
  md: "min-h-11 px-5 py-2.5 text-sm sm:text-base rounded-sm gap-2",
  lg: "min-h-12 px-6 py-3 text-sm sm:text-base rounded-sm gap-2.5",
};

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    onClick,
    ariaLabel,
  } = props;

  const baseClass = cn(
    "inline-flex items-center justify-center font-semibold tracking-tight transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange disabled:opacity-60 disabled:cursor-not-allowed",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if (props.href) {
    if (props.external) {
      return (
        <motion.a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
          aria-label={ariaLabel}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={SPRING_PHYSICS}
          className={baseClass}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={SPRING_PHYSICS}
        className="inline-flex"
      >
        <Link
          href={props.href}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseClass}
        >
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={props.disabled ? undefined : { y: -2 }}
      whileTap={props.disabled ? undefined : { scale: 0.97 }}
      transition={SPRING_PHYSICS}
      className={baseClass}
    >
      {children}
    </motion.button>
  );
}
