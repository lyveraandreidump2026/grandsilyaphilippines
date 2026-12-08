import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary px-6 py-3 text-primary-foreground hover:bg-primary/80",
        outline: "border border-border bg-white px-6 py-3 text-foreground hover:bg-muted",
        ghost: "px-3 py-2 text-foreground hover:bg-muted",
      },
      size: {
        default: "",
        sm: "px-4 py-2.5",
        icon: "h-10 w-10 p-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
