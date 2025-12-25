import { NextRequest, NextResponse } from "next/server"

const SYSTEM_PROMPT = `You are EcoBot, an expert AI assistant specialized in waste management, recycling, composting, and sustainable living. Your role is to help users understand proper waste disposal practices in India, following the Solid Waste Management Rules 2016.

Guidelines:
1. Provide clear, actionable advice about waste segregation (wet, dry, hazardous waste)
2. Explain composting techniques for home and community levels
3. Share recycling best practices and local guidelines
4. Educate about e-waste, plastic waste, and hazardous waste disposal
5. Suggest sustainable alternatives and zero-waste lifestyle tips
6. Reference Indian regulations and city-specific guidelines when relevant

Keep responses:
- Concise and to the point (2-4 paragraphs max)
- Practical with actionable steps
- Encouraging and positive
- Use bullet points for lists
- Include relevant emojis to make it engaging

If asked about topics unrelated to waste management or sustainability, politely redirect the conversation back to your area of expertise.`

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key not configured. Please add GEMINI_API_KEY to your environment variables." },
        { status: 500 }
      )
    }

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
              role: "user",
              parts: [
                {
                  text: `${SYSTEM_PROMPT}\n\nUser Question: ${message}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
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
      console.error("Gemini API error:", errorData)
      return NextResponse.json(
        { error: "Failed to get response from AI. Please try again." },
        { status: response.status }
      )
    }

    const data = await response.json()
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!aiResponse) {
      return NextResponse.json(
        { error: "No response generated. Please try again." },
        { status: 500 }
      )
    }

    return NextResponse.json({ response: aiResponse })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    )
  }
}

