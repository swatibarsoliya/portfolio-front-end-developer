import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

function cn(...classes: Array<string | undefined | false | null>): string {
  return classes.filter(Boolean).join(" ");
}

type Variant = "default" | "outline" | "ghost";
type Size = "sm" | "md" | "lg" | "icon";

export interface UiButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const sizeToClass: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2",
  lg: "px-5 py-2.5 text-base",
  icon: "p-2",
};

const variantToClass: Record<Variant, string> = {
  default: "bg-blue-600 text-white hover:bg-blue-700",
  outline: "border border-gray-300 text-gray-900 hover:bg-gray-50",
  ghost: "text-gray-700 hover:bg-gray-100",
};

export const Button = forwardRef<HTMLButtonElement, UiButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
          sizeToClass[size],
          variantToClass[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";


