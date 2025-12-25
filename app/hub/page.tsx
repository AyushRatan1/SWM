import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { LearningHub } from "@/components/learning-hub"

export const metadata: Metadata = {
  title: "Learning Hub | EcoLearn India",
  description: "Deep-dive into waste management with curated guides, videos, and real-world case studies.",
}

export default function HubPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <div className="pt-20">
        <LearningHub />
      </div>
      <Footer />
    </main>
  )
}

