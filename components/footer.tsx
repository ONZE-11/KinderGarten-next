"use client"
import { useRouter } from "next/navigation"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function Footer() {
  const router = useRouter()

  const handleNavClick = (href: string) => {
    router.push(href)
    // Scroll to top after navigation
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/methods", label: "Methods" },
    { href: "/services", label: "Services" },
    { href: "/fee", label: "Fee & Schedule" },
    { href: "/contacts", label: "Contacts" },
    { href: "/parents", label: "Parents" },
  ]

  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-12 mt-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-orange-400">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                <div>
                  <p>4545 Walkley Street</p>
                  <p>Montreal, QC H4B 2K8</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-400" />
                <p>(514) 555-5555</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-400" />
                <p>MontrealKinderGarten@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-green-400">Quick Links</h3>
            <ul className="space-y-2">
              {navItems.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className="text-gray-300 hover:text-white hover:text-orange-400 transition-colors duration-200 text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-400">More Info</h3>
            <ul className="space-y-2">
              {navItems.slice(4).map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className="text-gray-300 hover:text-white hover:text-blue-400 transition-colors duration-200 text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Services */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-red-400">Our Services</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-red-400" />
                <div>
                  <p className="font-semibold">24/7 Care</p>
                  <p className="text-sm text-gray-300">Always open for you</p>
                </div>
              </div>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Bilingual Education</li>
                <li>• Montessori Method</li>
                <li>• Age Groups: 3 months - 12 years</li>
                <li>• Nutritious Meals Included</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <h2 className="text-2xl font-bold text-orange-400 mb-2">Montreal Kindergarten</h2>
              <p className="text-gray-300">Where Learning Begins - Building Tomorrow's Leaders</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-400">
                &copy; {new Date().getFullYear()} Montreal Kindergarten. All rights reserved.
              </p>
              <p className="text-sm text-gray-500 mt-1">License #710</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
