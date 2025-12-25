"use client"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Apple, Newspaper, Battery, Milk, Coffee, Lightbulb, Smartphone, Banana, Package, 
  Trophy, RotateCcw, Star, Zap, Brain, Calculator, CheckCircle2, XCircle, 
  ArrowRight, RefreshCcw
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

// Quiz Component
function QuizGame() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)

  const questions = [
    { question: "Which bin should kitchen waste go into?", options: ["Blue (Dry)", "Green (Wet)", "Red (Hazardous)", "Black (Reject)"], correct: 1, explanation: "Kitchen waste is organic/wet waste and should go in the green bin for composting." },
    { question: "What is the penalty for open burning of waste in India?", options: ["₹100", "₹500", "₹5,000 - ₹25,000", "No penalty"], correct: 2, explanation: "Open burning of waste attracts a fine of ₹5,000 to ₹25,000 under SWM Rules." },
    { question: "Who is responsible for waste segregation at source?", options: ["Municipality only", "Waste collectors", "Every waste generator", "NGOs"], correct: 2, explanation: "Under SWM Rules 2016, every waste generator (citizen, business) must segregate waste at source." },
    { question: "What percentage of India's waste is currently recycled?", options: ["80%", "60%", "30%", "10%"], correct: 2, explanation: "Only about 30% of India's waste is recycled, but with proper segregation, we can reach 80%+." },
    { question: "Which city has been India's cleanest city multiple times?", options: ["Mumbai", "Delhi", "Indore", "Bangalore"], correct: 2, explanation: "Indore has won the 'Cleanest City' title 6 times with 100% door-to-door collection." },
    { question: "What should you do with e-waste?", options: ["Throw in dry waste", "Burn it", "Return to authorized collectors", "Bury it"], correct: 2, explanation: "E-waste contains hazardous materials and must be returned to authorized collectors or PROs." },
  ]

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
    if (answerIndex === questions[currentQuestion].correct) setScore(score + 1)
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
    } else {
      setShowResult(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setScore(0)
    setShowResult(false)
    setSelectedAnswer(null)
  }

  if (showResult) {
    const percentage = (score / questions.length) * 100
    return (
      <div className="text-center py-8">
        <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
          <Trophy className="h-12 w-12 text-emerald-500" />
        </div>
        <h3 className="text-3xl font-bold mb-2">Quiz Complete!</h3>
        <p className="text-4xl font-black text-emerald-500 mb-2">{score}/{questions.length}</p>
        <p className="text-muted-foreground mb-6">
          {percentage >= 80 ? "Excellent! You're a waste management expert!" : percentage >= 60 ? "Good job! Keep learning!" : "Keep practicing! Every step counts."}
        </p>
        <Button onClick={resetQuiz} className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600">
          <RefreshCcw className="h-4 w-4 mr-2" /> Try Again
        </Button>
      </div>
    )
  }

  const q = questions[currentQuestion]

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm text-muted-foreground">Question {currentQuestion + 1}/{questions.length}</span>
        <span className="text-sm font-semibold text-emerald-600">Score: {score}</span>
      </div>
      <h3 className="text-xl font-semibold mb-6">{q.question}</h3>
      <div className="space-y-3 mb-6">
        {q.options.map((option, i) => (
          <button
            key={i}
            onClick={() => selectedAnswer === null && handleAnswer(i)}
            disabled={selectedAnswer !== null}
            className={cn(
              "w-full text-left p-4 rounded-xl border-2 transition-all duration-300",
              selectedAnswer === null && "hover:border-emerald-500 hover:bg-emerald-500/5 cursor-pointer",
              selectedAnswer === i && i === q.correct && "border-emerald-500 bg-emerald-500/10",
              selectedAnswer === i && i !== q.correct && "border-red-500 bg-red-500/10",
              selectedAnswer !== null && i === q.correct && "border-emerald-500 bg-emerald-500/10",
              selectedAnswer !== null && selectedAnswer !== i && i !== q.correct && "opacity-50"
            )}
          >
            <div className="flex items-center gap-3">
              {selectedAnswer !== null && i === q.correct && <CheckCircle2 className="h-5 w-5 text-emerald-500" />}
              {selectedAnswer === i && i !== q.correct && <XCircle className="h-5 w-5 text-red-500" />}
              {(selectedAnswer === null || (selectedAnswer !== i && i !== q.correct)) && (
                <span className="w-6 h-6 rounded-full border-2 border-border flex items-center justify-center text-xs font-medium">
                  {String.fromCharCode(65 + i)}
                </span>
              )}
              {option}
            </div>
          </button>
        ))}
      </div>
      {selectedAnswer !== null && (
        <>
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 mb-6">
            <p className="text-sm"><strong>💡 Explanation:</strong> {q.explanation}</p>
          </div>
          <Button onClick={nextQuestion} className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600">
            {currentQuestion < questions.length - 1 ? "Next Question" : "See Results"} <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </>
      )}
    </div>
  )
}

// Segregation Game
function SegregationGameComponent() {
  const [score, setScore] = useState(0)
  const [currentItem, setCurrentItem] = useState(0)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState<"success" | "error" | "">("")

  const wasteItems = [
    { name: "Banana Peel", correctBin: "wet", emoji: "🍌" },
    { name: "Plastic Bottle", correctBin: "dry", emoji: "🧴" },
    { name: "Old Battery", correctBin: "hazardous", emoji: "🔋" },
    { name: "Vegetable Scraps", correctBin: "wet", emoji: "🥕" },
    { name: "Newspaper", correctBin: "dry", emoji: "📰" },
    { name: "Light Bulb", correctBin: "hazardous", emoji: "💡" },
    { name: "Tea Bags", correctBin: "wet", emoji: "🍵" },
    { name: "Glass Jar", correctBin: "dry", emoji: "🫙" },
  ]

  const bins = [
    { id: "wet", name: "Wet Waste", color: "from-emerald-500 to-green-600", emoji: "🟢" },
    { id: "dry", name: "Dry Waste", color: "from-blue-500 to-cyan-600", emoji: "🔵" },
    { id: "hazardous", name: "Hazardous", color: "from-red-500 to-orange-600", emoji: "🔴" },
  ]

  const handleDrop = useCallback((binId: string) => {
    const item = wasteItems[currentItem]
    if (item.correctBin === binId) {
      setScore(s => s + 1)
      setMessage("✓ Correct!")
      setMessageType("success")
    } else {
      setMessage(`✗ Should go in ${bins.find(b => b.id === item.correctBin)?.name}`)
      setMessageType("error")
    }
    setTimeout(() => {
      setMessage("")
      setMessageType("")
      if (currentItem < wasteItems.length - 1) setCurrentItem(c => c + 1)
    }, 1200)
  }, [currentItem])

  const resetGame = () => {
    setScore(0)
    setCurrentItem(0)
  }

  if (currentItem >= wasteItems.length) {
    return (
      <div className="text-center py-8">
        <div className="w-24 h-24 rounded-full bg-amber-500/20 flex items-center justify-center mx-auto mb-6">
          <Trophy className="h-12 w-12 text-amber-500" />
        </div>
        <h3 className="text-3xl font-bold mb-2">Game Complete!</h3>
        <p className="text-4xl font-black text-amber-500 mb-2">{score}/{wasteItems.length}</p>
        <p className="text-muted-foreground mb-6">
          {score === wasteItems.length ? "Perfect! You're a segregation master!" : score >= 6 ? "Great job!" : "Keep practicing!"}
        </p>
        <Button onClick={resetGame} className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-600">
          <RefreshCcw className="h-4 w-4 mr-2" /> Play Again
        </Button>
      </div>
    )
  }

  const item = wasteItems[currentItem]

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm text-muted-foreground">Item {currentItem + 1}/{wasteItems.length}</span>
        <span className="text-sm font-semibold text-amber-600">Score: {score}</span>
      </div>

      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={cn(
              "text-center py-2 px-4 rounded-full text-sm font-bold mb-4",
              messageType === "success" ? "bg-emerald-500/20 text-emerald-600" : "bg-red-500/20 text-red-600"
            )}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        key={currentItem}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-8 p-8 bg-muted/50 border-2 border-dashed border-border rounded-2xl text-center"
      >
        <span className="text-7xl mb-4 block">{item.emoji}</span>
        <h3 className="text-xl font-semibold">{item.name}</h3>
        <p className="text-sm text-muted-foreground">Tap the correct bin</p>
      </motion.div>

      <div className="grid grid-cols-3 gap-4">
        {bins.map((bin) => (
          <button
            key={bin.id}
            onClick={() => handleDrop(bin.id)}
            className={cn(
              "p-4 rounded-2xl border-2 text-center transition-all duration-300 hover:scale-105",
              `bg-gradient-to-br ${bin.color} text-white`
            )}
          >
            <span className="text-3xl mb-2 block">{bin.emoji}</span>
            <p className="font-semibold text-sm">{bin.name}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

// Footprint Calculator
function FootprintCalculator() {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [showResult, setShowResult] = useState(false)

  const questions = [
    { id: "household", question: "Number of people in your household?", options: ["1-2", "3-4", "5-6", "7+"], values: [0.4, 0.8, 1.2, 1.6] },
    { id: "segregation", question: "Do you segregate waste at home?", options: ["Always", "Sometimes", "Rarely", "Never"], values: [0, 0.2, 0.4, 0.6] },
    { id: "composting", question: "Do you compost kitchen waste?", options: ["Yes", "Sometimes", "Planning to", "No"], values: [0, 0.15, 0.25, 0.3] },
    { id: "plastic", question: "How often do you use single-use plastic?", options: ["Never", "Rarely", "Sometimes", "Often"], values: [0, 0.1, 0.25, 0.4] },
  ]

  const handleAnswer = (questionId: string, valueIndex: number) => {
    setAnswers({ ...answers, [questionId]: questions.find(q => q.id === questionId)?.values[valueIndex] || 0 })
  }

  const calculateFootprint = () => Object.values(answers).reduce((sum, val) => sum + val, 0)
  const allAnswered = Object.keys(answers).length === questions.length

  if (showResult) {
    const footprint = calculateFootprint()
    const yearlyKg = footprint * 365
    let rating = footprint < 0.5 ? "Excellent" : footprint < 1 ? "Good" : footprint < 1.5 ? "Average" : "Needs Improvement"
    let color = footprint < 0.5 ? "text-emerald-500" : footprint < 1 ? "text-blue-500" : footprint < 1.5 ? "text-amber-500" : "text-red-500"

    return (
      <div className="text-center py-8">
        <h3 className="text-2xl font-bold mb-6">Your Waste Footprint</h3>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-muted rounded-xl p-4">
            <p className="text-3xl font-bold text-emerald-500">{footprint.toFixed(1)} kg</p>
            <p className="text-sm text-muted-foreground">Daily estimate</p>
          </div>
          <div className="bg-muted rounded-xl p-4">
            <p className="text-3xl font-bold text-emerald-500">{yearlyKg.toFixed(0)} kg</p>
            <p className="text-sm text-muted-foreground">Yearly estimate</p>
          </div>
        </div>
        <div className={cn("text-xl font-semibold mb-6", color)}>Rating: {rating}</div>
        <Button onClick={() => { setShowResult(false); setAnswers({}) }} className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600">
          <RefreshCcw className="h-4 w-4 mr-2" /> Calculate Again
        </Button>
      </div>
    )
  }

  return (
    <div>
      <div className="space-y-6">
        {questions.map((q, qi) => (
          <div key={q.id}>
            <p className="font-medium mb-3">{qi + 1}. {q.question}</p>
            <div className="grid grid-cols-2 gap-2">
              {q.options.map((option, oi) => (
                <button
                  key={oi}
                  onClick={() => handleAnswer(q.id, oi)}
                  className={cn(
                    "p-3 rounded-lg border-2 text-sm transition-all",
                    answers[q.id] === q.values[oi] ? "border-emerald-500 bg-emerald-500/10 text-emerald-600" : "border-border hover:border-emerald-500/50"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Button className="w-full mt-8 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600" disabled={!allAnswered} onClick={() => setShowResult(true)}>
        Calculate My Footprint <ArrowRight className="h-4 w-4 ml-2" />
      </Button>
    </div>
  )
}

// Main Component
export function SegregationGame() {
  const [activeTab, setActiveTab] = useState("quiz")

  return (
    <section className="py-24 px-4 md:px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/5 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-sm font-medium mb-6">
            <Zap className="w-4 h-4 text-amber-500" />
            <span className="text-amber-600">Interactive Learning</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">Play & Learn</h2>
          <p className="text-muted-foreground text-lg">Test your knowledge with fun quizzes, games, and interactive tools!</p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="flex flex-wrap justify-center h-auto gap-1 bg-muted/50 p-1.5 rounded-2xl mb-8 border border-border/50">
            <TabsTrigger 
              value="quiz" 
              className="data-[state=active]:bg-emerald-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-emerald-500/25 px-5 py-2.5 rounded-xl transition-all duration-300 ease-out"
            >
              <Brain className="h-4 w-4 mr-2" /> Quick Quiz
            </TabsTrigger>
            <TabsTrigger 
              value="game" 
              className="data-[state=active]:bg-amber-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-amber-500/25 px-5 py-2.5 rounded-xl transition-all duration-300 ease-out"
            >
              <Star className="h-4 w-4 mr-2" /> Segregation Game
            </TabsTrigger>
            <TabsTrigger 
              value="calculator" 
              className="data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-blue-500/25 px-5 py-2.5 rounded-xl transition-all duration-300 ease-out"
            >
              <Calculator className="h-4 w-4 mr-2" /> Footprint Calculator
            </TabsTrigger>
          </TabsList>

          <Card className="border-0 shadow-2xl overflow-hidden">
            <div className="relative">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {activeTab === "quiz" && (
                  <>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2"><Brain className="h-6 w-6 text-emerald-500" /> Waste Management Quiz</CardTitle>
                      <CardDescription>Test your knowledge about waste management rules and practices</CardDescription>
                    </CardHeader>
                    <CardContent><QuizGame /></CardContent>
                  </>
                )}

                {activeTab === "game" && (
                  <>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2"><Star className="h-6 w-6 text-amber-500" /> Waste Segregation Game</CardTitle>
                      <CardDescription>Sort items into the correct waste bin</CardDescription>
                    </CardHeader>
                    <CardContent><SegregationGameComponent /></CardContent>
                  </>
                )}

                {activeTab === "calculator" && (
                  <>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2"><Calculator className="h-6 w-6 text-blue-500" /> Waste Footprint Calculator</CardTitle>
                      <CardDescription>Estimate your daily waste generation and get tips to reduce</CardDescription>
                    </CardHeader>
                    <CardContent><FootprintCalculator /></CardContent>
                  </>
                )}
              </motion.div>
            </div>
          </Card>
        </Tabs>
      </div>
    </section>
  )
}
