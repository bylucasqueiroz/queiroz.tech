"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface NavLinksProps {
  label: string
  links: { href: string; label: string }[]
}

export default function NavLinks({ label, links }: NavLinksProps) {
  const pathname = usePathname()

  return (
    <nav aria-label={label}>
      <ul className="flex gap-0 min-[22rem]:gap-1.5 min-[30rem]:gap-2 sm:gap-7">
        {links.map(({ href, label }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`)
          return (
            <li key={href} className="shrink-0">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 min-w-11 items-center justify-center text-[15px] min-[22rem]:px-1 sm:px-0 underline-offset-[5px] transition-colors ${
                  active ? "underline" : "hover:text-muted"
                }`}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
