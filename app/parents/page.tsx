"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Navigation from "@/components/navigation"
import ImageSlideshow from "@/components/image-slideshow"
import Footer from "@/components/footer"
import Header from "@/components/header"

export default function ParentsPage() {
  const [activeTab, setActiveTab] = useState("promise")

  const tabs = [
    { id: "promise", label: "Our Promise" },
    { id: "admission", label: "Admission Policy" },
    { id: "behavior", label: "Child Behavior Policy" },
    { id: "bring", label: "What to Bring" },
    { id: "payment", label: "Payment Policy" },
    { id: "tax", label: "Child Care Tax Credit" },
    { id: "forms", label: "Forms, Documents & Useful Links" },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case "promise":
        return (
          <div className="text-white space-y-4">
            <h3 className="text-xl font-semibold mb-4">Our Promise</h3>
            <p>
              We know that there is nothing more relaxing for a parent than knowing your children are happy, loved, and
              safe – all while learning the important life skills.
            </p>
            <p>
              At Montreal Kindergarten, we are committed to providing the best possible care for your child, while also
              being responsive to your needs as parents.
            </p>
            <p>
              <strong>We Promise</strong>
              <br />
              …to honor your role as a parent and to partner with you in the care and development of your child.
              <br />
              …you will feel completely confident and reassured when you leave your child with us.
              <br />
              …you will know that we value your child as a unique individual to be nurtured, protected, and respected at
              all times.
              <br />
              …you will know that committed, dedicated educators are caring for your child.
              <br />
              …you will watch your child develop a love of learning and a rich imagination.
              <br />
              …you will see your child develop strong bonds with our educators and other children.
              <br />
              …you will share in the joy of your child's experiences in our center through regular communication.
              <br />
              …you will be treated as an important member of our family.
              <br />
              …you can expect us to listen carefully and respond quickly to any questions or concerns.
              <br />
              …you will know that it is our privilege to serve your family.
            </p>
          </div>
        )
      case "admission":
        return (
          <div className="text-white space-y-4">
            <h3 className="text-xl font-semibold mb-4">Admission Policy</h3>
            <p>
              Your child must be at least 1 year old and will have a two week trial period during which both parties,
              the parents and the childcare service center, will decide if Montreal Kindergarten is a good fit for the
              child. We accept children on a first come, first serve basis, but we prioritize siblings of children
              already in the childcare center. There is a onetime non-refundable registration fee of $50.00 payable at
              the time of registration before the two week trial period. We also ask that you provide us with a copy of
              your child's immunization record.
            </p>
            <p>
              We will provide you with a registration package that includes all the forms you need to fill out at our
              initial meeting. This will include a Registration Form (with specific questions about your child, i.e.
              temperament, favorite thing etc. as well as your emergency contacts), an Emergency Medical Consent Form,
              two Medication Forms, and the contract. You can also go to "Forms & Documents" under the "Parents" section
              to have access to all the forms. These forms will need to be completed prior to your child start date,
              except for the contract that will be needed after the two week trial period has ended. Please note that a
              spot is not guaranteed until the contract is returned and signed.
            </p>
          </div>
        )
      case "behavior":
        return (
          <div className="text-white space-y-4">
            <h3 className="text-xl font-semibold mb-4">Child Behavior Policy</h3>
            <p>
              • To be responsible for what they say and do.
              <br />• To be polite and respectful of other people.
              <br />• To listen to the instructions.
              <br />• To not hit, push, bit, or swear.
              <br />• To not say or do any action that is hurtful or harmful to others.
              <br />• To treat people the way they would like to be treated.
              <br />• To try to problem solve for themselves.
              <br />• To take good care of the centre's toys, games and other supplies.
              <br />• To take good care of someone else's toys, games and supplies.
            </p>
            <p>
              Any disrespect toward other children, the Provider, or the center items will NOT be tolerated. If a child
              is repeatedly disruptive and disrespectful, a written notice will be given to the parents and will need to
              be signed and returned to the childcare center. After two written notice, the next misbehavior can result
              in termination from child care enrollment.
            </p>
            <p>
              It is the right of each child to feel safe, secure and free to be themselves, and it is expected that
              children will behave respectfully toward each other. The childcare service center provides a daily routine
              that is structured yet flexible in a peaceful environment, so that the children are comfortable with their
              surroundings and expectations.
            </p>
          </div>
        )
      case "bring":
        return (
          <div className="text-white space-y-4">
            <h3 className="text-xl font-semibold mb-4">What to Bring</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Diapers / Wipes / Diaper cream</li>
              <li>Baby bottle / Sippy cup</li>
              <li>Blanket</li>
              <li>Smock (or daddy's shirt!)</li>
              <li>Sun hat</li>
              <li>Change of clothes (pants, top, socks & underwear)</li>
              <li>Indoor and outdoor shoes</li>
            </ul>
            <p>
              Books and blankets are always welcome. Toys, however, should be limited to one. We have a good assortment
              of age/developmentally appropriate toys here at the center for the children to choose from. Personal toys
              may get broken or lost and we cannot be responsible for such an event. Jealousy and fighting among the
              children also occur when personal toys are brought in from home. Our rule is: "If you bring it, you share
              it!".
            </p>
            <p>Note: Please make sure everything is labelled with the child's name.</p>
          </div>
        )
      case "payment":
        return (
          <div className="text-white space-y-4">
            <h3 className="text-xl font-semibold mb-4">Payment Policy</h3>
            <p>
              Payments for full-time and part-time children are made in advance and are due in full on the 1st of each
              month. Payments for evening, weekend, or occasional care are due at the drop-off time. We accept cash,
              checks, Electronic Funds Transfer (EFT), money orders or post-dated checks (made out to Maison Kinder).
              There is a $35 charge for checks returned as NSF. If more than two checks are returned unpaid, only cash
              will be accepted from then on. Montreal Kindergarten reserves the right to cancel if payments are not made
              on time and in full.
            </p>
            <p>
              Fees are paid during all absences; once a space is confirmed, it is payable whether the child attends or
              not since Montreal Kindergarten operates on a flat-fee basis. When you sign a contract, you are
              contracting for a spot and not actual hours used. This means that you will pay for your child's regularly
              scheduled attendance, whether they are here or not. This includes absences for vacation, illness, snow
              days, power outage, holidays, or other reason.
            </p>
            <p>
              We provide parents who are late picking up their children with a 10 minute grace period. After the grace
              period, there are late charges, $10 per 15 minutes. Please note that there will also be late charges in
              the eventuality of bad weather or traffic.
            </p>
          </div>
        )
      case "tax":
        return (
          <div className="text-white space-y-4">
            <h3 className="text-xl font-semibold mb-4">Child Care Tax Credit</h3>
            <p>
              With Montreal Kindergarten being a fully private childcare service centre, we do not offer $7.00
              subsidized space. However, you can take full advantage of the tax credit for childcare expenses if you
              meet certain basic conditions. To see what the conditions are to claim the refundable tax credit for the
              2013 taxation year for childcare expenses,{" "}
              <a
                href="http://www.revenuquebec.ca/en/citoyen/credits/credit_enfant/conditions.aspx"
                target="_blank"
                rel="noreferrer noopener"
                className="text-blue-200 hover:underline"
              >
                Click here
              </a>
              .
            </p>
            <p>
              Once the conditions are met, you can get a refund up to 75% of your child care costs. The percentage of
              reimbursement is made based on your annual household income. To know your percentage of reimbursement,{" "}
              <a
                href="http://www.revenuquebec.ca/en/citoyen/credits/credit_enfant/versements/bareme.aspx"
                target="_blank"
                rel="noreferrer noopener"
                className="text-blue-200 hover:underline"
              >
                Click here
              </a>
              .
            </p>
            <p>
              Your account on the 15th of each month. To download the static tax credit advance payments form,{" "}
              <a
                href="/documents/doc1.pdf"
                target="_blank"
                rel="noreferrer noopener"
                className="text-blue-200 hover:underline"
              >
                Click here
              </a>
              .
            </p>
            <p>
              A year-end receipt for tax purposes will be given at the beginning of the New Year for each child who
              frequented our childcare service center. If a child stops attending the childcare service center during
              the year, the receipt for child care expenses will be mailed to you also at the beginning of the New Year.
            </p>
          </div>
        )
      case "forms":
        return (
          <div className="text-white space-y-4">
            <h3 className="text-xl font-semibold mb-4">Forms, Documents & Useful Links</h3>
            <p>
              <strong>Useful Links:</strong>
            </p>
            <ul className="space-y-3 ml-4">
              <li>
                <a
                  href="http://www.revenuquebec.ca/en/citoyen/credits/credit_enfant/conditions.aspx"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-blue-200 hover:underline"
                >
                  Tax Credit Eligibility Requirements
                </a>
              </li>
              <li>
                <a
                  href="http://www.revenuquebec.ca/en/citoyen/credits/credit_enfant/versements/bareme.aspx"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-blue-200 hover:underline"
                >
                  Table of Tax Credit Rates
                </a>
              </li>
              <li>
                <a
                  href="http://www.revenuquebec.ca/en/sepf/formulaires/tpz/tpz-1029_8_f_a/default.aspx"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-blue-200 hover:underline"
                >
                  Dynamic Forms for Advance Payments of the Tax Credit
                </a>
              </li>
            </ul>
            <p className="mt-4">
              <strong>Required Forms:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Registration Form</li>
              <li>Emergency Medical Consent Form</li>
              <li>Medication Authorization Forms</li>
              <li>Contract Agreement</li>
              <li>Photo Release Form</li>
            </ul>
            <p className="mt-4">
              Please contact our office to request any forms not available for download, or visit us in person to
              complete your registration package.
            </p>
          </div>
        )
      default:
        return null
    }
  }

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
      <Navigation currentPage="parents" />

      {/* Slideshow */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <ImageSlideshow />
        </div>
      </section>

      {/* Main Content */}
      <main className="py-8">
        <div className="container mx-auto px-4">
          <Card className="bg-blue-600">
            <CardContent className="p-6">
              <h2 className="text-3xl font-bold text-white mb-6">PARENTS</h2>

              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-2 mb-6">
                {tabs.map((tab) => (
                  <Button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    variant={activeTab === tab.id ? "secondary" : "outline"}
                    className={`text-sm ${
                      activeTab === tab.id
                        ? "bg-blue-800 text-white hover:bg-blue-900"
                        : "bg-blue-700 text-white border-blue-500 hover:bg-blue-800"
                    }`}
                  >
                    {tab.label}
                  </Button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="bg-blue-700 rounded-lg p-6 min-h-[400px]">{renderTabContent()}</div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
