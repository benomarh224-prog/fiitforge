import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { exerciseDatabase, warmupExercises, cooldownExercises } from '@/lib/workout-data'

function getExercisesForMuscles(muscles: string[], equipment: string, difficulty: string, count: number) {
  let filtered = exerciseDatabase.filter((e) => {
    const muscleMatch = muscles.includes(e.muscle)
    const equipMatch = equipment === 'both' || e.equipment === equipment || e.equipment === 'home'
    const diffMatch =
      difficulty === 'advanced' ||
      e.difficulty === difficulty ||
      (difficulty === 'intermediate' && e.difficulty !== 'advanced') ||
      (difficulty === 'beginner' && e.difficulty === 'beginner')
    return muscleMatch && equipMatch && diffMatch
  })

  if (filtered.length < count) {
    filtered = exerciseDatabase.filter((e) => {
      const muscleMatch = muscles.includes(e.muscle)
      const equipMatch = equipment === 'both' || e.equipment === equipment || e.equipment === 'home'
      return muscleMatch && equipMatch
    })
  }

  // Shuffle and pick
  const shuffled = filtered.sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

function generateProgram(goal: string, level: string, equipment: string, dayOfWeek: number) {
  const muscleGroupsByGoal: Record<string, string[][]> = {
    lose_fat: [
      ['chest', 'legs'],
      ['back', 'shoulders'],
      ['legs', 'core'],
      ['chest', 'triceps'],
      ['back', 'biceps'],
      ['legs', 'glutes'],
      ['core', 'shoulders'],
    ],
    gain_muscle: [
      ['chest', 'triceps'],
      ['back', 'biceps'],
      ['legs', 'glutes'],
      ['shoulders', 'core'],
      ['chest', 'back'],
      ['legs', 'core'],
      ['arms', 'shoulders'],
    ],
    maintain: [
      ['chest', 'triceps'],
      ['back', 'biceps'],
      ['legs', 'glutes'],
      ['shoulders', 'core'],
      ['chest', 'back'],
      ['legs', 'core'],
      ['full-body'],
    ],
  }

  const groups = muscleGroupsByGoal[goal] || muscleGroupsByGoal.maintain
  const dayGroup = groups[dayOfWeek % groups.length]

  const exerciseCount = level === 'beginner' ? 4 : level === 'intermediate' ? 5 : 6
  const mainExercises = getExercisesForMuscles(dayGroup, equipment, level, exerciseCount)

  // Pick warmups and cooldowns
  const warmups = warmupExercises.sort(() => Math.random() - 0.5).slice(0, 3)
  const cooldowns = cooldownExercises.sort(() => Math.random() - 0.5).slice(0, 3)

  return {
    warmup: warmups.map((e) => ({
      name: e.name,
      sets: e.defaultSets,
      reps: e.defaultReps,
      rest: e.defaultRest,
      muscle: e.muscle,
      instructions: e.instructions,
      equipment: e.equipment,
    })),
    main: mainExercises.map((e) => ({
      name: e.name,
      sets: e.defaultSets,
      reps: e.defaultReps,
      rest: e.defaultRest,
      muscle: e.muscle,
      instructions: e.instructions,
      equipment: e.equipment,
    })),
    cooldown: cooldowns.map((e) => ({
      name: e.name,
      sets: e.defaultSets,
      reps: e.defaultReps,
      rest: e.defaultRest,
      muscle: e.muscle,
      instructions: e.instructions,
      equipment: e.equipment,
    })),
    date: new Date().toISOString().split('T')[0],
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, goal, level, equipment, regenerate } = body

    const today = new Date().toISOString().split('T')[0]
    const dayOfWeek = new Date().getDay()

    // Check if already generated today and not regenerating
    if (!regenerate && email) {
      const existing = await db.dailyProgram.findFirst({
        where: { userId: email, date: today },
      })
      if (existing) {
        return NextResponse.json({
          program: {
            warmup: JSON.parse(existing.warmup),
            main: JSON.parse(existing.exercises),
            cooldown: JSON.parse(existing.cooldown),
            date: existing.date,
          },
        })
      }
    }

    const program = generateProgram(goal || 'maintain', level || 'beginner', equipment || 'gym', dayOfWeek)

    // Save to database if user exists
    if (email) {
      const user = await db.user.findUnique({ where: { email } })
      if (user) {
        // Delete existing program for today
        await db.dailyProgram.deleteMany({
          where: { userId: user.id, date: today },
        })

        await db.dailyProgram.create({
          data: {
            userId: user.id,
            date: today,
            warmup: JSON.stringify(program.warmup),
            exercises: JSON.stringify(program.main),
            cooldown: JSON.stringify(program.cooldown),
          },
        })
      }
    }

    return NextResponse.json({ program })
  } catch (error) {
    console.error('Daily program error:', error)
    return NextResponse.json({ error: 'Failed to generate program' }, { status: 500 })
  }
}
