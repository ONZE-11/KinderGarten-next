import Image from "next/image"
import Navigation from "@/components/navigation"
import ImageSlideshow from "@/components/image-slideshow"
import Footer from "@/components/footer"
import Header from "@/components/header"

export default function MethodsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="bg-red-600 text-white py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-center">The more you grow</h1>
        </div>
      </section>

      {/* Navigation */}
      <Navigation currentPage="methods" />

      {/* Slideshow */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <ImageSlideshow />
        </div>
      </section>

      {/* Main Content */}
      <main className="py-8">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-b from-indigo-600 to-indigo-700 text-white rounded-lg p-6 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">Methods</h1>

            <p className="mb-8 leading-relaxed text-center">
              Our program is designed to meet all the developmental needs of Our innovative, bilingual curriculum is
              merged from the teachings of Dr. Maria Montessori and those of Dr. Howard Gardner's theory of multiple
              intelligences. These two distinct methods of teaching are designed to meet all the developmental needs of
              young children and allow for an inclusive classroom setting which addresses the various areas of a child's
              development.
            </p>

            <hr className="border-white/30 mb-8" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <h2 className="text-2xl font-semibold mb-6">Montessori</h2>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/person2.jpg-xeF8dWKNSca6Tgq0DixOdF6sRFzqmP.jpeg"
                  alt="Montessori Educator"
                  width={366}
                  height={492}
                  className="rounded mx-auto mb-6"
                />
              </div>

              <div className="flex flex-col justify-center">
                <p className="mb-6 leading-relaxed">
                  Montessori is one of the fastest-growing and most popular forms of education used in North America
                  today. It was founded in the early 1900's in Italy by Maria Montessori, a physician and educator who
                  achieved worldwide recognition for her educational program centered around the child's inner desire to
                  learn.
                </p>

                <p className="mb-6 leading-relaxed">
                  The basic idea of Montessori education is that unseen within every child is carrying the person the
                  child will become. In order to develop his/her physical and intellectual powers and personality to the
                  fullest, the child must have freedom…a freedom, with limits, achieved through order, which leads
                  eventually to self-discipline. The world of the child is full of sights and sounds, which at first
                  appear chaotic. From this chaos, the child gradually learns to create order and distinguish among the
                  impressions that assail his senses, slowly but surely gaining mastery of himself and his environment.
                </p>
              </div>
            </div>

            <div className="mb-8">
              <p className="mb-6 leading-relaxed">
                Dr. Montessori developed teaching materials, each designed to give the child a new life experience and
                develop a specific educational concept. The method uses hands-on material that enables young children to
                develop attention span, concentration and hand and eye coordination while also learning language skills
                such as reading and writing along with math concepts, geography and science.
              </p>

              <p className="mb-6 leading-relaxed">
                The Montessori Method aims to develop and refine the skills and the five senses of a child. The five
                areas of activity of the Montessori pedagogy are:
              </p>

              <ul className="list-disc list-inside space-y-2 mb-6">
                <li>
                  Practical life activities (learning to tie shoes, dressing, cleaning, tidying, preparing snacks, set
                  the table, etc.).
                </li>
                <li>
                  Sensory activities (activities that appeal to the senses such as recognizing similarities and
                  differences, and making decisions based on sensory characteristics).
                </li>
                <li>Mathematics</li>
                <li>Language activities</li>
                <li>Geography</li>
                <li>Botany</li>
              </ul>

              <p className="mb-8 leading-relaxed">
                Dr. Montessori recognized that very young children go through periods of sensitivity in particular areas
                during which they learn more easily than at any other time in their lives. Between the ages of 2-6,
                children have an extraordinary capacity to learn from their surroundings. Dr. Montessori called this
                "the absorbent mind". At Maison Kinder, we honor "the absorbent mind" by giving children the type of
                environment they need to flourish!
              </p>

              {/* Multiple Intelligences Table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-green-300 mb-6">
                  <thead>
                    <tr className="bg-green-400 text-black">
                      <th className="border border-green-300 p-3 text-left">Intelligence</th>
                      <th className="border border-green-300 p-3 text-left">Examples</th>
                      <th className="border border-green-300 p-3 text-left">Discussion</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-green-300 text-black">
                      <td className="border border-green-300 p-3 font-semibold">Bodily-kinesthetic</td>
                      <td className="border border-green-300 p-3">Dancers, athletes, surgeons, crafts people</td>
                      <td className="border border-green-300 p-3">The ability to use one's physical body well.</td>
                    </tr>
                    <tr className="bg-green-300 text-black">
                      <td className="border border-green-300 p-3 font-semibold">Interpersonal</td>
                      <td className="border border-green-300 p-3">
                        Sales people, teachers, clinicians, politicians, religious leaders
                      </td>
                      <td className="border border-green-300 p-3">
                        The ability to sense other's feelings and be in tune with others.
                      </td>
                    </tr>
                    <tr className="bg-green-300 text-black">
                      <td className="border border-green-300 p-3 font-semibold">Linguistic</td>
                      <td className="border border-green-300 p-3">Poets, writers, orators, communicators</td>
                      <td className="border border-green-300 p-3">
                        The ability to communicate well, perhaps both orally and in writing, perhaps in several
                        languages.
                      </td>
                    </tr>
                    <tr className="bg-green-300 text-black">
                      <td className="border border-green-300 p-3 font-semibold">Musical</td>
                      <td className="border border-green-300 p-3">Poets, writers, orators, communicators</td>
                      <td className="border border-green-300 p-3">The ability to learn, perform, and compose music.</td>
                    </tr>
                    <tr className="bg-green-300 text-black">
                      <td className="border border-green-300 p-3 font-semibold">Naturalistic</td>
                      <td className="border border-green-300 p-3">Biologists, naturalists</td>
                      <td className="border border-green-300 p-3">
                        The ability to understand different species, recognize patterns in nature, classify natural
                        objects.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
