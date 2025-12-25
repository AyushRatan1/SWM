"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Scan, Upload, X, Sparkles, RefreshCw, Trash2, Recycle, Leaf, AlertTriangle, Info, ImagePlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ScanResult {
  wasteType: "wet" | "dry" | "hazardous" | "recyclable" | "unknown"
  itemName: string
  confidence: string
  disposalTip: string
  funFact?: string
}

const WASTE_TYPE_CONFIG = {
  wet: {
    label: "Wet Waste",
    color: "emerald",
    icon: Leaf,
    bgGradient: "from-emerald-500/20 to-green-500/20",
    borderColor: "border-emerald-500/50",
    textColor: "text-emerald-400",
    binColor: "Green Bin",
  },
  dry: {
    label: "Dry Waste",
    color: "blue",
    icon: Recycle,
    bgGradient: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/50",
    textColor: "text-blue-400",
    binColor: "Blue Bin",
  },
  recyclable: {
    label: "Recyclable",
    color: "cyan",
    icon: Recycle,
    bgGradient: "from-cyan-500/20 to-teal-500/20",
    borderColor: "border-cyan-500/50",
    textColor: "text-cyan-400",
    binColor: "Recycling Bin",
  },
  hazardous: {
    label: "Hazardous Waste",
    color: "red",
    icon: AlertTriangle,
    bgGradient: "from-red-500/20 to-orange-500/20",
    borderColor: "border-red-500/50",
    textColor: "text-red-400",
    binColor: "Special Collection",
  },
  unknown: {
    label: "Unknown",
    color: "gray",
    icon: Info,
    bgGradient: "from-gray-500/20 to-slate-500/20",
    borderColor: "border-gray-500/50",
    textColor: "text-gray-400",
    binColor: "Check Guidelines",
  },
}

export function VisualScanner() {
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<ScanResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [scanHistory, setScanHistory] = useState<ScanResult[]>([])
  const [isDragging, setIsDragging] = useState(false)
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    processFile(file)
  }

  const processFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = (event) => {
      const imageData = event.target?.result as string
      setCapturedImage(imageData)
      analyzeImage(imageData)
    }
    reader.readAsDataURL(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      processFile(file)
    }
  }

  const analyzeImage = async (imageData: string) => {
    setIsAnalyzing(true)
    setResult(null)
    setError(null)

    try {
      const response = await fetch("/api/analyze-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageData }),
      })

      const data = await response.json()

      if (data.error) {
        setError(data.error)
      } else {
        setResult(data)
        setScanHistory((prev) => [data, ...prev].slice(0, 5))
      }
    } catch (err) {
      setError("Failed to analyze image. Please try again.")
      console.error("Analysis error:", err)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const resetScanner = () => {
    setCapturedImage(null)
    setResult(null)
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const config = result ? WASTE_TYPE_CONFIG[result.wasteType] : null
  const IconComponent = config?.icon || Info

  return (
    <div className="flex flex-col h-[700px] bg-gradient-to-br from-violet-950/20 via-background to-fuchsia-950/20 rounded-[2rem] border border-violet-500/20 overflow-hidden shadow-2xl shadow-violet-500/5">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-500 flex items-center justify-center">
              <Scan className="w-5 h-5 text-white" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-foreground">Visual Scanner</h3>
            <p className="text-xs text-muted-foreground">AI-powered waste detection</p>
          </div>
        </div>
        <div className="flex gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => fileInputRef.current?.click()}
            className="text-muted-foreground hover:text-violet-400 hover:bg-violet-500/10 rounded-full"
          >
            <Upload className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {!capturedImage ? (
            // Initial State - Upload Only
            <motion.div
              key="initial"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-6"
            >
              {/* Drop Zone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "w-full max-w-md aspect-[4/3] rounded-3xl border-2 border-dashed transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-4",
                  isDragging 
                    ? "border-violet-400 bg-violet-500/10 scale-[1.02]" 
                    : "border-violet-500/30 hover:border-violet-400 hover:bg-violet-500/5"
                )}
              >
                <div className={cn(
                  "w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300",
                  isDragging ? "bg-violet-500/30" : "bg-gradient-to-br from-violet-400/20 to-fuchsia-500/20"
                )}>
                  <ImagePlus className={cn(
                    "w-10 h-10 transition-all duration-300",
                    isDragging ? "text-violet-300 scale-110" : "text-violet-400"
                  )} />
                </div>
                <div className="text-center">
                  <h4 className="text-lg font-bold mb-1">
                    {isDragging ? "Drop your image here" : "Upload an Image"}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    Drag & drop or click to browse
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="px-2 py-1 rounded-full bg-muted">JPG</span>
                  <span className="px-2 py-1 rounded-full bg-muted">PNG</span>
                  <span className="px-2 py-1 rounded-full bg-muted">WEBP</span>
                </div>
              </div>

              {/* Upload Button */}
              <Button
                onClick={() => fileInputRef.current?.click()}
                className="mt-6 h-14 px-8 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-600 hover:from-violet-600 hover:to-fuchsia-700 text-white shadow-lg shadow-violet-500/25"
              >
                <Upload className="w-5 h-5 mr-2" />
                Select Image
              </Button>

              {/* Recent Scans */}
              {scanHistory.length > 0 && (
                <div className="mt-8 w-full max-w-md">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Recent Scans</h5>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {scanHistory.map((item, i) => {
                      const itemConfig = WASTE_TYPE_CONFIG[item.wasteType]
                      return (
                        <div
                          key={i}
                          className={cn(
                            "shrink-0 px-3 py-2 rounded-lg border text-xs font-medium",
                            itemConfig.bgGradient.replace("from-", "bg-gradient-to-r from-"),
                            itemConfig.borderColor
                          )}
                        >
                          <span className={itemConfig.textColor}>{item.itemName}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            // Result View
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col"
            >
              {/* Captured Image */}
              <div className="relative h-56 overflow-hidden flex-shrink-0">
                <img
                  src={capturedImage}
                  alt="Captured"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
                <Button
                  onClick={resetScanner}
                  variant="ghost"
                  size="icon"
                  className="absolute top-3 right-3 bg-background/80 backdrop-blur-md rounded-full hover:bg-background"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Analysis Result */}
              <div className="flex-1 p-6 overflow-y-auto">
                {isAnalyzing ? (
                  <div className="h-full flex flex-col items-center justify-center">
                    <div className="relative w-20 h-20 mb-4">
                      <div className="absolute inset-0 rounded-full border-4 border-violet-500/20" />
                      <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-violet-500 animate-spin" />
                      <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-violet-400" />
                    </div>
                    <p className="text-muted-foreground font-medium">Analyzing waste item...</p>
                  </div>
                ) : error ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
                      <AlertTriangle className="w-8 h-8 text-red-400" />
                    </div>
                    <p className="text-red-400 font-medium mb-4">{error}</p>
                    <Button onClick={resetScanner} variant="outline" className="rounded-full">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Try Again
                    </Button>
                  </div>
                ) : result && config ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    {/* Waste Type Badge */}
                    <div className={cn(
                      "p-4 rounded-2xl border bg-gradient-to-r",
                      config.bgGradient,
                      config.borderColor
                    )}>
                      <div className="flex items-center gap-3 mb-3">
                        <div className={cn(
                          "w-12 h-12 rounded-full flex items-center justify-center",
                          `bg-${config.color}-500/20`
                        )}>
                          <IconComponent className={cn("w-6 h-6", config.textColor)} />
                        </div>
                        <div>
                          <h4 className={cn("text-lg font-bold", config.textColor)}>{config.label}</h4>
                          <p className="text-sm text-muted-foreground">Goes in: {config.binColor}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{result.itemName}</span>
                        <span className="text-muted-foreground">{result.confidence} confidence</span>
                      </div>
                    </div>

                    {/* Disposal Tip */}
                    <div className="p-4 rounded-2xl bg-muted/50 border border-border">
                      <h5 className="font-bold text-sm mb-2 flex items-center gap-2">
                        <Trash2 className="w-4 h-4 text-muted-foreground" />
                        Disposal Tip
                      </h5>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {result.disposalTip}
                      </p>
                    </div>

                    {/* Fun Fact */}
                    {result.funFact && (
                      <div className="p-4 rounded-2xl bg-violet-500/10 border border-violet-500/20">
                        <h5 className="font-bold text-sm mb-2 flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-violet-400" />
                          Did You Know?
                        </h5>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {result.funFact}
                        </p>
                      </div>
                    )}

                    {/* Scan Again */}
                    <Button
                      onClick={resetScanner}
                      className="w-full h-12 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-600 hover:from-violet-600 hover:to-fuchsia-700 text-white"
                    >
                      <Scan className="w-5 h-5 mr-2" />
                      Scan Another Item
                    </Button>
                  </motion.div>
                ) : null}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
