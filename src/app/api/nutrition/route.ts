import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(req: NextRequest) {
  try {
    const email = req.nextUrl.searchParams.get('email')
    const date = req.nextUrl.searchParams.get('date') || new Date().toISOString().split('T')[0]

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 })
    }

    const user = await db.user.findUnique({ where: { email } })
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const log = await db.nutritionLog.findFirst({
      where: { userId: user.id, date },
    })

    if (!log) {
      return NextResponse.json({
        log: {
          calories: 0,
          protein: 0,
          carbs: 0,
          fats: 0,
          water: 0,
          meals: [],
          date,
        },
      })
    }

    return NextResponse.json({
      log: {
        calories: log.calories,
        protein: log.protein,
        carbs: log.carbs,
        fats: log.fats,
        water: log.water,
        meals: JSON.parse(log.meals),
        date: log.date,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch nutrition log' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, date, calories, protein, carbs, fats, water, meals } = body

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 })
    }

    const user = await db.user.findUnique({ where: { email } })
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const logDate = date || new Date().toISOString().split('T')[0]

    // Try to find existing log for this date
    const existing = await db.nutritionLog.findFirst({
      where: { userId: user.id, date: logDate },
    })

    let log
    if (existing) {
      log = await db.nutritionLog.update({
        where: { id: existing.id },
        data: {
          calories: calories ?? existing.calories,
          protein: protein ?? existing.protein,
          carbs: carbs ?? existing.carbs,
          fats: fats ?? existing.fats,
          water: water ?? existing.water,
          meals: meals ? JSON.stringify(meals) : existing.meals,
        },
      })
    } else {
      log = await db.nutritionLog.create({
        data: {
          userId: user.id,
          date: logDate,
          calories: calories || 0,
          protein: protein || 0,
          carbs: carbs || 0,
          fats: fats || 0,
          water: water || 0,
          meals: JSON.stringify(meals || []),
        },
      })
    }

    return NextResponse.json({
      log: {
        calories: log.calories,
        protein: log.protein,
        carbs: log.carbs,
        fats: log.fats,
        water: log.water,
        meals: JSON.parse(log.meals),
        date: log.date,
      },
    })
  } catch (error) {
    console.error('Nutrition log error:', error)
    return NextResponse.json({ error: 'Failed to update nutrition log' }, { status: 500 })
  }
}
