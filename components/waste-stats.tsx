"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export function WasteStats() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => (prev < 62 ? prev + 1 : 62))
    }, 50)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center p-8 bg-clay rounded-3xl border border-border"
      >
        <h3 className="text-5xl font-black text-earth-green mb-2">{count}M</h3>
        <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs">
          Tonnes of waste/year in India
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center p-8 bg-clay rounded-3xl border border-border"
      >
        <h3 className="text-5xl font-black text-earth-green mb-2">70%</h3>
        <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs">Collected waste is dumped</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center p-8 bg-clay rounded-3xl border border-border"
      >
        <h3 className="text-5xl font-black text-earth-green mb-2">31M</h3>
        <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs">
          Tonnes end up in landfills
        </p>
      </motion.div>
    </div>
  )
}
