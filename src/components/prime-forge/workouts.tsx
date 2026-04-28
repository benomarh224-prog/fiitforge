'use client'

import { useState } from 'react'
import { useAppStore, Exercise } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import {
  Dumbbell,
  ChevronDown,
  ChevronUp,
  Heart,
  Star,
  Clock,
  Flame,
  Target,
  Info,
  Calendar,
  Zap,
  ArrowRight,
} from 'lucide-react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'
import { preBuiltPrograms, exerciseDatabase } from '@/lib/workout-data'

// Helper to get exercises for a muscle group
function getExercisesForMuscle(muscle: string[], equipment: string = 'gym', count: number = 6): Exercise[] {
  const filtered = exerciseDatabase.filter(
    (e) => muscle.includes(e.muscle) && (equipment === 'both' || e.equipment === equipment || e.equipment === 'home')
  )
  return filtered.slice(0, count).map((e) => ({
    name: e.name,
    sets: e.defaultSets,
    reps: e.defaultReps,
    rest: e.defaultRest,
    muscle: e.muscle,
    instructions: e.instructions,
    equipment: e.equipment,
  }))
}

// Build workout program objects
function buildProgram(key: string, day: { name: string; muscles: string[]; description: string }, equipment: string) {
  const exercises = getExercisesForMuscle(day.muscles, equipment)
  return {
    id: `${key}-${day.name.toLowerCase().replace(/\s+/g, '-')}`,
    name: day.name,
    description: day.description,
    muscles: day.muscles,
    exercises,
    duration: exercises.length * 8,
    difficulty: 'intermediate' as const,
  }
}

export function Workouts() {
  const { userProfile, favoriteWorkouts, toggleFavorite, setCurrentPage } = useAppStore()
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null)
  const [expandedExercises, setExpandedExercises] = useState<Set<number>>(new Set())
  const [activeTab, setActiveTab] = useState('ppl')

  const equipment = userProfile?.equipment || 'gym'

  // Build programs based on available equipment
  const pplPrograms = Object.entries(preBuiltPrograms.pushPullLegs).map(([key, day]) =>
    buildProgram('ppl', day, equipment)
  )
  const fbPrograms = Object.entries(preBuiltPrograms.fullBody).map(([key, day]) =>
    buildProgram('fb', day, equipment)
  )
  const broPrograms = Object.entries(preBuiltPrograms.broSplit).map(([key, day]) =>
    buildProgram('bro', day, equipment)
  )

  const allPrograms: Record<string, typeof pplPrograms> = {
    ppl: pplPrograms,
    fb: fbPrograms,
    bro: broPrograms,
  }

  const toggleExpand = (index: number) => {
    setExpandedExercises((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pt-20 md:pt-8 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl sm:text-3xl font-bold">
          Workout <span className="gradient-text">Programs</span>
        </h1>
        <p className="text-muted-foreground">Choose a training split that fits your goals and schedule</p>
      </motion.div>

      {/* Program Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-muted/50 border border-border p-1">
          <TabsTrigger value="ppl" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Push/Pull/Legs
          </TabsTrigger>
          <TabsTrigger value="fb" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Full Body
          </TabsTrigger>
          <TabsTrigger value="bro" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            Bro Split
          </TabsTrigger>
        </TabsList>

        {Object.entries(allPrograms).map(([tabKey, programs]) => (
          <TabsContent key={tabKey} value={tabKey} className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {programs.map((program, i) => {
                const isFavorite = favoriteWorkouts.includes(program.id)
                const isSelected = selectedProgram === program.id

                return (
                  <motion.div
                    key={program.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card
                      className={`bg-card/50 border-border hover:border-primary/50 transition-all cursor-pointer ${
                        isSelected ? 'border-primary/50 ring-1 ring-primary/20' : ''
                      }`}
                      onClick={() => setSelectedProgram(isSelected ? null : program.id)}
                    >
                      <CardContent className="p-5 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-bold">{program.name}</h3>
                            <p className="text-xs text-muted-foreground">{program.description}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            className={`h-8 w-8 p-0 ${isFavorite ? 'text-red-400' : 'text-muted-foreground'}`}
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleFavorite(program.id)
                              toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites! ❤️')
                            }}
                          >
                            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                          </Button>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {program.muscles.map((muscle) => (
                            <Badge key={muscle} variant="secondary" className="text-[10px] bg-primary/10 text-primary capitalize">
                              {muscle}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Dumbbell className="w-3 h-3" />
                            {program.exercises.length} exercises
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            ~{program.duration} min
                          </span>
                          <span className="flex items-center gap-1">
                            <Flame className="w-3 h-3" />
                            {program.exercises.reduce((sum, e) => sum + (e.sets || 0), 0)} sets
                          </span>
                        </div>

                        {/* Expanded exercise list */}
                        <AnimatePresence>
                          {isSelected && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <Separator className="my-3 bg-border/50" />
                              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                                {program.exercises.map((ex, j) => (
                                  <div key={j} className="bg-muted/30 rounded-lg p-2.5">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        <span className="w-5 h-5 rounded bg-primary/15 flex items-center justify-center text-[10px] font-bold text-primary">
                                          {j + 1}
                                        </span>
                                        <div>
                                          <p className="text-xs font-medium">{ex.name}</p>
                                          <p className="text-[10px] text-muted-foreground capitalize">{ex.muscle}</p>
                                        </div>
                                      </div>
                                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                                        {ex.sets}×{ex.reps}
                                      </Badge>
                                    </div>
                                    {ex.instructions && (
                                      <div className="mt-1.5 pl-7">
                                        <p className="text-[10px] text-muted-foreground leading-relaxed">
                                          {ex.instructions.join(' → ')}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                              <Button
                                className="w-full mt-3 bg-primary hover:bg-primary/90 text-primary-foreground glow-orange gap-2"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setCurrentPage('daily-program')
                                  toast.success('Starting workout! 💪')
                                }}
                              >
                                <Zap className="w-4 h-4" />
                                Start This Workout
                              </Button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Weekly Schedule */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Calendar className="w-5 h-5 text-primary" />
              Weekly Schedule Planner
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                const scheduleMap: Record<string, string> = {
                  Mon: 'Push', Tue: 'Pull', Wed: 'Legs', Thu: 'Push', Fri: 'Pull', Sat: 'Legs', Sun: 'Rest',
                }
                const isRest = scheduleMap[day] === 'Rest'
                const isToday = new Date().getDay() === (i + 1) % 7
                return (
                  <div
                    key={day}
                    className={`text-center p-3 rounded-xl ${
                      isToday ? 'bg-primary/15 border border-primary/30' : isRest ? 'bg-muted/20' : 'bg-muted/30'
                    }`}
                  >
                    <p className={`text-xs font-medium mb-1 ${isToday ? 'text-primary' : ''}`}>{day}</p>
                    <p className={`text-xs ${isRest ? 'text-muted-foreground' : 'font-semibold'}`}>
                      {isRest ? '😴' : '💪'}
                    </p>
                    <p className={`text-[10px] ${isRest ? 'text-muted-foreground' : ''}`}>
                      {scheduleMap[day]}
                    </p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Exercise Library */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Info className="w-5 h-5 text-primary" />
              Exercise Library
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {['chest', 'back', 'shoulders', 'legs', 'biceps', 'triceps', 'core', 'glutes'].map((muscle) => {
                const count = exerciseDatabase.filter((e) => e.muscle === muscle).length
                const icons: Record<string, string> = {
                  chest: '💪', back: '🔙', shoulders: '🏋️', legs: '🦵', biceps: '💪', triceps: '🦾', core: '🎯', glutes: '🍑',
                }
                return (
                  <div
                    key={muscle}
                    className="bg-muted/30 rounded-xl p-3 text-center hover:bg-primary/10 hover:border-primary/30 border border-transparent transition-all cursor-pointer"
                  >
                    <span className="text-2xl">{icons[muscle]}</span>
                    <p className="text-xs font-semibold capitalize mt-1">{muscle}</p>
                    <p className="text-[10px] text-muted-foreground">{count} exercises</p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
