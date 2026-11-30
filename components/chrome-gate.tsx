"use client"

import { usePathname } from "next/navigation"

/** Hides the shared footer on the home page, which fills the screen under the shared header. */
export default function ChromeGate({ home, children }: { home: string; children: React.ReactNode }) {
  const pathname = usePathname()
  return pathname === home || pathname === `${home}/` ? null : children
}
