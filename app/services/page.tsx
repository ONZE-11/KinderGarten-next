import Image from "next/image"
import Navigation from "@/components/navigation"
import ImageSlideshow from "@/components/image-slideshow"
import Footer from "@/components/footer"
import Header from "@/components/header"

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="bg-red-600 text-white py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-center">An environment made for growth</h1>
        </div>
      </section>

      {/* Navigation */}
      <Navigation currentPage="services" />

      {/* Slideshow */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <ImageSlideshow />
        </div>
      </section>

      {/* Main Content */}
      <main className="py-8">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-b from-purple-600 to-purple-700 text-white rounded-lg p-6 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">Services</h1>

            <h2 className="text-2xl font-semibold mb-4">Our schedule is easy to remember: we are always open!!</h2>

            <p className="mb-8 leading-relaxed">
              Today's work schedules are difficult to manage at best. We can help you with your child care needs. We
              offer 24 hrs./7 days child care for toddlers through school aged children and for "big children" from 6 to
              12 years old. True 24/7 child care!
            </p>

            <p className="mb-8 leading-relaxed">
              We provide safe, secure, fun environment where children of 1 year old to 12 years are able to play, learn,
              explore, and interact with others while parents are working, shopping, enjoying a date night or weekend,
              travelling, attending a doctor's appointment, or having to deal with a sudden emergency.
            </p>

            {/* Art Activities Image */}
            <div className="mb-8 text-center">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/back18.jpg-HWzaTmyBwzET8VBGlLurfPoMOCIohn.jpeg"
                alt="Art Activities - Paint containers"
                width={600}
                height={300}
                className="rounded mx-auto"
              />
            </div>

            <hr className="border-white/30 mb-8" />

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h2 className="text-2xl font-semibold mb-4">Our services</h2>
                <p className="mb-4">We offer the following types of care to two different age groups:</p>

                <div className="mb-6">
                  <p className="font-semibold mb-2">Children between 3 months to 5 years old</p>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Full-time</li>
                    <li>Part-time</li>
                    <li>Evening</li>
                    <li>Overnight</li>
                    <li>24 hrs</li>
                    <li>Weekend</li>
                    <li>Weekly</li>
                    <li>Drop-off</li>
                  </ul>
                </div>
              </div>

              <div>
                <div className="mb-6 mt-8 md:mt-16">
                  <p className="font-semibold mb-2">Children between 6 to 12 years old</p>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Evening</li>
                    <li>Overnight</li>
                    <li>24 hrs</li>
                    <li>Weekend</li>
                    <li>Holiday</li>
                    <li>Vacation</li>
                    <li>Transportation</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <p className="font-semibold mb-2">
                And we teach through lots of fun activities as well as courses specially designed for young children,
                such as:
              </p>
              <p className="mb-4">French / English / Children's etiquette / Math / Geography / Yoga / Dance</p>
              <p className="text-sm">* For care fee, please consult the section "Fee & Schedule".</p>
            </div>

            <hr className="border-white/30 mb-8" />

            {/* Environment Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-xl font-semibold mb-4">Daycare Environment</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Loving, nurturing and friendly homelike environment.</li>
                  <li>• Bright, warm and renovated patrimonial complex.</li>
                  <li>• Unique architecture with a 12 foot ceiling and big windows.</li>
                  <li>• Lots of space, spacious room.</li>
                  <li>
                    • Effective design and layout that supports children's interaction with space, materials and people.
                  </li>
                  <li>• Fenced, secured and green backyard.</li>
                </ul>
              </div>

              <div className="text-center">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/back11.jpg-oZv9CrxjPbNCeaboeubeAFhKDwlKKT.jpeg"
                  alt="Daycare Environment"
                  width={330}
                  height={250}
                  className="rounded mx-auto"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="text-center">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image7.jpg-3IkEnoh0nyOsdMbnJN73Uc4lPaAlPB.jpeg"
                  alt="Nutritional Environment"
                  width={330}
                  height={250}
                  className="rounded mx-auto mb-4"
                />
                <h4 className="text-xl font-semibold mb-4">Nutritional Environment</h4>
                <ul className="space-y-2 text-sm text-left">
                  <li>
                    • Enriched seasonal menu prepared daily on the premises and comprised of natural fresh ingredients
                    and fruits.
                  </li>
                  <li>• Nutritious breakfast, Hot Lunch, Dinner and two snacks (depending on the child status).</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-semibold mb-4">Learning Environment</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Dr. Howard Gardner's theory of multiple intelligences and Montessori-based education.</li>
                  <li>• Bilingual program (French and English).</li>
                  <li>• Children learn by fun activities.</li>
                  <li>• French and English courses.</li>
                  <li>• Children's etiquette course.</li>
                  <li>• Math and geography courses.</li>
                  <li>• Yoga, dance and drama.</li>
                  <li>• Children's etiquette course.</li>
                  <li>• Innovative materials to encourage and stimulate reading and math skills.</li>
                  <li>• Enriched and stimulating activities based on real life experiences.</li>
                  <li>• Certified and carefully selected educators.</li>
                  <li>• Your children will always be taken care of by a female educator.</li>
                  <li>• Loving interaction with the educators and the other children.</li>
                  <li>• Outdoor playground.</li>
                  <li>• Personal daily agenda.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
