import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import Navigation from "@/components/navigation"
import ImageSlideshow from "@/components/image-slideshow"
import Footer from "@/components/footer"
import Header from "@/components/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="bg-red-600 text-white py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-center">Montreal Kindergarten</h1>
        </div>
      </section>

      {/* Navigation */}
      <Navigation currentPage="home" />

      {/* Slideshow */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <ImageSlideshow />
        </div>
      </section>

      {/* Main Content */}
      <main className="py-8">
        <div className="container mx-auto px-4">
          {/* Alert Box */}
          <div className="bg-orange-400 text-white p-6 rounded-lg text-center mb-8">
            <h4 className="text-lg font-semibold">
              Limited spaces available.
              <br />
              Contact us to schedule a visit!
            </h4>
          </div>

          {/* Age Groups Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Infant */}
            <Card className="bg-green-600 text-white">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-semibold mb-4">
                  Infant
                  <br />3 – 18 months
                </h4>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image7.jpg-3IkEnoh0nyOsdMbnJN73Uc4lPaAlPB.jpeg"
                  alt="Infant Care"
                  width={220}
                  height={200}
                  className="mx-auto mb-4 rounded"
                />
                <div className="space-y-3 text-sm">
                  <p>Safe, nurturing and stimulating environment for the littlest ones.</p>
                  <p>
                    Caring educators to build a secure attachment bond and encourage each child to discover her / his
                    five senses.
                  </p>
                  <p>
                    Environment that allows your child to explore the world around them by touching, tasting, looking
                    and listening.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Toddlers */}
            <Card className="bg-orange-500 text-white">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-semibold mb-4">
                  Toddlers
                  <br />
                  18 months – 3 years
                </h4>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image8.jpg-2bsnwRV2n1xZxeM6j10p3uhmc5TgGU.jpeg"
                  alt="Toddler Care - Child with abacus"
                  width={220}
                  height={200}
                  className="mx-auto mb-4 rounded"
                />
                <div className="space-y-3 text-sm">
                  <p>Program that promote language, social, physical and cognitive skills to flourish.</p>
                  <p>Environment focuses on the development of the whole child.</p>
                  <p>Perfect balance of nurturing, learning and playtime.</p>
                  <p>Encouragement and support that lead to confidence, self-esteem and a love of learning.</p>
                </div>
              </CardContent>
            </Card>

            {/* Preschool */}
            <Card className="bg-blue-600 text-white">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-semibold mb-4">
                  Preschool
                  <br />3 – 4 years
                </h4>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image11.jpg-9XlrIcijpMN8H6gPRN6wxO2RJ8Ce4X.jpeg"
                  alt="Preschool"
                  width={220}
                  height={200}
                  className="mx-auto mb-4 rounded"
                />
                <div className="space-y-3 text-sm">
                  <p>Innovative and comprehensive preschool program to meet the needs of each child.</p>
                  <p>Immersion in daily language, math and science activities.</p>
                  <p>Provide an educational foundation to prepare children for later learning in literacy and math.</p>
                  <p>Individual attention suited to your child's unique needs.</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Prekindergarten */}
            <Card className="bg-purple-600 text-white">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-semibold mb-4">
                  Prekindergarten
                  <br />4 – 5 years
                </h4>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image15.jpg-8zF5WhsV0H78uzAem3615S5YEqecQz.jpeg"
                  alt="Prekindergarten - Children in traditional costumes"
                  width={220}
                  height={200}
                  className="mx-auto mb-4 rounded"
                />
                <div className="space-y-3 text-sm">
                  <p>
                    Prekindergarten program built to equip each child to enter school with the eagerness and confidence
                    necessary to strive for and achieve excellence.
                  </p>
                  <p>Rich curriculum that teaches early math, science, social studies, and literacy skills.</p>
                  <p>
                    Variety of stimulating activities focusing on the skills necessary to be successful in Kindergarten.
                  </p>
                  <p>Multi-sensory approach to learning, using songs, visuals and hands-on activities.</p>
                </div>
              </CardContent>
            </Card>

            {/* Growing Child */}
            <Card className="bg-teal-600 text-white">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-semibold mb-4">
                  The growing child
                  <br />6 – 12 years
                </h4>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image22.jpg-7OGoEHB9iTaSP3KgwuGFiJ93e7NXYv.jpeg"
                  alt="Growing Child - Child with colorful face paint"
                  width={220}
                  height={200}
                  className="mx-auto mb-4 rounded"
                />
                <div className="space-y-3 text-sm">
                  <p>Fun and relaxing activities.</p>
                  <p>School homework assistance in French and English.</p>
                  <p>Valuable notions of math and languages.</p>
                  <p>Transportation service.</p>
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
