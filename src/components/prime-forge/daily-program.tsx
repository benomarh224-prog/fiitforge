'use client'

import { useState, useEffect } from 'react'
import { useAppStore, Exercise } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  Zap,
  RefreshCw,
  Play,
  Check,
  ChevronDown,
  ChevronUp,
  Timer,
  Dumbbell,
  Flame,
  Coffee,
  Snowflake,
  Info,
  Clock,
  ArrowRight,
} from 'lucide-react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'
import { exerciseDatabase } from '@/lib/workout-data'

export function DailyProgram() {
  const { userProfile, dailyProgram, setDailyProgram, isGeneratingProgram, setIsGeneratingProgram, setCurrentPage } = useAppStore()
  const [expandedExercises, setExpandedExercises] = useState<Set<number>>(new Set())
  const [completedExercises, setCompletedExercises] = useState<Set<number>>(new Set())
  const [activeSection, setActiveSection] = useState<'warmup' | 'main' | 'cooldown'>('warmup')
  const [logging, setLogging] = useState(false)

  useEffect(() => {
    if (userProfile && !dailyProgram) {
      generateProgram()
    }
  }, [userProfile])

  const generateProgram = async (regenerate = false) => {
    setIsGeneratingProgram(true)
    try {
      const res = await fetch('/api/daily-program', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: userProfile?.email,
          goal: userProfile?.fitnessGoal || 'maintain',
          level: userProfile?.experienceLevel || 'beginner',
          equipment: userProfile?.equipment || 'gym',
          regenerate,
        }),
      })
      const data = await res.json()
      if (data.program) {
        setDailyProgram(data.program)
        setCompletedExercises(new Set())
        if (regenerate) {
          toast.success('New program generated! 🔥')
        }
      }
    } catch (error) {
      toast.error('Failed to generate program')
    } finally {
      setIsGeneratingProgram(false)
    }
  }

  const toggleExercise = (index: number) => {
    setExpandedExercises((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  const completeExercise = (index: number) => {
    setCompletedExercises((prev) => {
      const next = new Set(prev)
      next.add(index)
      return next
    })
    const allMain = dailyProgram?.main.length || 0
    if (completedExercises.size + 1 >= allMain) {
      toast.success('Workout complete! Great job! 💪🔥')
    }
  }

  const logWorkout = async () => {
    if (!userProfile?.email) return
    setLogging(true)
    try {
      const res = await fetch('/api/workout-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: userProfile.email,
          exercises: dailyProgram?.main.map((e) => e.name) || [],
          duration: 45,
          completed: true,
        }),
      })
      const data = await res.json()
      if (data.streak !== undefined) {
        const { setUserProfile } = useAppStore.getState()
        setUserProfile({ ...userProfile, streak: data.streak, longestStreak: data.longestStreak })
        toast.success(`Workout logged! Streak: ${data.streak} days 🔥`)
        if (data.newAchievements?.length > 0) {
          setTimeout(() => {
            toast.success(`🏆 New Achievement: ${data.newAchievements[0].name}!`)
          }, 1500)
        }
      }
    } catch {
      toast.error('Failed to log workout')
    } finally {
      setLogging(false)
    }
  }

  const progress = dailyProgram
    ? Math.round((completedExercises.size / (dailyProgram.warmup.length + dailyProgram.main.length + dailyProgram.cooldown.length)) * 100)
    : 0

  const totalSets = dailyProgram?.main.reduce((sum, e) => sum + (e.sets || 0), 0) || 0

  const sections = dailyProgram
    ? [
        { key: 'warmup' as const, label: 'Warm-up', icon: Coffee, data: dailyProgram.warmup, color: 'text-yellow-400' },
        { key: 'main' as const, label: 'Main Workout', icon: Dumbbell, data: dailyProgram.main, color: 'text-primary' },
        { key: 'cooldown' as const, label: 'Cool Down', icon: Snowflake, data: dailyProgram.cooldown, color: 'text-blue-400' },
      ]
    : []

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 pt-20 md:pt-8 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              Daily <span className="gradient-text">Program</span>
            </h1>
            <p className="text-muted-foreground">
              {dailyProgram?.date || new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="border-border gap-2"
              onClick={() => generateProgram(true)}
              disabled={isGeneratingProgram}
            >
              <RefreshCw className={`w-4 h-4 ${isGeneratingProgram ? 'animate-spin' : ''}`} />
              Regenerate
            </Button>
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground glow-orange gap-2"
              onClick={logWorkout}
              disabled={logging || completedExercises.size === 0}
            >
              <Check className="w-4 h-4" />
              {logging ? 'Logging...' : 'Complete Workout'}
            </Button>
          </div>
        </div>
      </motion.div>

      {isGeneratingProgram && !dailyProgram ? (
        <Card className="bg-card/50 border-border">
          <CardContent className="p-12 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/20 flex items-center justify-center animate-pulse">
              <Dumbbell className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold text-lg">Generating Your Program...</h3>
            <p className="text-sm text-muted-foreground">AI is crafting the perfect workout for you</p>
            <div className="w-48 mx-auto h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </CardContent>
        </Card>
      ) : dailyProgram ? (
        <>
          {/* Progress Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-card/50 border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Flame className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Workout Progress</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {completedExercises.size}/{dailyProgram.warmup.length + dailyProgram.main.length + dailyProgram.cooldown.length} exercises
                  </span>
                </div>
                <Progress value={progress} className="h-3" />
                <div className="flex justify-between mt-3 text-xs text-muted-foreground">
                  <span>{progress}% complete</span>
                  <span>~{totalSets * 2} min estimated</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Section Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {sections.map((section) => (
              <button
                key={section.key}
                onClick={() => setActiveSection(section.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeSection === section.key
                    ? 'bg-primary/15 text-primary border border-primary/30'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                }`}
              >
                <section.icon className={`w-4 h-4 ${activeSection === section.key ? section.color : ''}`} />
                {section.label}
                <Badge variant="secondary" className="text-xs px-1.5 py-0">
                  {section.data.length}
                </Badge>
              </button>
            ))}
          </div>

          {/* Exercises */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              {sections.find((s) => s.key === activeSection)?.data.map((exercise, i) => {
                const globalIndex = activeSection === 'warmup'
                  ? i
                  : activeSection === 'main'
                    ? dailyProgram.warmup.length + i
                    : dailyProgram.warmup.length + dailyProgram.main.length + i
                const isExpanded = expandedExercises.has(globalIndex)
                const isCompleted = completedExercises.has(globalIndex)

                return (
                  <motion.div
                    key={globalIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className={`bg-card/50 border-border transition-all ${isCompleted ? 'border-green-500/30 bg-green-500/5' : ''}`}>
                      <CardContent className="p-4">
                        <div
                          className="flex items-center gap-4 cursor-pointer"
                          onClick={() => toggleExercise(globalIndex)}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isCompleted
                              ? 'bg-green-500/20'
                              : 'bg-primary/15'
                          }`}>
                            {isCompleted ? (
                              <Check className="w-4 h-4 text-green-400" />
                            ) : (
                              <span className="text-xs font-bold text-primary">{i + 1}</span>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className={`font-semibold text-sm ${isCompleted ? 'line-through text-muted-foreground' : ''}`}>
                                {exercise.name}
                              </h3>
                              <Badge variant="outline" className="text-[10px] px-1.5 py-0 shrink-0">
                                {exercise.muscle}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                              <span className="flex items-center gap-1">
                                <Dumbbell className="w-3 h-3" />
                                {exercise.sets} sets × {exercise.reps}
                              </span>
                              <span className="flex items-center gap-1">
                                <Timer className="w-3 h-3" />
                                {exercise.rest} rest
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {!isCompleted && activeSection === 'main' && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-green-400 hover:text-green-300 hover:bg-green-500/10 h-8 w-8 p-0"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  completeExercise(globalIndex)
                                }}
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                            )}
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4 text-muted-foreground" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-muted-foreground" />
                            )}
                          </div>
                        </div>

                        <AnimatePresence>
                          {isExpanded && exercise.instructions && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 pt-3 border-t border-border/50">
                                <div className="flex items-center gap-2 mb-2">
                                  <Info className="w-3.5 h-3.5 text-primary" />
                                  <span className="text-xs font-semibold text-primary">How to Perform</span>
                                </div>
                                <ol className="space-y-1.5 pl-4">
                                  {exercise.instructions.map((step, j) => (
                                    <li key={j} className="text-xs text-muted-foreground list-decimal">
                                      {step}
                                    </li>
                                  ))}
                                </ol>
                                {exercise.equipment && (
                                  <div className="mt-2 flex items-center gap-1.5">
                                    <Badge variant="secondary" className="text-[10px] bg-muted/50">
                                      {exercise.equipment === 'gym' ? '🏋️ Gym' : exercise.equipment === 'home' ? '🏠 Home' : '🏋️🏠 Both'}
                                    </Badge>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </>
      ) : (
        <Card className="bg-card/50 border-border">
          <CardContent className="p-12 text-center space-y-4">
            <Dumbbell className="w-12 h-12 mx-auto text-muted-foreground opacity-30" />
            <h3 className="font-semibold">No Program Yet</h3>
            <p className="text-sm text-muted-foreground">Set up your profile to get personalized workouts</p>
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground glow-orange gap-2"
              onClick={() => setCurrentPage('dashboard')}
            >
              <ArrowRight className="w-4 h-4" />
              Go to Dashboard
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
