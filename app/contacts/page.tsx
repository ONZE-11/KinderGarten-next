"use client"

import type React from "react"

import { useState } from "react"
import { Phone, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Navigation from "@/components/navigation"
import ImageSlideshow from "@/components/image-slideshow"
import Footer from "@/components/footer"
import Header from "@/components/header"

export default function ContactsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Your message has been sent!")
    console.log("Form data:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleClear = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="bg-red-600 text-white py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-center">The Best in Montreal</h1>
        </div>
      </section>

      {/* Navigation */}
      <Navigation currentPage="contacts" />

      {/* Slideshow */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <ImageSlideshow />
        </div>
      </section>

      {/* Main Content */}
      <main className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="bg-orange-400">
              <CardHeader>
                <CardTitle className="text-white text-xl">CONTACT US</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">Name (required)</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-white text-sm font-medium mb-2">Email (required)</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-white text-sm font-medium mb-2">Phone</label>
                    <Input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full" />
                  </div>

                  <div>
                    <label className="block text-white text-sm font-medium mb-2">Message</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full"
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      onClick={handleClear}
                      variant="outline"
                      className="bg-white text-orange-400 hover:bg-gray-100"
                    >
                      CLEAR
                    </Button>
                    <Button type="submit" className="bg-white text-orange-400 hover:bg-gray-100">
                      SEND
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Find Our Center */}
            <Card className="bg-green-500">
              <CardHeader>
                <CardTitle className="text-white text-xl">FIND OUR CENTER</CardTitle>
              </CardHeader>
              <CardContent className="text-white">
                {/* Map */}
                <div className="mb-6">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2798.2142749833997!2d-73.64020222402522!3d45.46548733335324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc9173654fa787d%3A0x9cce4be2bb149597!2s4545%20Ave%20Walkley%2C%20Montreal%2C%20QC%20H4B%202K8!5e0!3m2!1sen!2sca!4v1701384810536!5m2!1sen!2sca"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded"
                  />
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    <a href="mailto:Montrealkindergarten@gmail.com" className="hover:underline">
                      Montrealkindergarten@gmail.com
                    </a>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 mt-1" />
                    <div>
                      <p>4545 Walkley</p>
                      <p>Montréal, Québec H4B 2K8</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    <div>
                      <p>Telephone: 514-555-5555</p>
                      <p>Fax: 514-555-5555</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
