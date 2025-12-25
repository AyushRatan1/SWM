"use client"

import { motion } from "framer-motion"
import { 
  Leaf, Recycle, Lightbulb, ArrowRight, BookOpen, Video, FileText, 
  Droplets, Package, AlertTriangle, Cpu, Syringe, Home, Users, 
  CheckCircle2, Factory, MapPin 
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const wasteTypes = [
  {
    id: "wet",
    name: "Wet Waste",
    icon: Droplets,
    color: "emerald",
    bgColor: "bg-emerald-500",
    items: ["Kitchen scraps", "Fruit & vegetable peels", "Food leftovers", "Tea bags & coffee grounds", "Garden waste", "Flowers"],
    disposal: "Green bin — Composted into organic manure",
    tip: "Drain excess liquid before disposing"
  },
  {
    id: "dry",
    name: "Dry Waste",
    icon: Package,
    color: "blue",
    bgColor: "bg-blue-500",
    items: ["Paper & cardboard", "Plastic bottles & containers", "Metal cans", "Glass bottles", "Cloth & textiles", "Rubber"],
    disposal: "Blue bin — Sent to recycling facilities",
    tip: "Rinse containers before disposal"
  },
  {
    id: "hazardous",
    name: "Hazardous Waste",
    icon: AlertTriangle,
    color: "red",
    bgColor: "bg-red-500",
    items: ["Batteries", "Paints & chemicals", "Pesticides", "Light bulbs", "Expired medicines", "Aerosol cans"],
    disposal: "Red bin — Special collection by authorized agencies",
    tip: "Never mix with regular waste"
  },
  {
    id: "ewaste",
    name: "E-Waste",
    icon: Cpu,
    color: "amber",
    bgColor: "bg-amber-600",
    items: ["Mobile phones", "Computers & laptops", "TVs & monitors", "Printers", "Cables & chargers", "Small appliances"],
    disposal: "Return to authorized collection centers or PROs",
    tip: "Delete personal data before disposal"
  },
  {
    id: "biomedical",
    name: "Biomedical Waste",
    icon: Syringe,
    color: "rose",
    bgColor: "bg-rose-500",
    items: ["Used syringes", "Bandages", "Gloves", "Cotton swabs", "Sanitary waste", "Diapers"],
    disposal: "Yellow/Red bags — Handled by healthcare waste collectors",
    tip: "Wrap securely in paper before disposal"
  }
]

const segregationSteps = [
  { step: 1, title: "Set Up Bins", description: "Keep at least 3 bins at home: Green (wet), Blue (dry), Red (hazardous)" },
  { step: 2, title: "Identify Waste Type", description: "Before throwing, identify if it's wet, dry, or hazardous" },
  { step: 3, title: "Clean & Dry", description: "Rinse containers, dry wet recyclables to prevent contamination" },
  { step: 4, title: "Separate Daily", description: "Make segregation a daily habit — it takes less than a minute" },
  { step: 5, title: "Hand Over Separately", description: "Give segregated waste to collectors in separate bags" },
]

const compostingMethods = [
  {
    name: "Pot Composting",
    type: "Home",
    difficulty: "Easy",
    space: "Balcony/Terrace",
    time: "30-45 days",
    description: "Use terracotta pots with holes, layer brown and green waste alternately",
    icon: Home
  },
  {
    name: "Vermicomposting",
    type: "Home",
    difficulty: "Medium",
    space: "Any shaded area",
    time: "2-3 months",
    description: "Use earthworms to convert kitchen waste into nutrient-rich compost",
    icon: Leaf
  },
  {
    name: "Tumbler Composting",
    type: "Home",
    difficulty: "Easy",
    space: "Garden/Terrace",
    time: "3-4 weeks",
    description: "Rotating drum system that speeds up decomposition",
    icon: Recycle
  },
  {
    name: "Community Pit Composting",
    type: "Community",
    difficulty: "Medium",
    space: "Community garden",
    time: "2-3 months",
    description: "Large-scale composting for apartments and societies",
    icon: Users
  },
  {
    name: "Biogas Plants",
    type: "Community",
    difficulty: "Complex",
    space: "Dedicated area",
    time: "Continuous",
    description: "Converts wet waste to cooking gas and organic slurry",
    icon: Factory
  }
]

const successStories = [
  {
    city: "Indore",
    state: "Madhya Pradesh",
    achievement: "Cleanest City 6 times",
    description: "100% door-to-door collection, zero landfill, fully operational composting plants",
    highlight: "First garbage-free city in India"
  },
  {
    city: "Surat",
    state: "Gujarat",
    achievement: "From plague-hit to cleanest",
    description: "Complete transformation after 1994 plague, now a model for urban cleanliness",
    highlight: "99% waste collection efficiency"
  },
  {
    city: "Mysuru",
    state: "Karnataka",
    achievement: "Heritage city, clean living",
    description: "Integrated waste management with composting and recycling",
    highlight: "Citizens actively participate"
  },
  {
    city: "Alappuzha",
    state: "Kerala",
    achievement: "Zero-waste model",
    description: "Decentralized waste management, home composting, zero landfill policy",
    highlight: "Community-driven initiative"
  }
]

export function LearningHub() {
  return (
    <section className="py-24 px-4 md:px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4 text-blue-500" />
            <span className="text-blue-600">Knowledge Center</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Learning Hub
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Master waste management through visual guides, step-by-step tutorials, and learn from cities leading the change.
          </p>
        </motion.div>

        {/* Waste Types Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-center mb-8">Types of Waste</h3>
          
          <Tabs defaultValue="wet" className="w-full">
            <TabsList className="flex flex-wrap justify-center h-auto gap-2 bg-transparent mb-8">
              {wasteTypes.map((type) => (
                <TabsTrigger
                  key={type.id}
                  value={type.id}
                  className={cn(
                    "px-4 py-2.5 rounded-full data-[state=active]:text-white transition-all",
                    `data-[state=active]:${type.bgColor}`
                  )}
                >
                  <type.icon className="h-4 w-4 mr-2" />
                  {type.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {wasteTypes.map((type) => (
              <TabsContent key={type.id} value={type.id}>
                <Card className="max-w-4xl mx-auto overflow-hidden border-0 shadow-xl">
                  <CardHeader className={cn(type.bgColor, "text-white")}>
                    <div className="flex items-center gap-4">
                      <type.icon className="h-12 w-12" />
                      <div>
                        <CardTitle className="text-2xl text-white">{type.name}</CardTitle>
                        <CardDescription className="text-white/80">
                          {type.disposal}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold mb-4">Common Examples:</h4>
                        <ul className="space-y-2">
                          {type.items.map((item, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <ArrowRight className="h-4 w-4 text-primary" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className={cn("rounded-xl p-6", `bg-${type.color}-500/10`)}>
                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                          <Leaf className="h-5 w-5 text-emerald-500" />
                          Pro Tip
                        </h4>
                        <p className="text-muted-foreground">{type.tip}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>

        {/* Segregation Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 py-16 px-6 bg-muted/30 rounded-[2rem]"
        >
          <h3 className="text-2xl font-bold text-center mb-4">Segregation at Source</h3>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Follow these simple steps to make waste segregation a daily habit.
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />
              
              <div className="space-y-8">
                {segregationSteps.map((item, i) => (
                  <div key={item.step} className={`flex items-start gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <Card className="inline-block text-left shadow-lg border-0">
                        <CardContent className="p-6">
                          <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
                          <p className="text-muted-foreground">{item.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="relative z-10 flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center font-bold text-xl shadow-lg">
                        {item.step}
                      </div>
                    </div>
                    <div className="flex-1 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Composting Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-center mb-4">Composting Methods</h3>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Turn your kitchen waste into valuable organic manure.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {compostingMethods.map((method, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="group h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                        <method.icon className="h-6 w-6 text-emerald-600 group-hover:text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">{method.name}</h4>
                        <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                          {method.type}
                        </span>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{method.description}</p>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="bg-muted rounded-lg p-2 text-center">
                        <p className="text-muted-foreground">Difficulty</p>
                        <p className="font-semibold">{method.difficulty}</p>
                      </div>
                      <div className="bg-muted rounded-lg p-2 text-center">
                        <p className="text-muted-foreground">Space</p>
                        <p className="font-semibold text-[10px]">{method.space}</p>
                      </div>
                      <div className="bg-muted rounded-lg p-2 text-center">
                        <p className="text-muted-foreground">Time</p>
                        <p className="font-semibold text-[10px]">{method.time}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Success Stories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-16 px-6 bg-forest rounded-[2rem]"
        >
          <h3 className="text-2xl font-bold text-center mb-4 text-clay">Indian Success Stories</h3>
          <p className="text-clay/70 text-center max-w-2xl mx-auto mb-12">
            Learn from cities that have transformed their waste management systems.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {successStories.map((story, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-clay">{story.city}</h4>
                    <p className="text-clay/70 text-sm">{story.state}</p>
                  </div>
                </div>
                <p className="text-clay/80 mb-4">{story.description}</p>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">{story.highlight}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
