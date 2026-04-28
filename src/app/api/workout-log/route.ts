import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, exercises, duration, completed, date } = body

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 })
    }

    const user = await db.user.findUnique({ where: { email } })
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const logDate = date || new Date().toISOString().split('T')[0]

    // Create workout log
    await db.workoutLog.create({
      data: {
        userId: user.id,
        date: logDate,
        exercises: JSON.stringify(exercises || []),
        duration: duration || 0,
        completed: completed ?? true,
      },
    })

    // Update streak
    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    let newStreak = user.streak
    let newLongestStreak = user.longestStreak

    if (user.lastWorkoutDate === yesterday) {
      newStreak = user.streak + 1
    } else if (user.lastWorkoutDate !== today) {
      newStreak = 1
    }

    newLongestStreak = Math.max(newLongestStreak, newStreak)

    await db.user.update({
      where: { email },
      data: {
        streak: newStreak,
        longestStreak: newLongestStreak,
        lastWorkoutDate: today,
      },
    })

    // Check achievements
    const newAchievements: { type: string; name: string; description: string }[] = []
    const totalWorkouts = await db.workoutLog.count({ where: { userId: user.id, completed: true } })

    if (newStreak >= 1) newAchievements.push({ type: 'streak', name: 'First Step', description: 'Complete your first workout' })
    if (newStreak >= 7) newAchievements.push({ type: 'streak', name: 'Consistency King', description: 'Maintain a 7-day streak' })
    if (newStreak >= 30) newAchievements.push({ type: 'streak', name: 'Unstoppable', description: 'Maintain a 30-day streak' })
    if (totalWorkouts >= 5) newAchievements.push({ type: 'workout', name: 'Getting Started', description: 'Complete 5 workouts' })
    if (totalWorkouts >= 25) newAchievements.push({ type: 'workout', name: 'Dedicated', description: 'Complete 25 workouts' })
    if (totalWorkouts >= 100) newAchievements.push({ type: 'workout', name: 'Beast Mode', description: 'Complete 100 workouts' })

    // Save new achievements
    for (const achievement of newAchievements) {
      const exists = await db.achievement.findFirst({
        where: { userId: user.id, type: achievement.type, name: achievement.name },
      })
      if (!exists) {
        await db.achievement.create({
          data: { userId: user.id, ...achievement },
        })
      }
    }

    return NextResponse.json({
      streak: newStreak,
      longestStreak: newLongestStreak,
      newAchievements,
      totalWorkouts,
    })
  } catch (error) {
    console.error('Workout log error:', error)
    return NextResponse.json({ error: 'Failed to log workout' }, { status: 500 })
  }
}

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

    const logs = await db.workoutLog.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 30,
    })

    return NextResponse.json({
      logs: logs.map((l) => ({
        ...l,
        exercises: JSON.parse(l.exercises),
      })),
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch workout logs' }, { status: 500 })
  }
}
