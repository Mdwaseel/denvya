import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light";
const base =
  "group inline-flex items-center justify-center gap-2 rounded-md px-6 h-12 text-[15px] font-medium tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-300 ease-[var(--ease-premium)] will-change-transform select-none";
const variants: Record<Variant, string> = {
  primary: "bg-navy text-white hover:bg-navy-deep",
  secondary: "border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white",
  ghost: "text-navy hover:bg-navy/6",
  light: "bg-white text-navy hover:bg-ivory",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant = "primary", ...props }, ref) => (
  <button ref={ref} className={cn(base, variants[variant], className)} {...props} />
));
Button.displayName = "Button";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant };
export const ButtonLink = forwardRef<HTMLAnchorElement, LinkProps>(({ className, variant = "primary", ...props }, ref) => (
  <a ref={ref} className={cn(base, variants[variant], className)} {...props} />
));
ButtonLink.displayName = "ButtonLink";
