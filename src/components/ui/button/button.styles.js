import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex",
    "items-center",
    "justify-center",
    "gap-2",
    "whitespace-nowrap",

    "rounded-[var(--radius-md)]",

    "font-semibold",

    "transition-all",
    "duration-200",

    "cursor-pointer",
    "select-none",

    "focus-visible:outline-none",

    "disabled:pointer-events-none",
    "disabled:opacity-50",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "bg-cyber-glow",
          "text-primary",
          "hover:opacity-90",
          "hover-cyber-glow",
        ].join(" "),
        secondary: [
          "border",
          "border-accent-primary",
          "bg-transparent",
          "text-accent-primary",
          "hover:bg-accent-primary/10",
        ].join(" "),

        ghost: [
          "bg-transparent",
          "text-text-primary",
          "hover:bg-white/10",
        ].join(" "),
        danger: ["bg-accent-danger", "text-white", "hover:bg-red-600"].join(
          " ",
        ),
        premium: [
          "bg-premium-aura",
          "text-black",
          "hover:opacity-90",
          "premium-glow",
        ].join(" "),
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-5 text-base",
        lg: "h-12 px-6 text-lg",
        xl: "h-14 px-8 text-xl",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);
