'use client'

import { useAppStore, PageView } from '@/store/app-store'
import { cn } from '@/lib/utils'
import {
  Home,
  User,
  Zap,
  Dumbbell,
  Utensils,
  Bot,
  Menu,
  X,
  Flame,
  Trophy,
  Bell,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useState } from 'react'

const navItems: { icon: React.ElementType; label: string; page: PageView }[] = [
  { icon: Home, label: 'Home', page: 'home' },
  { icon: User, label: 'Dashboard', page: 'dashboard' },
  { icon: Zap, label: 'Daily Program', page: 'daily-program' },
  { icon: Dumbbell, label: 'Workouts', page: 'workouts' },
  { icon: Utensils, label: 'Nutrition', page: 'nutrition' },
  { icon: Bot, label: 'AI Coach', page: 'ai-coach' },
]

export function Sidebar() {
  const { currentPage, setCurrentPage, sidebarOpen, setSidebarOpen, userProfile, isLoggedIn, notifications } = useAppStore()
  const streak = userProfile?.streak || 0
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <>
      {/* Mobile header */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-card/95 backdrop-blur-md border-b border-border md:hidden">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Flame className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg gradient-text">Prime Forge</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative" onClick={() => {}}>
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive text-[10px] text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-full w-64 bg-card/95 backdrop-blur-md border-r border-border transition-transform duration-300 flex flex-col",
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center glow-orange">
            <Flame className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-lg gradient-text">Prime Forge</h1>
            <p className="text-[10px] text-muted-foreground tracking-widest uppercase">Forge Your Prime</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = currentPage === item.page
            return (
              <button
                key={item.page}
                onClick={() => {
                  setCurrentPage(item.page)
                  setSidebarOpen(false)
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-primary/15 text-primary glow-orange"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive && "text-primary")} />
                {item.label}
                {item.page === 'ai-coach' && (
                  <Badge variant="secondary" className="ml-auto text-[10px] px-1.5 py-0 bg-primary/20 text-primary">
                    AI
                  </Badge>
                )}
              </button>
            )
          })}
        </nav>

        {/* Streak & Achievements */}
        {isLoggedIn && (
          <div className="px-4 pb-4 space-y-3">
            <div className="bg-muted/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Current Streak</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-primary">{streak}</span>
                <span className="text-xs text-muted-foreground">days</span>
              </div>
            </div>
            <div className="bg-muted/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Achievements</span>
              </div>
              <div className="flex gap-1.5">
                {['🥉', '🥈', '🥇', '💎'].map((emoji, i) => (
                  <span
                    key={i}
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center text-sm",
                      i < Math.min(streak, 3) ? "bg-primary/20" : "bg-muted/50 opacity-40"
                    )}
                  >
                    {emoji}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* User info */}
        {isLoggedIn && userProfile && (
          <div className="px-4 pb-4">
            <div className="flex items-center gap-3 px-4 py-3 bg-muted/50 rounded-xl">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-bold">
                {userProfile.name?.charAt(0)?.toUpperCase() || 'A'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{userProfile.name}</p>
                <p className="text-xs text-muted-foreground truncate">{userProfile.fitnessGoal} • {userProfile.experienceLevel}</p>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
