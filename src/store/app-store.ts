import { create } from 'zustand'

export type PageView = 'home' | 'dashboard' | 'daily-program' | 'workouts' | 'nutrition' | 'ai-coach' | 'auth'

export interface Exercise {
  name: string
  sets: number
  reps: string
  rest: string
  muscle: string
  instructions?: string
  equipment?: string
}

export interface WorkoutProgram {
  id: string
  name: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  type: 'push' | 'pull' | 'legs' | 'full-body' | 'upper' | 'lower' | 'bro-split'
  exercises: Exercise[]
  duration: number
  calories: number
}

export interface Meal {
  name: string
  time: string
  foods: { name: string; amount: string; calories: number; protein: number; carbs: number; fats: number }[]
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFats: number
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

export interface UserProfile {
  id: string
  email: string
  name: string
  age: number
  height: number
  weight: number
  fitnessGoal: 'lose_fat' | 'gain_muscle' | 'maintain'
  experienceLevel: 'beginner' | 'intermediate' | 'advanced'
  equipment: 'gym' | 'home' | 'both'
  streak: number
  longestStreak: number
  lastWorkoutDate: string
}

export interface Achievement {
  id: string
  type: string
  name: string
  description: string
  earnedAt: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'workout' | 'nutrition' | 'streak' | 'achievement'
  read: boolean
  timestamp: number
}

interface AppState {
  // Navigation
  currentPage: PageView
  setCurrentPage: (page: PageView) => void

  // Auth
  isLoggedIn: boolean
  setIsLoggedIn: (val: boolean) => void

  // User Profile
  userProfile: UserProfile | null
  setUserProfile: (profile: UserProfile) => void
  updateUserProfile: (updates: Partial<UserProfile>) => void

  // Daily Program
  dailyProgram: {
    warmup: Exercise[]
    main: Exercise[]
    cooldown: Exercise[]
    date: string
  } | null
  setDailyProgram: (program: AppState['dailyProgram']) => void

  // Nutrition
  nutritionLog: {
    calories: number
    protein: number
    carbs: number
    fats: number
    water: number
    meals: Meal[]
    date: string
  }
  setNutritionLog: (log: AppState['nutritionLog']) => void
  addMeal: (meal: Meal) => void
  addWater: (ml: number) => void

  // Chat
  chatMessages: ChatMessage[]
  addChatMessage: (message: ChatMessage) => void
  clearChat: () => void

  // Achievements
  achievements: Achievement[]
  setAchievements: (achievements: Achievement[]) => void

  // Favorite Workouts
  favoriteWorkouts: string[]
  toggleFavorite: (workoutId: string) => void

  // Notifications
  notifications: Notification[]
  addNotification: (notification: Notification) => void
  markNotificationRead: (id: string) => void

  // Loading states
  isGeneratingProgram: boolean
  setIsGeneratingProgram: (val: boolean) => void
  isChatLoading: boolean
  setIsChatLoading: (val: boolean) => void

  // Mobile sidebar
  sidebarOpen: boolean
  setSidebarOpen: (val: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  // Navigation
  currentPage: 'home',
  setCurrentPage: (page) => set({ currentPage: page }),

  // Auth
  isLoggedIn: false,
  setIsLoggedIn: (val) => set({ isLoggedIn: val }),

  // User Profile
  userProfile: null,
  setUserProfile: (profile) => set({ userProfile: profile }),
  updateUserProfile: (updates) =>
    set((state) => ({
      userProfile: state.userProfile
        ? { ...state.userProfile, ...updates }
        : null,
    })),

  // Daily Program
  dailyProgram: null,
  setDailyProgram: (program) => set({ dailyProgram: program }),

  // Nutrition
  nutritionLog: {
    calories: 0,
    protein: 0,
    carbs: 0,
    fats: 0,
    water: 0,
    meals: [],
    date: new Date().toISOString().split('T')[0],
  },
  setNutritionLog: (log) => set({ nutritionLog: log }),
  addMeal: (meal) =>
    set((state) => ({
      nutritionLog: {
        ...state.nutritionLog,
        calories: state.nutritionLog.calories + meal.totalCalories,
        protein: state.nutritionLog.protein + meal.totalProtein,
        carbs: state.nutritionLog.carbs + meal.totalCarbs,
        fats: state.nutritionLog.fats + meal.totalFats,
        meals: [...state.nutritionLog.meals, meal],
      },
    })),
  addWater: (ml) =>
    set((state) => ({
      nutritionLog: {
        ...state.nutritionLog,
        water: state.nutritionLog.water + ml,
      },
    })),

  // Chat
  chatMessages: [],
  addChatMessage: (message) =>
    set((state) => ({
      chatMessages: [...state.chatMessages, message],
    })),
  clearChat: () => set({ chatMessages: [] }),

  // Achievements
  achievements: [],
  setAchievements: (achievements) => set({ achievements }),

  // Favorite Workouts
  favoriteWorkouts: [],
  toggleFavorite: (workoutId) =>
    set((state) => ({
      favoriteWorkouts: state.favoriteWorkouts.includes(workoutId)
        ? state.favoriteWorkouts.filter((id) => id !== workoutId)
        : [...state.favoriteWorkouts, workoutId],
    })),

  // Notifications
  notifications: [],
  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],
    })),
  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),

  // Loading states
  isGeneratingProgram: false,
  setIsGeneratingProgram: (val) => set({ isGeneratingProgram: val }),
  isChatLoading: false,
  setIsChatLoading: (val) => set({ isChatLoading: val }),

  // Mobile sidebar
  sidebarOpen: false,
  setSidebarOpen: (val) => set({ sidebarOpen: val }),
}))
