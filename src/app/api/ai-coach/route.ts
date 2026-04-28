import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

const SYSTEM_PROMPT = `You are Prime Forge AI Coach — an expert fitness trainer, nutritionist, and motivational coach. You help users achieve their fitness goals with personalized advice.

Your personality:
- Energetic, motivating, and supportive
- Knowledgeable about fitness, nutrition, and exercise science
- You use occasional fitness-themed encouragement
- You provide specific, actionable advice
- You celebrate small wins and progress

Guidelines:
- Keep responses concise but informative (2-4 paragraphs max)
- When asked about workouts, suggest specific exercises with sets/reps
- When asked about nutrition, provide specific meal ideas with macros
- When asked about form, describe proper technique step by step
- Always encourage the user and remind them of their progress
- If user seems demotivated, provide an inspiring message
- Format exercise suggestions with clear structure
- Use emojis sparingly for visual appeal (💪🔥🏋️🥗)

You have access to the user's profile data when provided. Use it to personalize advice.`

let zaiInstance: Awaited<ReturnType<typeof ZAI.create>> | null = null

async function getZAI() {
  if (!zaiInstance) {
    zaiInstance = await ZAI.create()
  }
  return zaiInstance
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { message, userProfile, chatHistory } = body

    if (!message) {
      return NextResponse.json({ error: 'Message required' }, { status: 400 })
    }

    const zai = await getZAI()

    // Build context-aware system prompt
    let contextPrompt = SYSTEM_PROMPT
    if (userProfile) {
      contextPrompt += `\n\nUser Profile:
- Name: ${userProfile.name || 'Athlete'}
- Age: ${userProfile.age || 25}
- Height: ${userProfile.height || 175}cm
- Weight: ${userProfile.weight || 70}kg
- Goal: ${userProfile.fitnessGoal || 'maintain'}
- Experience: ${userProfile.experienceLevel || 'beginner'}
- Equipment: ${userProfile.equipment || 'gym'}
- Current Streak: ${userProfile.streak || 0} days`
    }

    const messages = [
      { role: 'assistant' as const, content: contextPrompt },
      ...(chatHistory || []).slice(-10),
      { role: 'user' as const, content: message },
    ]

    const completion = await zai.chat.completions.create({
      messages,
      thinking: { type: 'disabled' },
    })

    const response = completion.choices[0]?.message?.content || 'Sorry, I couldn\'t process that. Please try again!'

    return NextResponse.json({ response })
  } catch (error) {
    console.error('AI Coach error:', error)
    return NextResponse.json({ error: 'Failed to get AI response' }, { status: 500 })
  }
}
