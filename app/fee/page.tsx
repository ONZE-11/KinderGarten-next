"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Navigation from "@/components/navigation"
import ImageSlideshow from "@/components/image-slideshow"
import Footer from "@/components/footer"
import Header from "@/components/header"

export default function FeePage() {
  const [activeTable, setActiveTable] = useState<string | null>(null)

  const showTable = (tableId: string) => {
    setActiveTable(activeTable === tableId ? null : tableId)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="bg-red-600 text-white py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-center">Where learning begins</h1>
        </div>
      </section>

      {/* Navigation */}
      <Navigation currentPage="fee" />

      {/* Slideshow */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <ImageSlideshow />
        </div>
      </section>

      {/* Main Content */}
      <main className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Fees Section */}
            <Card className="bg-green-600 text-white">
              <CardHeader>
                <CardTitle className="text-xl">Fees</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-6 text-sm">
                  Please note that the government can refund a part of the child care fee. For more information, please
                  visit "Child Care Tax Credit" in our "Parents" section.
                </p>
                <div className="space-y-4">
                  <Button
                    variant="outline"
                    className="w-full bg-green-700 hover:bg-green-800 text-white border-green-500"
                    onClick={() => showTable("table1")}
                  >
                    <div className="text-center">
                      <h6 className="font-semibold">Care Fee & Hours</h6>
                      <p className="text-xs">18 months to 12 years old</p>
                    </div>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-green-700 hover:bg-green-800 text-white border-green-500"
                    onClick={() => showTable("table2")}
                  >
                    <div className="text-center">
                      <h6 className="font-semibold">Care Fee & Hours</h6>
                      <p className="text-xs">3 to 18 months old</p>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Schedule for 3 months to 5 years */}
            <Card className="bg-blue-600 text-white">
              <CardHeader>
                <CardTitle className="text-xl">Schedule for 3 months to 5 years old</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Button
                    variant="outline"
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white border-blue-500"
                    onClick={() => showTable("table3")}
                  >
                    <h6 className="font-semibold">Weekly Schedule</h6>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white border-blue-500"
                    onClick={() => showTable("table4")}
                  >
                    <h6 className="font-semibold">Evening Schedule</h6>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white border-blue-500"
                    onClick={() => showTable("table5")}
                  >
                    <h6 className="font-semibold">Weekend Schedule</h6>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Schedule for 6 to 12 years */}
            <Card className="bg-orange-500 text-white">
              <CardHeader>
                <CardTitle className="text-xl">Schedule for 6 to 12 years old</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">
                  Schedule for the 6 to 12 years old will be more flexible than our 1 to 5 years old group. Maison
                  Kinder will balance the day with plenty of educational activities and play. They will get all the same
                  services than our toddlers and preschoolers but adapted to their age and level. Moreover, school
                  homework assistance is always available in French and English!
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Dynamic Table Display */}
          {activeTable && (
            <div className="mb-8">
              <Card className="bg-white shadow-lg">
                <CardHeader className="bg-gray-100">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">
                      {activeTable === "table1" && "Care Fee & Hours (18 months - 12 years)"}
                      {activeTable === "table2" && "Care Fee & Hours (3 - 18 months)"}
                      {activeTable === "table3" && "Weekly Schedule"}
                      {activeTable === "table4" && "Evening Schedule"}
                      {activeTable === "table5" && "Weekend Schedule"}
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setActiveTable(null)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      ×
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  {/* Table 1: Care Fee & Hours for 18 months to 12 years old */}
                  {activeTable === "table1" && (
                    <div className="bg-green-600 text-white p-6 rounded-lg">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr>
                              <th className="border border-green-300 p-3 text-left">Program</th>
                              <th className="border border-green-300 p-3 text-left">Hours</th>
                              <th className="border border-green-300 p-3 text-left">Pricing</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-green-300 p-3">Full-time (5 days a week)</td>
                              <td className="border border-green-300 p-3">7:00 – 18:00</td>
                              <td className="border border-green-300 p-3">$55</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Part-time (1 to 4 days a week)</td>
                              <td className="border border-green-300 p-3">7:00 – 18:00</td>
                              <td className="border border-green-300 p-3">$65</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Half-day</td>
                              <td className="border border-green-300 p-3">7:00 – 12:00 or 12:00 – 18:00</td>
                              <td className="border border-green-300 p-3">$40</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Evening</td>
                              <td className="border border-green-300 p-3">18:00 – 22:00</td>
                              <td className="border border-green-300 p-3">$40</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Overnight</td>
                              <td className="border border-green-300 p-3">22:00 – 7:00</td>
                              <td className="border border-green-300 p-3">$60</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">24 HRS</td>
                              <td className="border border-green-300 p-3"></td>
                              <td className="border border-green-300 p-3">$150</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Weekend</td>
                              <td className="border border-green-300 p-3">Friday 18:00 to Sunday 18:00</td>
                              <td className="border border-green-300 p-3">$300</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Weekly</td>
                              <td className="border border-green-300 p-3">7 days and 7 nights</td>
                              <td className="border border-green-300 p-3">$1050</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Drop-off*</td>
                              <td className="border border-green-300 p-3">Between 7:00 to 18:00</td>
                              <td className="border border-green-300 p-3">$15 / hour</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="mt-4 space-y-2 text-sm">
                        <p>* Must call before to see availability.</p>
                        <p>
                          P.S. Depending on your child status, nutritious and healthy breakfast, lunch, dinner, and
                          snacks are provided daily at no cost to parents.
                        </p>
                        <p>P.S.2 SAME PRICE FOR HOLIDAYS. FIRST COME, FIRST SERVE!</p>
                      </div>
                    </div>
                  )}

                  {/* Table 2: Care Fee & Hours for 3 to 18 months old */}
                  {activeTable === "table2" && (
                    <div className="bg-green-600 text-white p-6 rounded-lg">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr>
                              <th className="border border-green-300 p-3 text-left">Program</th>
                              <th className="border border-green-300 p-3 text-left">Hours</th>
                              <th className="border border-green-300 p-3 text-left">Pricing</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-green-300 p-3">Full-time (5 days a week)</td>
                              <td className="border border-green-300 p-3">7:00 – 18:00</td>
                              <td className="border border-green-300 p-3">$59</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Part-time (1 to 4 days a week)</td>
                              <td className="border border-green-300 p-3">7:00 – 18:00</td>
                              <td className="border border-green-300 p-3">$65</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Half-day</td>
                              <td className="border border-green-300 p-3">7:00 – 12:00 or 12:00 – 18:00</td>
                              <td className="border border-green-300 p-3">$45</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Evening</td>
                              <td className="border border-green-300 p-3">18:00 – 22:00</td>
                              <td className="border border-green-300 p-3">$40</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Overnight</td>
                              <td className="border border-green-300 p-3">22:00 – 7:00</td>
                              <td className="border border-green-300 p-3">$60</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">24 HRS</td>
                              <td className="border border-green-300 p-3"></td>
                              <td className="border border-green-300 p-3">$150</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Weekend</td>
                              <td className="border border-green-300 p-3">Friday 18:00 to Sunday 18:00</td>
                              <td className="border border-green-300 p-3">$300</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Vacation</td>
                              <td className="border border-green-300 p-3">7 days</td>
                              <td className="border border-green-300 p-3">$1050</td>
                            </tr>
                            <tr>
                              <td className="border border-green-300 p-3">Holiday</td>
                              <td className="border border-green-300 p-3">8:30 – 18:00</td>
                              <td className="border border-green-300 p-3">$65</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="mt-4 space-y-2 text-sm">
                        <p>
                          P.S. Depending on your child status, nutritious and healthy breakfast, lunch, dinner, and
                          snacks are provided daily at no cost to parents.
                        </p>
                        <p>P.S.2 SAME PRICE FOR HOLIDAYS. FIRST COME, FIRST SERVE!</p>
                      </div>
                    </div>
                  )}

                  {/* Table 3: Weekly Schedule */}
                  {activeTable === "table3" && (
                    <div className="bg-blue-600 text-white p-6 rounded-lg">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr>
                              <th className="border border-blue-300 p-3 text-left w-32">Time</th>
                              <th className="border border-blue-300 p-3 text-left">Activity</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-blue-300 p-3">7:00 – 9:00</td>
                              <td className="border border-blue-300 p-3">Arrivals, Free play</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">9:00 – 9:25</td>
                              <td className="border border-blue-300 p-3">
                                Circle time with singing, finger rhytmes and fun learning
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">9:25 – 9:45</td>
                              <td className="border border-blue-300 p-3">Washroom and morning snack</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">9:45 – 10:30</td>
                              <td className="border border-blue-300 p-3">
                                Learning time: English Monday / Math Tuesday / French Wenesday / Children's etiquette
                                Thursday / Geography Friday
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">10:30-11:30</td>
                              <td className="border border-blue-300 p-3">Outdoor play</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">11:30 – 12:30</td>
                              <td className="border border-blue-300 p-3">Wash up and lunch</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">12:30 – 12:45</td>
                              <td className="border border-blue-300 p-3">Clean up and washroom</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">12:45 – 13:00</td>
                              <td className="border border-blue-300 p-3">Circle time and reading stories</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">13:00 – 15:00</td>
                              <td className="border border-blue-300 p-3">Rest period</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">15:00 – 15:15</td>
                              <td className="border border-blue-300 p-3">Washroom and afternoon snack</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">15:15 – 16:00</td>
                              <td className="border border-blue-300 p-3">
                                Programmed activities: Montessori-based activities / Dance / Yoga / Music initiation
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">16:00 – 17:00</td>
                              <td className="border border-blue-300 p-3">
                                Art-craft, puzzles, table toys, drawing, coloring
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">17:00 – 18:00</td>
                              <td className="border border-blue-300 p-3">Free play, tidy up, parent pickup</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Table 4: Evening Schedule */}
                  {activeTable === "table4" && (
                    <div className="bg-blue-600 text-white p-6 rounded-lg">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr>
                              <th className="border border-blue-300 p-3 text-left w-32">Time</th>
                              <th className="border border-blue-300 p-3 text-left">Activity</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-blue-300 p-3">18:00 – 19:00</td>
                              <td className="border border-blue-300 p-3">Arrivals, free play</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">19:00 – 19:30</td>
                              <td className="border border-blue-300 p-3">
                                Circle time with singing and reading stories
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">19:30 – 19:45</td>
                              <td className="border border-blue-300 p-3">
                                Washroom and sleeping time (or quiet activities)
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">20:00 – 22:30</td>
                              <td className="border border-blue-300 p-3">Pick up time</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Table 5: Weekend Schedule */}
                  {activeTable === "table5" && (
                    <div className="bg-blue-600 text-white p-6 rounded-lg">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr>
                              <th className="border border-blue-300 p-3 text-left w-32">Time</th>
                              <th className="border border-blue-300 p-3 text-left">Activity</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border border-blue-300 p-3">7:00 – 9:00</td>
                              <td className="border border-blue-300 p-3">Arrivals, free play</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">9:00 – 9:25</td>
                              <td className="border border-blue-300 p-3">
                                Circle time with singing, finger rhythms and fun learning
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">9:25 – 9:45</td>
                              <td className="border border-blue-300 p-3">Washroom and morning snack</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">9:45-10:30</td>
                              <td className="border border-blue-300 p-3">
                                Learning time: French or English or Children's etiquette or Math
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">10:30 – 11:30</td>
                              <td className="border border-blue-300 p-3">Outdoor play</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">11:30 – 12:30</td>
                              <td className="border border-blue-300 p-3">Wash up and Lunch</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">12:30 – 12:45</td>
                              <td className="border border-blue-300 p-3">Clean up and washroom</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">12:45 – 13:00</td>
                              <td className="border border-blue-300 p-3">Circle time and reading stories</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">13:00 – 15:00</td>
                              <td className="border border-blue-300 p-3">Rest period</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">15:00 – 15:15</td>
                              <td className="border border-blue-300 p-3">Washroom and afternoon snack</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">15:15 – 16:00</td>
                              <td className="border border-blue-300 p-3">Programmed activity: dance and music</td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">16:00 – 17:00</td>
                              <td className="border border-blue-300 p-3">
                                Art-craft, puzzles, table toys, drawing, coloring
                              </td>
                            </tr>
                            <tr>
                              <td className="border border-blue-300 p-3">17:00 – 18:00</td>
                              <td className="border border-blue-300 p-3">Free play, tidy up, parent pickup</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
