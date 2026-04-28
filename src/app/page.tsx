'use client'

import { useAppStore, PageView } from '@/store/app-store'
import { Sidebar } from '@/components/prime-forge/sidebar'
import { HomePage } from '@/components/prime-forge/home-page'
import { Dashboard } from '@/components/prime-forge/dashboard'
import { DailyProgram } from '@/components/prime-forge/daily-program'
import { Workouts } from '@/components/prime-forge/workouts'
import { Nutrition } from '@/components/prime-forge/nutrition'
import { AiCoach } from '@/components/prime-forge/ai-coach'
import { AuthModal } from '@/components/prime-forge/auth-modal'
import { cn } from '@/lib/utils'

const pageComponents: Record<PageView, React.ComponentType> = {
  home: HomePage,
  dashboard: Dashboard,
  'daily-program': DailyProgram,
  workouts: Workouts,
  nutrition: Nutrition,
  'ai-coach': AiCoach,
  auth: HomePage,
}

export default function Home() {
  const currentPage = useAppStore((s) => s.currentPage)
  const isLoggedIn = useAppStore((s) => s.isLoggedIn)

  const PageComponent = pageComponents[currentPage] || HomePage

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar />
      <main className={cn(
        "flex-1 overflow-y-auto transition-all duration-300",
        "md:ml-64"
      )}>
        <div className="min-h-screen flex flex-col">
          <div className="flex-1">
            <PageComponent />
          </div>
          <footer className="mt-auto border-t border-border/50 bg-card/50 backdrop-blur-sm px-6 py-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
              <p>© 2024 Prime Forge. Forge Your Prime. 🔥</p>
              <p>AI-Powered Fitness Platform</p>
            </div>
          </footer>
        </div>
      </main>
      {!isLoggedIn && <AuthModal />}
    </div>
  )
}
