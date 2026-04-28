'use client'

import { useState, useEffect } from 'react'
import { useAppStore, Meal } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { mealTemplates } from '@/lib/workout-data'
import {
  Utensils,
  Droplets,
  Plus,
  Minus,
  Flame,
  Beef,
  Wheat,
  ChevronDown,
  ChevronUp,
  Coffee,
  Sun,
  Moon,
  Cookie,
  Apple,
  Check,
  Target,
  Sparkles,
} from 'lucide-react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

export function Nutrition() {
  const { userProfile, nutritionLog, setNutritionLog, addMeal, addWater } = useAppStore()
  const [expandedMeal, setExpandedMeal] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  const goal = userProfile?.fitnessGoal || 'maintain'
  const template = mealTemplates[goal as keyof typeof mealTemplates] || mealTemplates.maintain

  // Calculate targets based on goal
  const targets = {
    calories: template.dailyCalories,
    protein: template.protein,
    carbs: template.carbs,
    fats: template.fats,
    water: 2500,
  }

  const percentages = {
    calories: Math.min((nutritionLog.calories / targets.calories) * 100, 100),
    protein: Math.min((nutritionLog.protein / targets.protein) * 100, 100),
    carbs: Math.min((nutritionLog.carbs / targets.carbs) * 100, 100),
    fats: Math.min((nutritionLog.fats / targets.fats) * 100, 100),
    water: Math.min((nutritionLog.water / targets.water) * 100, 100),
  }

  const loadMealPlan = () => {
    setLoading(true)
    setTimeout(() => {
      const meals: Meal[] = template.meals.map((m) => ({
        name: m.name,
        time: m.time,
        foods: m.foods,
        totalCalories: m.foods.reduce((s, f) => s + f.calories, 0),
        totalProtein: m.foods.reduce((s, f) => s + f.protein, 0),
        totalCarbs: m.foods.reduce((s, f) => s + f.carbs, 0),
        totalFats: m.foods.reduce((s, f) => s + f.fats, 0),
      }))

      setNutritionLog({
        calories: meals.reduce((s, m) => s + m.totalCalories, 0),
        protein: meals.reduce((s, m) => s + m.totalProtein, 0),
        carbs: meals.reduce((s, m) => s + m.totalCarbs, 0),
        fats: meals.reduce((s, m) => s + m.totalFats, 0),
        water: nutritionLog.water,
        meals,
        date: new Date().toISOString().split('T')[0],
      })
      setLoading(false)
      toast.success('Meal plan loaded! 🥗')
    }, 500)
  }

  const mealIcons: Record<string, React.ElementType> = {
    'Breakfast': Coffee,
    'Mid-Morning Snack': Apple,
    'Lunch': Sun,
    'Afternoon Snack': Cookie,
    'Pre-Workout': Sparkles,
    'Dinner': Moon,
    'Before Bed': Moon,
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pt-20 md:pt-8 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              Nutrition <span className="gradient-text">Plan</span>
            </h1>
            <p className="text-muted-foreground">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground glow-orange gap-2"
            onClick={loadMealPlan}
            disabled={loading}
          >
            <Sparkles className="w-4 h-4" />
            {loading ? 'Loading...' : 'Load Meal Plan'}
          </Button>
        </div>
      </motion.div>

      {/* Macro Overview */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Flame, label: 'Calories', current: nutritionLog.calories, target: targets.calories, unit: 'kcal', color: 'text-orange-400', progressColor: 'bg-orange-500' },
            { icon: Beef, label: 'Protein', current: nutritionLog.protein, target: targets.protein, unit: 'g', color: 'text-red-400', progressColor: 'bg-red-500' },
            { icon: Wheat, label: 'Carbs', current: nutritionLog.carbs, target: targets.carbs, unit: 'g', color: 'text-yellow-400', progressColor: 'bg-yellow-500' },
            { icon: Droplets, label: 'Water', current: nutritionLog.water, target: targets.water, unit: 'ml', color: 'text-blue-400', progressColor: 'bg-blue-500' },
          ].map((macro, i) => (
            <Card key={i} className="bg-card/50 border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <macro.icon className={`w-4 h-4 ${macro.color}`} />
                  <span className="text-xs text-muted-foreground">{macro.label}</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold">{macro.current}</span>
                  <span className="text-xs text-muted-foreground">/ {macro.target} {macro.unit}</span>
                </div>
                <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${macro.progressColor} rounded-full`}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentages[macro.label.toLowerCase() as keyof typeof percentages] || 0}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Water Tracker */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-blue-400" />
                <span className="font-semibold">Water Tracker</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {nutritionLog.water} / {targets.water} ml
              </span>
            </div>
            <Progress value={percentages.water} className="h-3 mb-4" />
            <div className="flex items-center justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className="gap-1"
                onClick={() => addWater(-250)}
                disabled={nutritionLog.water <= 0}
              >
                <Minus className="w-3 h-3" />
                250ml
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-1"
                onClick={() => addWater(-500)}
                disabled={nutritionLog.water <= 0}
              >
                <Minus className="w-3 h-3" />
                500ml
              </Button>
              <div className="text-lg font-bold text-blue-400 w-20 text-center">
                {Math.round(percentages.water)}%
              </div>
              <Button
                size="sm"
                className="gap-1 bg-blue-500 hover:bg-blue-600 text-white"
                onClick={() => addWater(500)}
              >
                <Plus className="w-3 h-3" />
                500ml
              </Button>
              <Button
                size="sm"
                className="gap-1 bg-blue-500 hover:bg-blue-600 text-white"
                onClick={() => addWater(250)}
              >
                <Plus className="w-3 h-3" />
                250ml
              </Button>
            </div>
            {/* Visual water glasses */}
            <div className="flex justify-center gap-2 mt-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-8 h-10 rounded-lg border-2 transition-all ${
                    i < Math.floor(nutritionLog.water / 250)
                      ? 'bg-blue-500/30 border-blue-400'
                      : 'bg-transparent border-muted-foreground/20'
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Daily Meals */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Utensils className="w-5 h-5 text-primary" />
              Daily Meals
            </CardTitle>
          </CardHeader>
          <CardContent>
            {nutritionLog.meals.length > 0 ? (
              <div className="space-y-3">
                {nutritionLog.meals.map((meal, i) => {
                  const isExpanded = expandedMeal === i
                  const Icon = mealIcons[meal.name] || Utensils

                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <div
                        className="bg-muted/30 rounded-xl p-4 cursor-pointer hover:bg-muted/50 transition-all"
                        onClick={() => setExpandedMeal(isExpanded ? null : i)}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h3 className="font-semibold text-sm">{meal.name}</h3>
                              <span className="text-xs text-muted-foreground">{meal.time}</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                              <span className="text-orange-400">{meal.totalCalories} kcal</span>
                              <span className="text-red-400">P: {meal.totalProtein}g</span>
                              <span className="text-yellow-400">C: {meal.totalCarbs}g</span>
                              <span className="text-green-400">F: {meal.totalFats}g</span>
                            </div>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-muted-foreground" />
                          )}
                        </div>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 pt-3 border-t border-border/50 space-y-2">
                                {meal.foods.map((food, j) => (
                                  <div key={j} className="flex items-center justify-between text-xs bg-muted/20 rounded-lg p-2.5">
                                    <div>
                                      <p className="font-medium">{food.name}</p>
                                      <p className="text-muted-foreground">{food.amount}</p>
                                    </div>
                                    <div className="flex items-center gap-3 text-muted-foreground">
                                      <span>{food.calories} kcal</span>
                                      <span className="text-red-400">P:{food.protein}g</span>
                                      <span className="text-yellow-400">C:{food.carbs}g</span>
                                      <span className="text-green-400">F:{food.fats}g</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Utensils className="w-12 h-12 mx-auto text-muted-foreground opacity-30 mb-3" />
                <p className="text-sm text-muted-foreground">No meals logged yet</p>
                <p className="text-xs text-muted-foreground mt-1">Click &quot;Load Meal Plan&quot; to get personalized meals</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Macro Targets Info */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-primary" />
              <span className="font-semibold">Your Daily Targets</span>
              <Badge variant="secondary" className="text-xs bg-primary/15 text-primary capitalize ml-2">
                {goal.replace('_', ' ')} goal
              </Badge>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Calories', value: targets.calories, unit: 'kcal', icon: Flame },
                { label: 'Protein', value: targets.protein, unit: 'g', icon: Beef },
                { label: 'Carbs', value: targets.carbs, unit: 'g', icon: Wheat },
                { label: 'Fats', value: targets.fats, unit: 'g', icon: Droplets },
              ].map((item, i) => (
                <div key={i} className="bg-muted/30 rounded-xl p-3 text-center">
                  <item.icon className="w-5 h-5 mx-auto text-primary mb-1" />
                  <p className="text-lg font-bold">{item.value}</p>
                  <p className="text-xs text-muted-foreground">{item.unit} / day</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
