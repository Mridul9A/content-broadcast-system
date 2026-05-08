import { clsx } from "clsx";

import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDate(date) {
  return new Date(date).toLocaleString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  );
}

export function truncateText(
  text,
  limit = 100
) {
  if (!text) return "";

  return text.length > limit
    ? `${text.slice(0, limit)}...`
    : text;
}