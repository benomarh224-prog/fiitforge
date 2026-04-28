'use client'

import { useState, useRef, useEffect } from 'react'
import { useAppStore, ChatMessage } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Bot,
  Send,
  User,
  Sparkles,
  Trash2,
  Dumbbell,
  Utensils,
  Brain,
  Heart,
  Zap,
  Loader2,
  MessageCircle,
  ArrowRight,
} from 'lucide-react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

const quickPrompts = [
  { icon: Dumbbell, label: 'Suggest a workout', prompt: 'Suggest a quick workout for today based on my goals' },
  { icon: Utensils, label: 'What should I eat?', prompt: 'What should I eat after my workout today?' },
  { icon: Brain, label: 'How to improve form?', prompt: 'How can I improve my squat form?' },
  { icon: Heart, label: 'Motivate me!', prompt: 'I need some motivation to keep going with my fitness journey' },
  { icon: Zap, label: 'Break my plateau', prompt: 'I\'ve hit a plateau in my bench press. How can I break through it?' },
]

export function AiCoach() {
  const { userProfile, chatMessages, addChatMessage, clearChat, isChatLoading, setIsChatLoading } = useAppStore()
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [chatMessages])

  const sendMessage = async (message?: string) => {
    const text = message || input.trim()
    if (!text || isChatLoading) return

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    }
    addChatMessage(userMsg)
    setInput('')
    setIsChatLoading(true)

    try {
      const chatHistory = chatMessages.slice(-10).map((m) => ({
        role: m.role,
        content: m.content,
      }))

      const res = await fetch('/api/ai-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          userProfile: userProfile ? {
            name: userProfile.name,
            age: userProfile.age,
            height: userProfile.height,
            weight: userProfile.weight,
            fitnessGoal: userProfile.fitnessGoal,
            experienceLevel: userProfile.experienceLevel,
            equipment: userProfile.equipment,
            streak: userProfile.streak,
          } : null,
          chatHistory,
        }),
      })

      const data = await res.json()

      if (data.response) {
        const aiMsg: ChatMessage = {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: data.response,
          timestamp: Date.now(),
        }
        addChatMessage(aiMsg)
      } else {
        toast.error('AI Coach had trouble responding. Try again!')
      }
    } catch (error) {
      toast.error('Failed to connect to AI Coach')
    } finally {
      setIsChatLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 pt-20 md:pt-8 h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between mb-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center glow-orange">
            <Bot className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">AI Coach</h1>
            <p className="text-xs text-muted-foreground">Your personal fitness assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-primary/15 text-primary text-xs">
            <Sparkles className="w-3 h-3 mr-1" />
            Powered by AI
          </Badge>
          {chatMessages.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-destructive"
              onClick={() => {
                clearChat()
                toast.success('Chat cleared')
              }}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </motion.div>

      {/* Chat Area */}
      <Card className="bg-card/50 border-border flex-1 flex flex-col overflow-hidden min-h-0">
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 space-y-4"
        >
          {chatMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6 py-8">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-20 h-20 rounded-2xl bg-primary/15 flex items-center justify-center mb-4 mx-auto">
                  <Bot className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-xl font-bold mb-2">Hey, {userProfile?.name || 'Athlete'}! 👋</h2>
                <p className="text-sm text-muted-foreground max-w-md">
                  I&apos;m your Prime Forge AI Coach. Ask me anything about fitness, nutrition,
                  workouts, or just need some motivation — I&apos;m here for you!
                </p>
              </motion.div>

              {/* Quick prompts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg">
                {quickPrompts.map((prompt, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-primary/10 border border-transparent hover:border-primary/30 transition-all text-left"
                    onClick={() => sendMessage(prompt.prompt)}
                  >
                    <prompt.icon className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm">{prompt.label}</span>
                    <ArrowRight className="w-3 h-3 text-muted-foreground ml-auto" />
                  </motion.button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {chatMessages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-tr-sm'
                        : 'bg-muted/50 border border-border/50 rounded-tl-sm'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                    <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-primary-foreground/60' : 'text-muted-foreground'}`}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center shrink-0 mt-1">
                      <User className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isChatLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                  <div className="bg-muted/50 border border-border/50 rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-border p-4">
          {chatMessages.length === 0 && (
            <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
              {quickPrompts.slice(0, 3).map((prompt, i) => (
                <button
                  key={i}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 text-xs whitespace-nowrap hover:bg-primary/10 transition-all"
                  onClick={() => sendMessage(prompt.prompt)}
                >
                  <prompt.icon className="w-3 h-3 text-primary" />
                  {prompt.label}
                </button>
              ))}
            </div>
          )}
          <div className="flex gap-3">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask your AI Coach anything..."
              className="flex-1 bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-muted-foreground"
              disabled={isChatLoading}
            />
            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 glow-orange"
              onClick={() => sendMessage()}
              disabled={!input.trim() || isChatLoading}
            >
              {isChatLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
