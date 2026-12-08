import { cn } from "../../lib/utils.js";
import { buttonVariants } from "./button-variants.js";

export function Button({ className, variant, size, type = "button", ...props }) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      type={type}
      {...props}
    />
  );
}
