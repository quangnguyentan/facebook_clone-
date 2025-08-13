// src/libs/utils.ts
import { clsx, ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Gộp nhiều className lại với nhau
 * Ưu tiên className Tailwind cuối cùng nếu bị trùng
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
