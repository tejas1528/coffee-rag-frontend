import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number | null | undefined, decimals: number = 1): string {
  if (num === null || num === undefined) return 'N/A';
  return num.toFixed(decimals);
}