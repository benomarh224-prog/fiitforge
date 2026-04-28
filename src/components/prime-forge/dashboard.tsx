'use client'

import { useState, useEffect } from 'react'
import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from '@/components/ui/chart'
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'
import {
  User,
  Target,
  TrendingUp,
  Flame,
  Dumbbell,
  Save,
  Edit3,
  X,
  Award,
  Calendar,
  ChevronRight,
  Zap,
  BarChart3,
  Scale,
} from 'lucide-react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

// Mock weekly workout data (minutes per day)
const weeklyActivityData = [
  { day: 'Mon', minutes: 45 },
  { day: 'Tue', minutes: 60 },
  { day: 'Wed', minutes: 30 },
  { day: 'Thu', minutes: 75 },
  { day: 'Fri', minutes: 50 },
  { day: 'Sat', minutes: 90 },
  { day: 'Sun', minutes: 20 },
]

// Mock weight progress data (last 7 data points)
const weightProgressData = [
  { week: 'W1', weight: 75.2 },
  { week: 'W2', weight: 74.8 },
  { week: 'W3', weight: 74.5 },
  { week: 'W4', weight: 74.1 },
  { week: 'W5', weight: 73.6 },
  { week: 'W6', weight: 73.2 },
  { week: 'W7', weight: 72.8 },
]

const weeklyActivityConfig = {
  minutes: {
    label: 'Minutes',
    color: 'oklch(0.7 0.2 50)',
  },
} satisfies ChartConfig

const weightProgressConfig = {
  weight: {
    label: 'Weight (kg)',
    color: 'oklch(0.7 0.2 50)',
  },
} satisfies ChartConfig

export function Dashboard() {
  const { userProfile, setUserProfile, updateUserProfile, setCurrentPage, achievements } = useAppStore()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: userProfile?.name || '',
    age: userProfile?.age || 25,
    height: userProfile?.height || 175,
    weight: userProfile?.weight || 70,
    fitnessGoal: userProfile?.fitnessGoal || 'maintain',
    experienceLevel: userProfile?.experienceLevel || 'beginner',
    equipment: userProfile?.equipment || 'gym',
  })
  const [saving, setSaving] = useState(false)
  const [workoutLogs, setWorkoutLogs] = useState<any[]>([])

  useEffect(() => {
    if (userProfile) {
      setForm({
        name: userProfile.name,
        age: userProfile.age,
        height: userProfile.height,
        weight: userProfile.weight,
        fitnessGoal: userProfile.fitnessGoal,
        experienceLevel: userProfile.experienceLevel,
        equipment: userProfile.equipment,
      })
    }
  }, [userProfile])

  useEffect(() => {
    if (userProfile?.email) {
      fetch(`/api/workout-log?email=${userProfile.email}`)
        .then((r) => r.json())
        .then((data) => {
          if (data.logs) setWorkoutLogs(data.logs.slice(0, 7))
        })
        .catch(() => {})
    }
  }, [userProfile?.email])

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userProfile?.email, ...form }),
      })
      const data = await res.json()
      if (data.user) {
        setUserProfile(data.user)
        setEditing(false)
        toast.success('Profile updated! 💪')
      }
    } catch {
      toast.error('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  const goalLabels = { lose_fat: 'Lose Fat', gain_muscle: 'Gain Muscle', maintain: 'Maintain' }
  const levelLabels = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' }
  const equipLabels = { gym: 'Gym', home: 'Home', both: 'Gym & Home' }

  // Calculate BMI
  const heightM = (form.height || 175) / 100
  const bmi = form.weight ? (form.weight / (heightM * heightM)).toFixed(1) : '—'
  const bmiCategory = bmi !== '—'
    ? Number(bmi) < 18.5 ? 'Underweight'
      : Number(bmi) < 25 ? 'Normal'
        : Number(bmi) < 30 ? 'Overweight'
          : 'Obese'
    : ''

  // Mock weekly progress data
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const workoutThisWeek = workoutLogs.length

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pt-20 md:pt-8 space-y-6">
      <motion.div {...fadeInUp} transition={{ duration: 0.4 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Track your progress and manage your profile</p>
          </div>
          <Button
            variant={editing ? 'destructive' : 'outline'}
            onClick={() => setEditing(!editing)}
            className="gap-2"
          >
            {editing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            {editing ? 'Cancel' : 'Edit Profile'}
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Flame, label: 'Streak', value: userProfile?.streak || 0, suffix: 'days', color: 'text-orange-400' },
          { icon: Target, label: 'Goal', value: goalLabels[userProfile?.fitnessGoal as keyof typeof goalLabels] || '—', color: 'text-green-400' },
          { icon: TrendingUp, label: 'BMI', value: bmi, suffix: bmiCategory, color: 'text-blue-400' },
          { icon: Dumbbell, label: 'Workouts', value: workoutThisWeek, suffix: 'this week', color: 'text-purple-400' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="bg-card/50 border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
                <p className="text-xl font-bold">{stat.value}</p>
                {stat.suffix && <p className="text-xs text-muted-foreground">{stat.suffix}</p>}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Progress Overview Charts */}
      <motion.div {...fadeInUp} transition={{ delay: 0.15, duration: 0.4 }}>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Progress Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Weekly Activity Bar Chart */}
          <Card className="bg-card/50 border-border">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <BarChart3 className="w-4 h-4 text-primary" />
                Weekly Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={weeklyActivityConfig} className="h-[220px] w-full">
                <BarChart data={weeklyActivityData} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.25 0.005 260)" />
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fill: 'oklch(0.6 0.01 260)', fontSize: 12 }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fill: 'oklch(0.6 0.01 260)', fontSize: 12 }}
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent />}
                    cursor={{ fill: 'oklch(0.25 0.005 260 / 0.5)' }}
                  />
                  <Bar
                    dataKey="minutes"
                    fill="oklch(0.7 0.2 50)"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={40}
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Weight Progress Line Chart */}
          <Card className="bg-card/50 border-border">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <Scale className="w-4 h-4 text-primary" />
                Weight Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={weightProgressConfig} className="h-[220px] w-full">
                <LineChart data={weightProgressData} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.25 0.005 260)" />
                  <XAxis
                    dataKey="week"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fill: 'oklch(0.6 0.01 260)', fontSize: 12 }}
                  />
                  <YAxis
                    domain={['dataMin - 0.5', 'dataMax + 0.5']}
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fill: 'oklch(0.6 0.01 260)', fontSize: 12 }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="oklch(0.7 0.2 50)"
                    strokeWidth={2.5}
                    dot={{ fill: 'oklch(0.7 0.2 50)', strokeWidth: 0, r: 4 }}
                    activeDot={{ fill: 'oklch(0.7 0.2 50)', strokeWidth: 2, stroke: 'oklch(0.16 0.005 260)', r: 6 }}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div {...fadeInUp} transition={{ delay: 0.1, duration: 0.4 }} className="lg:col-span-2">
          <Card className="bg-card/50 border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="w-5 h-5 text-primary" />
                Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              {editing ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Name</Label>
                      <Input
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="bg-muted/50 border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Age</Label>
                      <Input
                        type="number"
                        value={form.age}
                        onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                        className="bg-muted/50 border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Height (cm)</Label>
                      <Input
                        type="number"
                        value={form.height}
                        onChange={(e) => setForm({ ...form, height: Number(e.target.value) })}
                        className="bg-muted/50 border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Weight (kg)</Label>
                      <Input
                        type="number"
                        value={form.weight}
                        onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
                        className="bg-muted/50 border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Fitness Goal</Label>
                      <Select value={form.fitnessGoal} onValueChange={(v) => setForm({ ...form, fitnessGoal: v as any })}>
                        <SelectTrigger className="bg-muted/50 border-border">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="lose_fat">Lose Fat</SelectItem>
                          <SelectItem value="gain_muscle">Gain Muscle</SelectItem>
                          <SelectItem value="maintain">Maintain</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Experience Level</Label>
                      <Select value={form.experienceLevel} onValueChange={(v) => setForm({ ...form, experienceLevel: v as any })}>
                        <SelectTrigger className="bg-muted/50 border-border">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Available Equipment</Label>
                    <Select value={form.equipment} onValueChange={(v) => setForm({ ...form, equipment: v as any })}>
                      <SelectTrigger className="bg-muted/50 border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gym">Full Gym</SelectItem>
                        <SelectItem value="home">Home Equipment</SelectItem>
                        <SelectItem value="both">Both</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    onClick={handleSave}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground glow-orange gap-2"
                    disabled={saving}
                  >
                    <Save className="w-4 h-4" />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { label: 'Name', value: userProfile?.name || '—' },
                      { label: 'Age', value: `${userProfile?.age || '—'}` },
                      { label: 'Height', value: `${userProfile?.height || '—'} cm` },
                      { label: 'Weight', value: `${userProfile?.weight || '—'} kg` },
                      { label: 'Goal', value: goalLabels[userProfile?.fitnessGoal as keyof typeof goalLabels] || '—' },
                      { label: 'Level', value: levelLabels[userProfile?.experienceLevel as keyof typeof levelLabels] || '—' },
                      { label: 'Equipment', value: equipLabels[userProfile?.equipment as keyof typeof equipLabels] || '—' },
                      { label: 'Streak', value: `${userProfile?.streak || 0} days` },
                      { label: 'Longest Streak', value: `${userProfile?.longestStreak || 0} days` },
                    ].map((item, i) => (
                      <div key={i} className="bg-muted/30 rounded-lg p-3">
                        <p className="text-xs text-muted-foreground">{item.label}</p>
                        <p className="font-semibold text-sm">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Weekly Activity */}
        <motion.div {...fadeInUp} transition={{ delay: 0.2, duration: 0.4 }}>
          <Card className="bg-card/50 border-border h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="w-5 h-5 text-primary" />
                This Week
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {weekDays.map((day, i) => {
                const isToday = new Date().getDay() === (i + 1) % 7
                const isWorked = i < workoutThisWeek
                return (
                  <div
                    key={i}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg ${
                      isToday ? 'bg-primary/10 border border-primary/30' : 'bg-muted/30'
                    }`}
                  >
                    <span className={`text-sm ${isToday ? 'text-primary font-semibold' : ''}`}>{day}</span>
                    <div className="flex items-center gap-2">
                      {isWorked ? (
                        <Badge variant="secondary" className="bg-green-500/20 text-green-400 text-xs">
                          ✓ Done
                        </Badge>
                      ) : isToday ? (
                        <Badge variant="secondary" className="bg-primary/20 text-primary text-xs">
                          <Zap className="w-3 h-3 mr-1" />
                          Today
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div {...fadeInUp} transition={{ delay: 0.3, duration: 0.4 }}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Zap, label: "Today's Workout", desc: 'View your daily program', page: 'daily-program' as const },
            { icon: Dumbbell, label: 'Programs', desc: 'Browse workout programs', page: 'workouts' as const },
            { icon: Target, label: 'Nutrition', desc: 'Track your meals', page: 'nutrition' as const },
          ].map((action, i) => (
            <Card
              key={i}
              className="bg-card/50 border-border hover:border-primary/50 transition-all cursor-pointer group"
              onClick={() => setCurrentPage(action.page)}
            >
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                  <action.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm">{action.label}</h3>
                  <p className="text-xs text-muted-foreground">{action.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div {...fadeInUp} transition={{ delay: 0.4, duration: 0.4 }}>
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Award className="w-5 h-5 text-primary" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            {achievements.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {achievements.map((a, i) => (
                  <div key={i} className="flex items-center gap-3 bg-muted/30 rounded-lg p-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-lg">
                      🏆
                    </div>
                    <div>
                      <p className="font-medium text-sm">{a.name}</p>
                      <p className="text-xs text-muted-foreground">{a.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Award className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Complete workouts to earn achievements!</p>
                <p className="text-xs mt-1">Your first badge is just one workout away 💪</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
