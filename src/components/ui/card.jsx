import { createElement } from "react";
import { cn } from "../../lib/utils.js";

export function Card({ as: Component = "div", className, ...props }) {
  return createElement(Component, {
    ...props,
    className: cn("rounded-xl border border-border bg-white text-foreground", className),
  });
}

export function CardContent({ as: Component = "div", className, ...props }) {
  return createElement(Component, {
    ...props,
    className: cn("p-6", className),
  });
}
