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
    "btn-tactile bg-[#C43B00] text-white border border-[#C43B00] hover:bg-[#A63100] hover:border-[#A63100]",
  secondary:
    "btn-tactile border border-[#2C180B]/25 bg-white text-[#1C1E21] hover:border-[#C43B00] hover:text-[#C43B00]",
  green:
    "btn-tactile bg-[#006747] text-white border border-[#006747] hover:bg-[#0A875F] hover:border-[#0A875F]",
  brown:
    "btn-tactile bg-[#2C180B] text-white border border-[#2C180B] hover:bg-[#653819] hover:border-[#653819]",
  ghost:
    "btn-tactile bg-transparent text-[#1C1E21] hover:bg-[#F5EFEA] hover:text-[#653819]",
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
    "inline-flex items-center justify-center font-semibold tracking-tight transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE5000] disabled:opacity-60 disabled:cursor-not-allowed",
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
