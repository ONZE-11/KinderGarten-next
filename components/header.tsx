"use client"

import { useState } from "react"
import { Mail, Clock, Menu, X, Calendar, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import ScheduleVisitModal from "./schedule-visit-modal"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false)

  const handleEmailClick = () => {
    window.location.href = "mailto:MontrealKinderGarten@gmail.com?subject=Inquiry about Montreal Kindergarten"
  }

  const handleScheduleClick = () => {
    setIsScheduleModalOpen(true)
  }

  return (
    <header className="bg-white shadow-lg relative z-50">
      {/* Top Alert Bar */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-center items-center text-sm font-medium">
            <div className="flex items-center gap-2 mb-1 sm:mb-0">
              <Star className="w-4 h-4 animate-pulse" />
              <span>🎉 Limited Spaces Available - Enroll Now!</span>
              <Star className="w-4 h-4 animate-pulse" />
            </div>
            <div className="hidden sm:block mx-4 text-orange-200">|</div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>24/7 Care Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-gradient-to-r from-blue-50 via-white to-green-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-6">
            {/* Logo Section */}
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-green-500 p-3 rounded-full shadow-lg">
                <div className="text-white text-2xl font-bold">MK</div>
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Montreal Kindergarten
                </h1>
                <p className="text-sm text-gray-600 font-medium">Where Learning Begins ✨</p>
              </div>
            </div>

            {/* CTA Buttons - Desktop */}
            <div className="hidden md:flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleEmailClick}
                className="border-blue-500 text-blue-600 hover:bg-blue-50 font-medium bg-transparent px-6 py-2"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact Us
              </Button>
              <Button
                onClick={handleScheduleClick}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold shadow-lg transform hover:scale-105 transition-all duration-200 px-6 py-2"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Visit
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="container mx-auto px-4 py-6">
            <div className="space-y-4">
              {/* Mobile CTA Buttons */}
              <div className="flex flex-col gap-3">
                <Button
                  variant="outline"
                  onClick={handleEmailClick}
                  className="w-full border-blue-500 text-blue-600 hover:bg-blue-50 bg-transparent py-3"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Us
                </Button>
                <Button
                  onClick={handleScheduleClick}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-3"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Visit Now
                </Button>
              </div>

              {/* Quick Info */}
              <div className="pt-4 border-t text-center text-sm text-gray-600">
                <p className="font-medium">📞 (514) 555-5555</p>
                <p>📍 4545 Walkley Street, Montreal</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Features Bar */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white py-3">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm font-medium">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
              <span>Bilingual Education</span>
            </div>
            <div className="hidden sm:block text-green-200">•</div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
              <span>Ages 3 months - 12 years</span>
            </div>
            <div className="hidden sm:block text-green-200">•</div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
              <span>Montessori Method</span>
            </div>
            <div className="hidden sm:block text-green-200">•</div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
              <span>Licensed #710</span>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Visit Modal */}
      <ScheduleVisitModal isOpen={isScheduleModalOpen} onClose={() => setIsScheduleModalOpen(false)} />
    </header>
  )
}
