import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SegregationGame } from "@/components/segregation-game"

export const metadata: Metadata = {
  title: "Play & Learn | EcoLearn India",
  description: "Test your waste segregation knowledge with interactive games and build your skills.",
}

export default function PlayPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <div className="pt-20">
        <SegregationGame />
      </div>
      <Footer />
    </main>
  )
}

