import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { VisualScanner } from "@/components/visual-scanner"
import { Camera, Scan, Sparkles, Zap } from "lucide-react"

export const metadata: Metadata = {
  title: "Visual Scanner | EcoLearn India",
  description: "Point your camera at any waste item and AI will identify the correct disposal method instantly.",
}

export default function ScanPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      
      <section className="pt-28 pb-16 px-4 md:px-6 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-fuchsia-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-sm font-medium mb-6">
              <Camera className="w-4 h-4 text-violet-500" />
              <span className="text-violet-600">AI Vision</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Visual Scanner
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Point your camera at any waste item and our AI will instantly identify the correct bin and disposal method.
            </p>
          </div>

          {/* Scanner Component */}
          <VisualScanner />

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
            {[
              { icon: Camera, label: "Camera Scan", desc: "Use your device camera" },
              { icon: Scan, label: "Instant Detection", desc: "AI identifies items quickly" },
              { icon: Sparkles, label: "Disposal Tips", desc: "Get proper disposal guidance" },
            ].map((feature) => (
              <div
                key={feature.label}
                className="p-5 rounded-2xl bg-muted/30 border border-border/50 text-center hover:bg-muted/50 transition-colors"
              >
                <feature.icon className="w-8 h-8 mx-auto mb-3 text-violet-500" />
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

