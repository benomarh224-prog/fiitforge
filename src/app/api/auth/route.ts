import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, name } = body

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 })
    }

    // Simple auth: create or find user by email
    const user = await db.user.upsert({
      where: { email },
      update: {},
      create: {
        email,
        name: name || email.split('@')[0],
      },
    })

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        age: user.age,
        height: user.height,
        weight: user.weight,
        fitnessGoal: user.fitnessGoal,
        experienceLevel: user.experienceLevel,
        equipment: user.equipment,
        streak: user.streak,
        longestStreak: user.longestStreak,
        lastWorkoutDate: user.lastWorkoutDate,
      },
    })
  } catch (error) {
    console.error('Auth error:', error)
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 })
  }
}
