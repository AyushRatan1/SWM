import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AIChat } from "@/components/ai-chat"
import { Sparkles, MessageCircle, Lightbulb, Zap } from "lucide-react"

export const metadata: Metadata = {
  title: "Learn with AI | EcoLearn India",
  description: "Ask any question about waste management and get instant, expert answers from our AI assistant.",
}

export default function LearnPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      
      <section className="pt-28 pb-16 px-4 md:px-6 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-600">AI-Powered Learning</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Learn with AI
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Ask any question about waste management, recycling, composting, or sustainable living. Our AI expert is here to help!
            </p>
          </div>

          {/* Chat Component */}
          <AIChat />

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
            {[
              { icon: MessageCircle, label: "Ask Anything", desc: "Questions about waste & recycling" },
              { icon: Lightbulb, label: "Smart Tips", desc: "Get personalized advice" },
              { icon: Zap, label: "Instant Answers", desc: "Real-time AI responses" },
            ].map((feature) => (
              <div
                key={feature.label}
                className="p-5 rounded-2xl bg-muted/30 border border-border/50 text-center hover:bg-muted/50 transition-colors"
              >
                <feature.icon className="w-8 h-8 mx-auto mb-3 text-emerald-500" />
                <div className="font-semibold mb-1">{feature.label}</div>
                <div className="text-sm text-muted-foreground">{feature.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

