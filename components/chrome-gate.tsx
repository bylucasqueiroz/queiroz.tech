"use client"

import { usePathname } from "next/navigation"

/** Hides the shared header and footer on the home page, which draws its own minimal top bar. */
export default function ChromeGate({ home, children }: { home: string; children: React.ReactNode }) {
  const pathname = usePathname()
  return pathname === home || pathname === `${home}/` ? null : children
}
