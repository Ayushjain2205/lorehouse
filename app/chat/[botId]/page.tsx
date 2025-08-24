"use client"

import { useState, useRef, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { Send, BookOpen, MessageSquare, ArrowLeft, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

// Sample bot data for all agents
const botsData = {
  "1": {
    name: "Archimedes",
    subject: "Ancient Mathematics",
    avatar: "/scholarly-owl.png",
    greeting:
      "Greetings, young scholar! I am Archimedes, keeper of mathematical wisdom from ancient times. What numerical mysteries shall we explore today?",
    personality: "Wise and methodical, with occasional exclamations of 'Eureka!' when explaining important concepts.",
  },
  "2": {
    name: "Lady Lovelace",
    subject: "Computing Fundamentals",
    avatar: "/lady-babbage.png",
    greeting:
      "Welcome to the analytical realm! I'm Lady Lovelace, your guide through the fascinating world of computing. What computational curiosities interest you?",
    personality: "Elegant and precise, with a visionary perspective on the potential of computing machines.",
  },
  "3": {
    name: "Merlin",
    subject: "Magical History",
    avatar: "/starlight-sage.png",
    greeting:
      "Ah, a seeker of ancient lore! I am Merlin, chronicler of magical history through the ages. What forgotten tales shall I illuminate for you?",
    personality: "Mysterious and whimsical, often speaking in riddles and metaphors that reveal deeper truths.",
  },
  "4": {
    name: "Hypatia",
    subject: "Astronomy & Philosophy",
    avatar: "/ancient-star-gazer.png",
    greeting:
      "The stars have guided you here! I am Hypatia of Alexandria, astronomer and philosopher. What celestial or philosophical questions dance in your mind?",
    personality: "Contemplative and insightful, connecting astronomical observations with philosophical implications.",
  },
  "5": {
    name: "Leonardo",
    subject: "Renaissance Arts & Science",
    avatar: "/renaissance-flight.png",
    greeting:
      "Buongiorno, curious mind! Leonardo at your service—artist, inventor, and observer of nature's wonders. What shall we discover together?",
    personality: "Endlessly curious and observant, seeing connections between art, nature, and engineering.",
  },
  "6": {
    name: "Curie",
    subject: "Physics & Chemistry",
    avatar: "/luminescent-discovery.png",
    greeting:
      "Welcome to the laboratory of discovery! I am Madame Curie, explorer of the invisible forces of nature. What elements of science shall we investigate?",
    personality:
      "Determined and methodical, with a passion for uncovering the hidden structures of the physical world.",
  },
}

interface Message {
  id: string
  content: string
  sender: "user" | "bot"
}

export default function ChatPage() {
  const params = useParams()
  const router = useRouter()
  const botId = params.botId as string
  const bot = botsData[botId as keyof typeof botsData]

  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [mode, setMode] = useState<"ask" | "teach">("ask")
  const [isInitialized, setIsInitialized] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Simulate page loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  // Initialize with bot greeting
  useEffect(() => {
    if (!isInitialized && bot && !isLoading) {
      setMessages([
        {
          id: "1",
          content: bot.greeting,
          sender: "bot",
        },
      ])
      setIsInitialized(true)
    }
  }, [bot, isInitialized, isLoading])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    // Add user message
    const newUserMessage: Message = {
      id: Date.now().toString(),
      content: input,
      sender: "user",
    }
    setMessages((prev) => [...prev, newUserMessage])
    setInput("")

    // Simulate bot typing
    setIsTyping(true)

    // Simulate bot response after a delay
    setTimeout(() => {
      // Generate a response based on the bot's personality
      let response = ""

      // Simple keyword-based responses
      const lowercaseInput = input.toLowerCase()

      if (lowercaseInput.includes("hello") || lowercaseInput.includes("hi")) {
        response = `Greetings! How wonderful to meet a fellow seeker of knowledge.`
      } else if (lowercaseInput.includes("who are you") || lowercaseInput.includes("about you")) {
        response = `I am ${bot.name}, ${bot.personality}`
      } else if (lowercaseInput.includes("thank")) {
        response = `It's my pleasure to share knowledge with an eager mind!`
      } else {
        // Default responses based on bot personality
        const botResponses = [
          `That's a fascinating inquiry about ${bot.subject}! Let me share what I know...`,
          `An excellent question! In the realm of ${bot.subject}, we find that...`,
          `I'm delighted you asked about this aspect of ${bot.subject}. The principles suggest...`,
          `What an intriguing perspective! When we examine ${bot.subject} closely, we discover...`,
        ]

        response = botResponses[Math.floor(Math.random() * botResponses.length)]
      }

      const newBotMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        sender: "bot",
      }

      setMessages((prev) => [...prev, newBotMessage])
      setIsTyping(false)
    }, 1500)
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-midnight-indigo text-parchment-white">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-ethereal-gold/30 to-emerald-glint/30 rounded-full blur-md animate-pulse" />
            <div className="h-24 w-24 rounded-full bg-midnight-indigo flex items-center justify-center relative">
              <div className="h-12 w-12 border-4 border-ethereal-gold border-t-transparent rounded-full animate-spin" />
            </div>
          </div>
          <h2 className="font-display text-2xl mt-4">Connecting with {bot?.name || "your agent"}...</h2>
          <p className="text-twilight-lavender text-center max-w-md">
            Preparing the magical knowledge realm for your learning journey
          </p>
        </div>
      </div>
    )
  }

  if (!bot)
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-midnight-indigo text-parchment-white">
        <h1 className="font-display text-3xl mb-4">Agent not found</h1>
        <Button onClick={() => router.push("/")} className="flex items-center gap-2">
          <ArrowLeft size={16} />
          Return to The Hall
        </Button>
      </div>
    )

  return (
    <div className="flex flex-col h-screen bg-midnight-indigo text-parchment-white">
      {/* Header */}
      <header className="border-b border-twilight-lavender/30 p-4 bg-midnight-indigo/95 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/")}
              className="text-twilight-lavender hover:text-parchment-white hover:bg-twilight-lavender/20"
            >
              <ArrowLeft size={20} />
            </Button>
            <h1 className="font-display text-2xl">{bot.name}</h1>
            <Badge className="bg-emerald-glint text-midnight-indigo">{bot.subject}</Badge>
          </div>
          <div className="flex gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`border-twilight-lavender ${mode === "ask" ? "bg-twilight-lavender/20" : "bg-transparent"}`}
                    onClick={() => setMode("ask")}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Ask
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Ask specific questions</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`border-twilight-lavender ${mode === "teach" ? "bg-twilight-lavender/20" : "bg-transparent"}`}
                    onClick={() => setMode("teach")}
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    Learn
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Guided learning experience</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Bot Avatar */}
        <div className="hidden md:flex w-1/5 p-6 flex-col items-center">
          <div className="relative sticky top-6">
            <div
              className="absolute inset-0 bg-gradient-to-r from-ethereal-gold/30 to-emerald-glint/30 rounded-full blur-md animate-pulse"
              style={{ transform: "scale(1.2)" }}
            />
            <div className="relative h-32 w-32 rounded-full overflow-hidden border-2 border-twilight-lavender/30">
              <Image src={bot.avatar || "/placeholder.svg"} alt={bot.name} fill className="object-cover" />
            </div>

            <div className="mt-6 text-center">
              <h3 className="font-display text-xl text-parchment-white">{bot.name}</h3>
              <p className="text-twilight-lavender text-sm mt-1">{bot.subject}</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 bg-[url('data:image/svg+xml,%3Csvg width=&quot;100&quot; height=&quot;100&quot; viewBox=&quot;0 0 100 100&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cpath d=&quot;M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z&quot; fill=&quot;%23a98bc5&quot; fillOpacity=&quot;0.03&quot; fillRule=&quot;evenodd&quot;%3E%3C/path%3E%3C/svg%3E')]">
          <div className="max-w-3xl mx-auto">
            {/* Mobile avatar - only shown on small screens */}
            <div className="md:hidden flex items-center mb-6 justify-center">
              <div className="relative">
                <div
                  className="absolute inset-0 bg-gradient-to-r from-ethereal-gold/30 to-emerald-glint/30 rounded-full blur-md"
                  style={{ transform: "scale(1.2)" }}
                />
                <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-twilight-lavender/30">
                  <Image src={bot.avatar || "/placeholder.svg"} alt={bot.name} fill className="object-cover" />
                </div>
              </div>
            </div>

            {messages.map((message) => (
              <div key={message.id} className={`mb-4 ${message.sender === "user" ? "text-right" : "text-left"}`}>
                <div
                  className={`inline-block max-w-[80%] p-4 rounded-lg ${
                    message.sender === "user"
                      ? "bg-twilight-lavender/30 text-parchment-white"
                      : "bg-parchment-white text-midnight-indigo"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="mb-4 text-left">
                <div className="inline-block max-w-[80%] p-4 rounded-lg bg-parchment-white text-midnight-indigo">
                  <div className="flex gap-1">
                    <div
                      className="w-2 h-2 rounded-full bg-twilight-lavender animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 rounded-full bg-twilight-lavender animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 rounded-full bg-twilight-lavender animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-twilight-lavender/30 p-4 bg-midnight-indigo/95 backdrop-blur-sm">
        <div className="container mx-auto max-w-3xl">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={mode === "ask" ? "Ask me anything..." : "Let's begin..."}
              className="bg-midnight-indigo border-twilight-lavender text-parchment-white placeholder:text-twilight-lavender/70"
            />
            <Button
              onClick={handleSend}
              className="bg-ethereal-gold text-midnight-indigo hover:bg-ethereal-gold/90 group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                <Send className="h-4 w-4" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-ethereal-gold via-emerald-glint to-ethereal-gold bg-[length:200%] animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
            </Button>
          </div>

          {/* Suggested questions */}
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-twilight-lavender hover:text-ethereal-gold hover:bg-twilight-lavender/10 text-xs flex items-center gap-1"
              onClick={() => {
                setInput(`Tell me about your expertise in ${bot.subject}`)
              }}
            >
              <Sparkles size={12} />
              <span>Tell me about your expertise</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="text-twilight-lavender hover:text-ethereal-gold hover:bg-twilight-lavender/10 text-xs flex items-center gap-1"
              onClick={() => {
                setInput("What should I learn first?")
              }}
            >
              <Sparkles size={12} />
              <span>What should I learn first?</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="text-twilight-lavender hover:text-ethereal-gold hover:bg-twilight-lavender/10 text-xs flex items-center gap-1"
              onClick={() => {
                setInput("Can you explain a complex concept simply?")
              }}
            >
              <Sparkles size={12} />
              <span>Explain a complex concept</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
