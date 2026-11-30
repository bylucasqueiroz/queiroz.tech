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
      <ul className="flex gap-0 min-[24rem]:gap-2 sm:gap-7">
        {links.map(({ href, label }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 min-w-11 items-center justify-center text-[15px] underline-offset-[5px] transition-colors ${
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
