import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Tailwind 类名合并工具（shadcn 标配） */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
