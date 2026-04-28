import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(req: NextRequest) {
  try {
    const email = req.nextUrl.searchParams.get('email')
    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 })
    }
    const user = await db.user.findUnique({ where: { email } })
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }
    return NextResponse.json({ user })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, name, age, height, weight, fitnessGoal, experienceLevel, equipment } = body

    const user = await db.user.upsert({
      where: { email },
      update: {
        name: name || undefined,
        age: age || undefined,
        height: height || undefined,
        weight: weight || undefined,
        fitnessGoal: fitnessGoal || undefined,
        experienceLevel: experienceLevel || undefined,
        equipment: equipment || undefined,
      },
      create: {
        email,
        name: name || 'Athlete',
        age: age || 25,
        height: height || 175,
        weight: weight || 70,
        fitnessGoal: fitnessGoal || 'maintain',
        experienceLevel: experienceLevel || 'beginner',
        equipment: equipment || 'gym',
      },
    })

    return NextResponse.json({ user })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, ...updates } = body

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 })
    }

    const user = await db.user.update({
      where: { email },
      data: updates,
    })

    return NextResponse.json({ user })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}
