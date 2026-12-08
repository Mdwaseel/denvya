import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function greetingForNow(date = new Date()) {
  const h = date.getHours();
  if (h < 12) return "Good Morning,";
  if (h < 17) return "Good Afternoon,";
  return "Good Evening,";
}

/** Path to a file in public/, honouring the build base so the page also works when hosted under a sub path. */
export const asset = (p: string) => import.meta.env.BASE_URL.replace(/\/?$/, "/") + p.replace(/^\//, "");
