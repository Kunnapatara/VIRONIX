import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, HTMLMotionProps } from "framer-motion";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BrutalCardProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: "white" | "primary" | "secondary" | "muted" | "accent";
}

export function BrutalCard({ className, color = "white", children, ...props }: BrutalCardProps) {
  const bgColors = {
    white: "bg-white",
    primary: "bg-primary",
    secondary: "bg-secondary",
    muted: "bg-muted",
    accent: "bg-accent",
  };

  return (
    <div
      className={cn(
        "rounded-xl brutal-border brutal-shadow p-6",
        bgColors[color],
        color !== "white" && "text-black", // Force black text on colored cards for brutalist contrast
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface BrutalButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "accent" | "muted" | "white";
  size?: "sm" | "md" | "lg" | "xl";
}

export const BrutalButton = React.forwardRef<HTMLButtonElement, BrutalButtonProps>(
  ({ className, variant = "primary", size = "md", children, disabled, ...props }, ref) => {
    const bgColors = {
      primary: "bg-primary text-white",
      secondary: "bg-secondary text-black",
      accent: "bg-accent text-white",
      muted: "bg-muted text-black",
      white: "bg-white text-black",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base font-bold",
      lg: "px-8 py-4 text-lg font-bold uppercase",
      xl: "px-10 py-5 text-xl font-bold uppercase tracking-wide",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={!disabled ? { scale: 1.02, x: -2, y: -2 } : {}}
        whileTap={!disabled ? { scale: 0.98, x: 2, y: 2, boxShadow: "0px 0px 0px 0px #000" } : {}}
        className={cn(
          "rounded-xl brutal-border shadow-[4px_4px_0_0_#000] flex items-center justify-center gap-2 transition-colors",
          bgColors[variant],
          sizes[size],
          disabled && "opacity-50 cursor-not-allowed grayscale",
          className
        )}
        disabled={disabled}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

BrutalButton.displayName = "BrutalButton";

export function BrutalBadge({ 
  children, 
  className,
  color = "muted"
}: { 
  children: React.ReactNode; 
  className?: string;
  color?: "primary" | "secondary" | "muted" | "accent" | "white" | "destructive" | "success"
}) {
  const colors = {
    primary: "bg-primary text-white",
    secondary: "bg-secondary text-black",
    muted: "bg-muted text-black",
    accent: "bg-accent text-white",
    white: "bg-white text-black",
    destructive: "bg-destructive text-white",
    success: "bg-green-400 text-black", // standard bright green for success
  };

  return (
    <span className={cn(
      "px-3 py-1 text-xs font-bold uppercase brutal-border rounded-full shadow-[2px_2px_0_0_#000]",
      colors[color],
      className
    )}>
      {children}
    </span>
  );
}
