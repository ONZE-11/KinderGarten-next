"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function ImageSlideshow() {
  const [currentImage, setCurrentImage] = useState(0)

  const images = [
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image2.jpg-1QxS3AMKwwn3Y91GrsaAsDUmsfsBQL.jpeg", // Child with red hood and face paint
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image1.jpg-ZSJ2GgzYG377WA3u4QPPZQYZVNrCXy.jpeg", // Building blocks - image1.jpg
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image5.jpg-H9x8YWP7ND7iFAqyKoreHNEGmtxcTl.jpeg", // Children with red caps playing outdoors - image5.jpg
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image11.jpg-9XlrIcijpMN8H6gPRN6wxO2RJ8Ce4X.jpeg", // Children in superhero costumes - image11.jpg
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image15.jpg-8zF5WhsV0H78uzAem3615S5YEqecQz.jpeg", // Children in traditional costumes - image15.jpg
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/back11.jpg-oZv9CrxjPbNCeaboeubeAFhKDwlKKT.jpeg", // Colorful classroom - back11.jpg
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image17.jpg-IneeOacIl7e34jAksPOgxcBb0XTiBm.jpeg", // Children's handprints - image17.jpg
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [images.length])

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="aspect-[2/1] relative overflow-hidden rounded-lg">
        <Image
          src={images[currentImage] || "/placeholder.svg"}
          alt={`Slideshow image ${currentImage + 1}`}
          fill
          className="object-cover transition-opacity duration-500"
        />
      </div>

      {/* Dots indicator */}
      <div className="flex justify-center mt-4 space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentImage ? "bg-red-600" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
