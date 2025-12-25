import { NextRequest, NextResponse } from "next/server"

const ANALYSIS_PROMPT = `You are an expert waste classification AI. Analyze the image and identify the waste item(s) visible.

Respond ONLY with a valid JSON object in this exact format (no markdown, no code blocks, just pure JSON):
{
  "wasteType": "wet" | "dry" | "hazardous" | "recyclable",
  "itemName": "Name of the item identified",
  "confidence": "High" | "Medium" | "Low",
  "disposalTip": "Specific disposal instructions for this item (2-3 sentences)",
  "funFact": "An interesting environmental fact about this type of waste (1 sentence)"
}

Classification Guidelines:
- WET WASTE: Food scraps, vegetable peels, fruit waste, tea bags, coffee grounds, garden waste, flowers, leaves
- DRY WASTE: Paper, cardboard, plastic containers, glass bottles, metal cans, cloth, rubber, wood
- RECYCLABLE: Clean plastic bottles, aluminum cans, glass jars, paper/cardboard, metal containers
- HAZARDOUS: Batteries, electronics, light bulbs, paint, chemicals, medicines, sanitary waste, sharp objects

Important:
- If multiple items are visible, focus on the most prominent one
- If the image is unclear or doesn't show waste, set wasteType to "unknown" and explain in disposalTip
- Be specific about the item name
- Provide practical disposal tips relevant to Indian waste management practices`

export async function POST(request: NextRequest) {
  try {
    const { image } = await request.json()

    if (!image) {
      return NextResponse.json({ error: "Image is required" }, { status: 400 })
    }

    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key not configured. Please add GEMINI_API_KEY to your environment variables." },
        { status: 500 }
      )
    }

    // Extract base64 data from data URL
    const base64Match = image.match(/^data:image\/(.*?);base64,(.*)$/)
    if (!base64Match) {
      return NextResponse.json({ error: "Invalid image format" }, { status: 400 })
    }

    const mimeType = `image/${base64Match[1]}`
    const base64Data = base64Match[2]

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: ANALYSIS_PROMPT,
                },
                {
                  inlineData: {
                    mimeType: mimeType,
                    data: base64Data,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            topK: 32,
            topP: 0.95,
            maxOutputTokens: 512,
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE",
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_MEDIUM_AND_ABOVE",
            },
            {
              category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE",
            },
            {
              category: "HARM_CATEGORY_DANGEROUS_CONTENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE",
            },
          ],
        }),
      }
    )

    if (!response.ok) {
      const errorData = await response.json()
      console.error("Gemini Vision API error:", errorData)
      return NextResponse.json(
        { error: "Failed to analyze image. Please try again." },
        { status: response.status }
      )
    }

    const data = await response.json()
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!aiResponse) {
      return NextResponse.json(
        { error: "No analysis generated. Please try again with a clearer image." },
        { status: 500 }
      )
    }

    // Parse the JSON response
    try {
      // Clean the response - remove any markdown code blocks if present
      let cleanedResponse = aiResponse.trim()
      if (cleanedResponse.startsWith("```json")) {
        cleanedResponse = cleanedResponse.slice(7)
      } else if (cleanedResponse.startsWith("```")) {
        cleanedResponse = cleanedResponse.slice(3)
      }
      if (cleanedResponse.endsWith("```")) {
        cleanedResponse = cleanedResponse.slice(0, -3)
      }
      cleanedResponse = cleanedResponse.trim()

      const result = JSON.parse(cleanedResponse)
      
      // Validate the response structure
      if (!result.wasteType || !result.itemName || !result.disposalTip) {
        throw new Error("Invalid response structure")
      }

      // Normalize wasteType
      const validTypes = ["wet", "dry", "hazardous", "recyclable", "unknown"]
      if (!validTypes.includes(result.wasteType.toLowerCase())) {
        result.wasteType = "unknown"
      } else {
        result.wasteType = result.wasteType.toLowerCase()
      }

      return NextResponse.json(result)
    } catch (parseError) {
      console.error("Failed to parse AI response:", aiResponse)
      // Return a fallback response
      return NextResponse.json({
        wasteType: "unknown",
        itemName: "Unidentified Item",
        confidence: "Low",
        disposalTip: "Unable to clearly identify the item. Please try taking a clearer photo with better lighting, or consult your local waste management guidelines.",
        funFact: "Proper waste segregation can reduce landfill waste by up to 80%!",
      })
    }
  } catch (error) {
    console.error("Image analysis API error:", error)
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    )
  }
}

