"use client"

import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, Camera, MessageCircle, Scan } from "lucide-react"
import { AIChat } from "@/components/ai-chat"
import { VisualScanner } from "@/components/visual-scanner"

export function AILearningSection() {
  return (
    <section id="learn" className="py-24 px-4 md:px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 to-violet-500/10 border border-emerald-500/20 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span className="bg-gradient-to-r from-emerald-600 to-violet-600 bg-clip-text text-transparent">
              AI-Powered Learning
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Learn Your Way
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ask questions or scan items - our AI helps you master waste management in seconds
          </p>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="chat" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 h-14 p-1.5 rounded-2xl bg-muted/50 border border-border mb-8">
            <TabsTrigger
              value="chat"
              className="rounded-xl h-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat with AI
            </TabsTrigger>
            <TabsTrigger
              value="scan"
              id="scan"
              className="rounded-xl h-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500 data-[state=active]:to-fuchsia-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Scan className="w-4 h-4 mr-2" />
              Visual Scanner
            </TabsTrigger>
          </TabsList>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <TabsContent value="chat" className="mt-0">
              <AIChat />
            </TabsContent>
            <TabsContent value="scan" className="mt-0">
              <VisualScanner />
            </TabsContent>
          </motion.div>
        </Tabs>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
        >
          {[
            { icon: MessageCircle, label: "Ask Anything", desc: "About waste & recycling" },
            { icon: Camera, label: "Scan Items", desc: "Instant classification" },
            { icon: Sparkles, label: "Smart Tips", desc: "Personalized advice" },
            { icon: Scan, label: "Real-time", desc: "Instant results" },
          ].map((feature, i) => (
            <div
              key={feature.label}
              className="p-4 rounded-2xl bg-muted/30 border border-border/50 text-center hover:bg-muted/50 transition-colors"
            >
              <feature.icon className="w-6 h-6 mx-auto mb-2 text-emerald-500" />
              <div className="font-semibold text-sm">{feature.label}</div>
              <div className="text-xs text-muted-foreground">{feature.desc}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

