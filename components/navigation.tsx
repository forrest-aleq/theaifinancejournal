"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Brand", href: "/brand" },
  { name: "Foundations", href: "/foundations" },
  { name: "Components", href: "/components" },
  { name: "Platforms", href: "/platforms" },
  { name: "Standards", href: "/content-standards" },
  { name: "Implementation", href: "/implementation" },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <header className="border-b border-shadow-gray bg-paper-white">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4">
            <div className="bg-terminal-black text-paper-white p-3 flex items-center justify-center">
              <div className="font-body text-xl font-bold">AIFJ</div>
            </div>
            <div>
              <div className="font-display font-bold text-xl text-ink-black">AI Finance Journal Reference</div>
            </div>
          </Link>

          <nav className="flex items-center gap-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "font-body font-medium text-steel-gray hover:text-ink-black transition-colors text-sm",
                  pathname.startsWith(item.href) && "text-ink-black",
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
