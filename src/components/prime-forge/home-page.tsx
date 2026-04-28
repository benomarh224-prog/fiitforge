'use client'

import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Flame,
  Zap,
  Dumbbell,
  Bot,
  Target,
  TrendingUp,
  ChevronRight,
  Play,
  Star,
  ArrowRight,
  Sparkles,
  Activity,
  Timer,
  Award,
  Utensils,
  Droplets,
  Beef,
  Wheat,
  Apple,
  Coffee,
  Sun,
  Moon,
  Cookie,
  Check,
} from 'lucide-react'
import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
}

export function HomePage() {
  const { setCurrentPage, isLoggedIn, userProfile } = useAppStore()

  return (
    <div className="min-h-screen pt-14 md:pt-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div
            className="text-center space-y-6"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="secondary" className="bg-primary/15 text-primary border-primary/30 px-4 py-1.5 text-sm">
                <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                AI-Powered Fitness
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight"
            >
              <span className="gradient-text">Forge Your</span>
              <br />
              <span className="text-foreground">Prime Body</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Transform your physique with AI-generated workout programs,
              personalized nutrition plans, and an intelligent coach that adapts to your progress.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 rounded-xl glow-orange text-base"
                onClick={() => setCurrentPage(isLoggedIn ? 'daily-program' : 'auth')}
              >
                <Zap className="w-5 h-5 mr-2" />
                Start Training
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-muted px-8 py-6 rounded-xl text-base"
                onClick={() => setCurrentPage('ai-coach')}
              >
                <Bot className="w-5 h-5 mr-2" />
                Meet AI Coach
              </Button>
            </motion.div>

            {/* Stats bar */}
            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-8 pt-8">
              {[
                { value: '10K+', label: 'Active Users' },
                { value: '500+', label: 'Exercises' },
                { value: '50+', label: 'Programs' },
                { value: '4.9', label: 'Rating', icon: Star },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-2xl sm:text-3xl font-bold text-primary">{stat.value}</span>
                    {stat.icon && <stat.icon className="w-4 h-4 text-primary fill-primary" />}
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Fitness Programs</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Choose your path. Every program is personalized based on your goals, level, and equipment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Dumbbell,
                title: 'Muscle Gain',
                description: 'Progressive overload programs designed to build lean muscle mass with optimal volume and intensity.',
                color: 'text-orange-400',
                bg: 'bg-orange-500/10',
                features: ['Progressive overload', 'Optimal volume', 'Recovery focused'],
              },
              {
                icon: Flame,
                title: 'Fat Loss',
                description: 'High-intensity programs that maximize calorie burn while preserving muscle during your cut.',
                color: 'text-red-400',
                bg: 'bg-red-500/10',
                features: ['HIIT circuits', 'Metabolic boost', 'Muscle preservation'],
              },
              {
                icon: Target,
                title: 'Strength',
                description: 'Compound-focused training to increase your 1RM and build functional, raw power.',
                color: 'text-yellow-400',
                bg: 'bg-yellow-500/10',
                features: ['Compound lifts', 'Power building', 'CNS optimization'],
              },
            ].map((program, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Card className="bg-card/50 border-border hover:border-primary/50 transition-all duration-300 group cursor-pointer h-full"
                  onClick={() => setCurrentPage(isLoggedIn ? 'workouts' : 'auth')}>
                  <CardContent className="p-6 space-y-4">
                    <div className={`w-12 h-12 rounded-xl ${program.bg} flex items-center justify-center`}>
                      <program.icon className={`w-6 h-6 ${program.color}`} />
                    </div>
                    <h3 className="text-xl font-bold">{program.title}</h3>
                    <p className="text-sm text-muted-foreground">{program.description}</p>
                    <ul className="space-y-2">
                      {program.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all">
                      Explore Program <ChevronRight className="w-4 h-4" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Daily Workout Preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-card/50 border-border overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Left side - info */}
                <div className="p-8 sm:p-10 space-y-6">
                  <Badge variant="secondary" className="bg-primary/15 text-primary">
                    <Timer className="w-3 h-3 mr-1" />
                    Today&apos;s Program
                  </Badge>
                  <h2 className="text-2xl sm:text-3xl font-bold">
                    Your Daily Workout<br />
                    <span className="gradient-text">Awaits</span>
                  </h2>
                  <p className="text-muted-foreground">
                    Every day, Prime Forge generates a unique workout tailored to your goals,
                    fitness level, and available equipment. No two days are the same.
                  </p>
                  <div className="space-y-3">
                    {[
                      { icon: Activity, text: 'Dynamic warm-up routine' },
                      { icon: Dumbbell, text: '5-6 targeted exercises' },
                      { icon: TrendingUp, text: 'Progressive difficulty' },
                      { icon: Timer, text: '45-60 minute sessions' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <item.icon className="w-4 h-4 text-primary" />
                        </div>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 glow-orange"
                    onClick={() => setCurrentPage(isLoggedIn ? 'daily-program' : 'auth')}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    View Today&apos;s Program
                  </Button>
                </div>
                {/* Right side - visual */}
                <div className="relative bg-gradient-to-br from-primary/10 to-primary/5 p-8 sm:p-10 flex items-center justify-center min-h-[300px]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.1),transparent_70%)]" />
                  <div className="relative space-y-4 w-full max-w-xs">
                    {[
                      { exercise: 'Bench Press', sets: '4 × 8', muscle: 'Chest' },
                      { exercise: 'Barbell Rows', sets: '4 × 10', muscle: 'Back' },
                      { exercise: 'Overhead Press', sets: '3 × 10', muscle: 'Shoulders' },
                      { exercise: 'Lateral Raises', sets: '3 × 15', muscle: 'Side Delts' },
                    ].map((ex, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="glass rounded-lg px-4 py-3 flex items-center justify-between"
                      >
                        <div>
                          <p className="font-medium text-sm">{ex.exercise}</p>
                          <p className="text-xs text-muted-foreground">{ex.muscle}</p>
                        </div>
                        <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                          {ex.sets}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Nutrition Plan Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-12">
            <Badge variant="secondary" className="bg-green-500/15 text-green-400 border-green-500/30 mb-4">
              <Utensils className="w-3 h-3 mr-1.5" />
              Personalized Nutrition
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Fuel Your <span className="gradient-text">Performance</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              AI-crafted meal plans tailored to your goals. Track macros, stay hydrated, and eat smart.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Meal Plan Preview */}
            <Card className="bg-card/50 border-border hover:border-primary/50 transition-all duration-300 cursor-pointer overflow-hidden"
              onClick={() => setCurrentPage(isLoggedIn ? 'nutrition' : 'auth')}>
              <CardContent className="p-0">
                <div className="p-6 pb-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center">
                      <Utensils className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <h3 className="font-bold">Daily Meal Plan</h3>
                      <p className="text-xs text-muted-foreground">Personalized to your goal</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {[
                      { icon: Coffee, name: 'Breakfast', desc: 'Egg White Omelette + Spinach', cal: 180, time: '7:00 AM', color: 'text-yellow-400' },
                      { icon: Sun, name: 'Lunch', desc: 'Grilled Chicken + Brown Rice', cal: 370, time: '12:30 PM', color: 'text-orange-400' },
                      { icon: Cookie, name: 'Snack', desc: 'Protein Shake + Almonds', cal: 207, time: '3:30 PM', color: 'text-purple-400' },
                      { icon: Moon, name: 'Dinner', desc: 'Salmon Fillet + Mixed Salad', cal: 390, time: '7:00 PM', color: 'text-blue-400' },
                    ].map((meal, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.08 }}
                        className="flex items-center gap-3 bg-muted/30 rounded-lg p-3"
                      >
                        <div className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center shrink-0">
                          <meal.icon className={`w-4 h-4 ${meal.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-sm">{meal.name}</p>
                            <span className="text-[10px] text-muted-foreground">{meal.time}</span>
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{meal.desc}</p>
                        </div>
                        <Badge variant="outline" className="text-[10px] border-green-500/30 text-green-400 shrink-0">
                          {meal.cal} kcal
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="px-6 py-3 bg-muted/20 border-t border-border/50 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Total: ~1,147 kcal</span>
                  <span className="text-xs text-primary font-medium flex items-center gap-1">
                    View Full Plan <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Right: Macro Tracking + Water */}
            <div className="space-y-6">
              {/* Macro Cards */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Beef, label: 'Protein', value: '150g', target: '/ 150g', color: 'text-red-400', bg: 'bg-red-500/10', pct: 100 },
                  { icon: Wheat, label: 'Carbs', value: '200g', target: '/ 220g', color: 'text-yellow-400', bg: 'bg-yellow-500/10', pct: 91 },
                  { icon: Apple, label: 'Fats', value: '55g', target: '/ 70g', color: 'text-green-400', bg: 'bg-green-500/10', pct: 79 },
                ].map((macro, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                  >
                    <Card className="bg-card/50 border-border hover:border-primary/30 transition-all cursor-pointer"
                      onClick={() => setCurrentPage(isLoggedIn ? 'nutrition' : 'auth')}>
                      <CardContent className="p-4 text-center">
                        <macro.icon className={`w-5 h-5 ${macro.color} mx-auto mb-2`} />
                        <p className="text-xs text-muted-foreground mb-1">{macro.label}</p>
                        <p className={`text-lg font-bold ${macro.color}`}>{macro.value}</p>
                        <p className="text-[10px] text-muted-foreground">{macro.target}</p>
                        <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${macro.bg.replace('/10', '')}`}
                            style={{ backgroundColor: 'currentColor' }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${macro.pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Water Tracker Preview */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Card className="bg-card/50 border-border hover:border-primary/30 transition-all cursor-pointer"
                  onClick={() => setCurrentPage(isLoggedIn ? 'nutrition' : 'auth')}>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Droplets className="w-5 h-5 text-blue-400" />
                        <span className="font-semibold text-sm">Water Tracker</span>
                      </div>
                      <span className="text-xs text-muted-foreground">1,750 / 2,500 ml</span>
                    </div>
                    <div className="flex justify-center gap-2 mb-3">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-7 h-9 rounded-lg border-2 transition-all ${
                            i < 6
                              ? 'bg-blue-500/30 border-blue-400/60'
                              : 'bg-transparent border-muted-foreground/20'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">70% of daily goal</span>
                      <span className="text-xs text-blue-400 font-medium flex items-center gap-1">
                        Track Water <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Nutrition Feature List */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <Card className="bg-card/50 border-border">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { icon: Target, text: 'Goal-based meal plans' },
                        { icon: TrendingUp, text: 'Macro tracking' },
                        { icon: Droplets, text: 'Hydration monitor' },
                        { icon: Sparkles, text: 'AI meal suggestions' },
                      ].map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center shrink-0">
                            <feature.icon className="w-3.5 h-3.5 text-primary" />
                          </div>
                          <span className="text-muted-foreground">{feature.text}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* AI Coach Feature */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-12">
            <Badge variant="secondary" className="bg-primary/15 text-primary mb-4">
              <Bot className="w-3 h-3 mr-1" />
              AI-Powered
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              Your Personal <span className="gradient-text">AI Coach</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Get real-time fitness advice, workout suggestions, and motivation from your intelligent coach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card/50 border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
              onClick={() => setCurrentPage(isLoggedIn ? 'ai-coach' : 'auth')}>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold">Smart Conversations</h3>
                    <p className="text-xs text-muted-foreground">Context-aware fitness advice</p>
                  </div>
                </div>
                <div className="space-y-3 bg-muted/30 rounded-xl p-4">
                  {[
                    { q: 'What should I eat after leg day?', a: 'Focus on protein + complex carbs...' },
                    { q: 'How to break my bench plateau?', a: 'Try pause reps and progressive overload...' },
                    { q: 'I feel demotivated today', a: 'Remember why you started! Even 20 min...' },
                  ].map((chat, i) => (
                    <div key={i} className="space-y-1.5">
                      <p className="text-xs text-primary font-medium">→ {chat.q}</p>
                      <p className="text-xs text-muted-foreground pl-3">{chat.a}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-4">
              {[
                {
                  icon: Zap,
                  title: 'Daily Suggestions',
                  desc: 'Get personalized workout and meal recommendations every day',
                },
                {
                  icon: TrendingUp,
                  title: 'Progress Tracking',
                  desc: 'AI learns from your progress and adapts recommendations',
                },
                {
                  icon: Award,
                  title: 'Motivation & Streaks',
                  desc: 'Stay consistent with streaks and achievement badges',
                },
              ].map((feature, i) => (
                <Card key={i} className="bg-card/50 border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
                  onClick={() => setCurrentPage(isLoggedIn ? 'dashboard' : 'auth')}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                      <feature.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{feature.title}</h3>
                      <p className="text-xs text-muted-foreground">{feature.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-primary/20 overflow-hidden">
            <CardContent className="p-8 sm:p-12 text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary flex items-center justify-center glow-orange">
                <Flame className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Ready to <span className="gradient-text">Transform</span>?
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Join thousands of athletes who have already started their journey with Prime Forge.
                Your prime body is waiting.
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10 py-6 rounded-xl glow-orange text-base"
                onClick={() => setCurrentPage(isLoggedIn ? 'daily-program' : 'auth')}
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </div>
  )
}
