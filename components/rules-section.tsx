"use client"

import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { 
  Users, Building2, AlertTriangle, Truck, Factory, FileText, Scale, 
  Landmark, CheckCircle2, XCircle, Recycle, Trash2, Leaf 
} from "lucide-react"

const citizenDos = [
  "Segregate waste at source into wet, dry, and hazardous categories",
  "Store waste in separate bins and hand over to authorized collectors",
  "Pay user fees for waste collection as prescribed",
  "Compost kitchen waste at home if possible",
  "Wrap sanitary waste properly before disposal",
]

const citizenDonts = [
  "Don't mix different types of waste",
  "Don't throw waste in open areas, drains, or water bodies",
  "Don't burn waste in open spaces",
  "Don't litter public places",
  "Don't hand over waste to unauthorized collectors",
]

const bulkGeneratorRules = [
  "Must segregate waste into categories at source",
  "Required to set up composting facility if generating >100 kg/day",
  "Must ensure wet waste is processed on-site or through authorized agency",
  "Annual waste audits mandatory",
  "Must obtain authorization from local authority",
]

const ulbResponsibilities = [
  "Door-to-door collection of segregated waste",
  "Establish Material Recovery Facilities (MRFs)",
  "Set up processing and disposal facilities",
  "Create public awareness programs",
  "Levy and collect user fees",
  "Issue notices for non-compliance",
]

const penalties = [
  { offense: "Littering in public places", fine: "₹100 - ₹500" },
  { offense: "Non-segregation of waste", fine: "₹200 - ₹500" },
  { offense: "Burning waste openly", fine: "₹5,000 - ₹25,000" },
  { offense: "Throwing waste in water bodies", fine: "₹10,000 - ₹50,000" },
  { offense: "Bulk generator non-compliance", fine: "₹10,000 - ₹5,00,000" },
]

const faqs = [
  {
    question: "What is meant by segregation at source?",
    answer: "Segregation at source means separating waste into different categories (wet, dry, hazardous) at the point of generation itself — typically your home or office — before handing it over for collection."
  },
  {
    question: "Who has to pay for waste collection?",
    answer: "Under the 'Polluter Pays' principle, all waste generators (households, businesses, institutions) must pay user fees to the local body for waste collection and processing services."
  },
  {
    question: "Can I be fined for not segregating waste?",
    answer: "Yes. Many urban local bodies have implemented spot fines for non-segregation. Additionally, waste collectors may refuse to collect mixed waste."
  },
  {
    question: "What happens to the waste after collection?",
    answer: "Properly segregated waste is sent to Material Recovery Facilities (MRFs) where recyclables are sorted and sold. Wet waste goes to composting units, and only non-recyclable residual waste goes to scientific landfills."
  },
  {
    question: "What are Extended Producer Responsibility (EPR) rules?",
    answer: "EPR mandates that producers, importers, and brand owners of packaging materials take responsibility for collection and recycling of their products after consumer use. This includes plastic packaging, e-waste, batteries, and tyres."
  }
]

export function RulesSection() {
  return (
    <section className="py-24 px-4 md:px-6 relative overflow-hidden">
      {/* Hero Section */}
      <div className="bg-forest rounded-[2rem] py-16 px-6 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-medium mb-6">
              <FileText className="w-4 h-4 text-emerald-400" />
              <span className="text-clay">Government of India</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4 text-clay">
              Solid Waste Management Rules, 2016
            </h1>
            <p className="text-clay/80 text-lg max-w-2xl mx-auto">
              Notified by the Ministry of Environment, Forest and Climate Change (MoEFCC), 
              these rules provide a comprehensive framework for managing solid waste in India.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Key Objectives */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto mb-16"
      >
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { icon: Recycle, text: "Waste Minimization at Source" },
            { icon: Trash2, text: "Scientific Waste Processing" },
            { icon: Leaf, text: "Environmental Protection" },
            { icon: Scale, text: "Polluter Pays Principle" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border"
            >
              <item.icon className="h-6 w-6 text-emerald-500 flex-shrink-0" />
              <span className="font-medium text-sm">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Responsibilities Section */}
      <div className="max-w-6xl mx-auto mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-12"
        >
          Who is Responsible?
        </motion.h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Citizens */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden border-0 shadow-xl h-full">
              <CardHeader className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                <div className="flex items-center gap-3">
                  <Users className="h-8 w-8" />
                  <CardTitle className="text-white">Every Citizen</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-emerald-600 flex items-center gap-2 mb-3">
                      <CheckCircle2 className="h-5 w-5" /> Do&apos;s
                    </h4>
                    <ul className="space-y-2">
                      {citizenDos.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-600 flex items-center gap-2 mb-3">
                      <XCircle className="h-5 w-5" /> Don&apos;ts
                    </h4>
                    <ul className="space-y-2">
                      {citizenDonts.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Bulk Generators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Card className="overflow-hidden border-0 shadow-xl h-full">
              <CardHeader className="bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                <div className="flex items-center gap-3">
                  <Building2 className="h-8 w-8" />
                  <div>
                    <CardTitle className="text-white">Bulk Waste Generators</CardTitle>
                    <CardDescription className="text-white/80">Hotels, Malls, RWAs, Offices</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {bulkGeneratorRules.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <div className="h-5 w-5 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-amber-600">{i + 1}</span>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 p-4 bg-amber-500/10 rounded-lg border border-amber-500/20">
                  <p className="text-sm">
                    <strong>Who qualifies?</strong> Any establishment generating more than 100 kg of waste per day, 
                    including gated communities with 100+ households.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Urban Local Bodies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="overflow-hidden border-0 shadow-xl h-full">
              <CardHeader className="bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                <div className="flex items-center gap-3">
                  <Landmark className="h-8 w-8" />
                  <div>
                    <CardTitle className="text-white">Urban Local Bodies</CardTitle>
                    <CardDescription className="text-white/80">Municipalities & Corporations</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {ulbResponsibilities.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <div className="h-5 w-5 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-blue-600">{i + 1}</span>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Penalties Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto mb-16 py-12 px-6 bg-red-500/5 border border-red-500/20 rounded-[2rem]"
      >
        <div className="flex items-center gap-3 justify-center mb-8">
          <AlertTriangle className="h-8 w-8 text-red-500" />
          <h2 className="text-3xl font-bold">Penalties & Fines</h2>
        </div>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-8">
          Non-compliance with SWM Rules attracts penalties. Local bodies have the authority to levy spot fines.
        </p>

        <Card className="overflow-hidden border-0 shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-red-500/10">
                  <th className="text-left p-4 font-semibold">Offense</th>
                  <th className="text-right p-4 font-semibold">Approximate Fine</th>
                </tr>
              </thead>
              <tbody>
                {penalties.map((item, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="p-4">{item.offense}</td>
                    <td className="p-4 text-right font-semibold text-red-600">{item.fine}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <p className="text-sm text-muted-foreground mt-4 text-center">
          * Actual fines may vary by state and municipality. Some states have higher penalties.
        </p>
      </motion.div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto mb-16"
      >
        <h2 className="text-3xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-card border rounded-xl px-6 shadow-sm"
            >
              <AccordionTrigger className="hover:no-underline text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { value: "2016", label: "Year Enacted" },
          { value: "4,041", label: "ULBs Covered" },
          { value: "100%", label: "Collection Target" },
          { value: "80%", label: "Processing Target" },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="text-center p-6 rounded-2xl bg-muted/50 border border-border"
          >
            <div className="text-3xl font-black bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent mb-1">
              {stat.value}
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
