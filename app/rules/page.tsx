import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { RulesSection } from "@/components/rules-section"

export const metadata: Metadata = {
  title: "SWM Rules 2016 | EcoLearn India",
  description: "India's Solid Waste Management Rules 2016 simplified and explained for everyone.",
}

export default function RulesPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <div className="pt-20">
        <RulesSection />
      </div>
      <Footer />
    </main>
  )
}

