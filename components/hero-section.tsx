"use client"

import { motion } from "framer-motion"
import { Sparkles, Camera, ArrowRight, Leaf, Recycle, Zap, BookOpen, Gamepad2, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const FEATURES = [
  {
    href: "/learn",
    icon: Sparkles,
    title: "Learn with AI",
    description: "Ask any question about waste management and get instant, expert answers.",
    gradient: "from-emerald-500 to-teal-600",
    bgGradient: "from-emerald-500/10 to-teal-500/10",
    borderColor: "border-emerald-500/20",
  },
  {
    href: "/scan",
    icon: Camera,
    title: "Visual Scanner",
    description: "Point your camera at any item and AI will identify the correct disposal method.",
    gradient: "from-violet-500 to-fuchsia-600",
    bgGradient: "from-violet-500/10 to-fuchsia-500/10",
    borderColor: "border-violet-500/20",
  },
  {
    href: "/hub",
    icon: BookOpen,
    title: "Learning Hub",
    description: "Deep-dive into composting, recycling, and success stories from across India.",
    gradient: "from-blue-500 to-cyan-600",
    bgGradient: "from-blue-500/10 to-cyan-500/10",
    borderColor: "border-blue-500/20",
  },
  {
    href: "/play",
    icon: Gamepad2,
    title: "Play & Learn",
    description: "Test your knowledge with interactive games and build your segregation skills.",
    gradient: "from-amber-500 to-orange-600",
    bgGradient: "from-amber-500/10 to-orange-500/10",
    borderColor: "border-amber-500/20",
  },
  {
    href: "/rules",
    icon: FileText,
    title: "SWM Rules 2016",
    description: "Understand India's Solid Waste Management Rules simplified for everyone.",
    gradient: "from-rose-500 to-pink-600",
    bgGradient: "from-rose-500/10 to-pink-500/10",
    borderColor: "border-rose-500/20",
  },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-24 pb-12">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        
        {/* Floating Icons */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 text-emerald-500/20"
        >
          <Leaf className="w-24 h-24" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 text-teal-500/20"
        >
          <Recycle className="w-32 h-32" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 left-1/3 text-cyan-500/20"
        >
          <Zap className="w-20 h-20" />
        </motion.div>
      </div>

      <div className="relative z-10 text-center max-w-5xl">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4" />
          AI-Powered Waste Management Learning
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] mb-6"
        >
          <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
            Learn. Scan.
          </span>
          <br />
          <span className="text-foreground">Save the Planet.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Master waste management with AI-powered chat, visual scanning, and interactive games. 
          Built on India&apos;s SWM Rules 2016 for a cleaner, greener future.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button
            asChild
            size="lg"
            className="h-14 px-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-xl shadow-emerald-500/25 text-lg"
          >
            <Link href="/learn">
              <Sparkles className="w-5 h-5 mr-2" />
              Chat with AI
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-14 px-8 rounded-2xl border-2 border-violet-500/30 hover:bg-violet-500/10 text-lg"
          >
            <Link href="/scan">
              <Camera className="w-5 h-5 mr-2" />
              Scan Waste
            </Link>
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-3 gap-8 max-w-lg mx-auto mb-16"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              62M
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
              Tonnes/Year
            </div>
          </div>
          <div className="text-center border-x border-border">
            <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
              70%
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
              Dumped
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-cyan-600 to-blue-500 bg-clip-text text-transparent">
              31M
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
              In Landfills
            </div>
          </div>
        </motion.div>
      </div>

      {/* Feature Cards */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 w-full max-w-6xl mx-auto"
      >
        <h2 className="text-center text-2xl font-bold mb-8 text-muted-foreground">Explore Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              <Link
                href={feature.href}
                className={`group block p-6 rounded-2xl bg-gradient-to-br ${feature.bgGradient} border ${feature.borderColor} hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  {feature.description}
                </p>
                <div className="flex items-center text-sm font-medium text-emerald-600 group-hover:gap-2 transition-all">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
