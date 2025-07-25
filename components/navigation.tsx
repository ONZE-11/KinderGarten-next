"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NavigationProps {
  currentPage: string
}

export default function Navigation({ currentPage }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home", key: "home", color: "bg-green-600 hover:bg-green-700" },
    { href: "/about", label: "About", key: "about", color: "bg-orange-500 hover:bg-orange-600" },
    { href: "/methods", label: "Methods", key: "methods", color: "bg-red-600 hover:bg-red-700" },
    { href: "/services", label: "Services", key: "services", color: "bg-blue-500 hover:bg-blue-600" },
    { href: "/fee", label: "Fee & Schedule", key: "fee", color: "bg-green-600 hover:bg-green-700" },
    { href: "/contacts", label: "Contacts", key: "contacts", color: "bg-red-600 hover:bg-red-700" },
    { href: "/parents", label: "Parents", key: "parents", color: "bg-blue-700 hover:bg-blue-800" },
  ]

  return (
    <nav className="bg-gray-100 border-y">
      <div className="container mx-auto px-4">
        {/* Desktop Navigation */}
        <div className="hidden md:flex justify-center py-4">
          <ul className="flex space-x-1">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className={`px-4 py-2 rounded transition-colors ${
                    currentPage === item.key
                      ? `${item.color} text-white`
                      : `${item.color} text-white hover:brightness-90`
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <div className="flex justify-between items-center py-4">
            <span className="font-semibold text-gray-800">Menu</span>
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {isOpen && (
            <div className="pb-4">
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className={`block px-4 py-2 rounded transition-colors ${
                        currentPage === item.key
                          ? `${item.color} text-white`
                          : `${item.color} text-white hover:brightness-90`
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
