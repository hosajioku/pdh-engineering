import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.startsWith('0')) {
    return '+234' + cleaned.slice(1)
  }
  if (cleaned.startsWith('234')) {
    return '+' + cleaned
  }
  return phone
}

export function whatsappUrl(phone: string, message?: string): string {
  const base = `https://wa.me/${formatPhone(phone).replace('+', '')}`
  if (message) {
    return `${base}?text=${encodeURIComponent(message)}`
  }
  return base
}
