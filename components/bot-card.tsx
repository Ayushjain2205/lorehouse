"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageSquare } from "lucide-react"

interface BotCardProps {
  bot: {
    id: string
    name: string
    subject: string
    avatar: string
    category?: string
    difficulty?: string
    rating?: number
    interactions?: number
    description?: string
  }
}

export default function BotCard({ bot }: BotCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 })
  const [mouseLeaveDelay, setMouseLeaveDelay] = useState<NodeJS.Timeout | null>(null)

  // Handle mouse movement for 3D effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()

    // Calculate mouse position relative to card
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Calculate rotation based on mouse position - more pronounced effect
    const rotateY = (x / rect.width - 0.5) * 20 // -10 to 10 degrees
    const rotateX = (y / rect.height - 0.5) * -20 // 10 to -10 degrees

    // Calculate glow position (as percentage)
    const glowX = (x / rect.width) * 100
    const glowY = (y / rect.height) * 100

    setRotation({ x: rotateX, y: rotateY })
    setGlowPosition({ x: glowX, y: glowY })
  }

  // Handle mouse enter with a slight delay for smoother effect
  const handleMouseEnter = () => {
    if (mouseLeaveDelay) {
      clearTimeout(mouseLeaveDelay)
      setMouseLeaveDelay(null)
    }
    setIsHovered(true)
  }

  // Reset card position when mouse leaves with a slight delay
  const handleMouseLeave = () => {
    const delay = setTimeout(() => {
      setIsHovered(false)
      setRotation({ x: 0, y: 0 })
      setGlowPosition({ x: 50, y: 50 })
    }, 100) // Small delay for smoother transition

    setMouseLeaveDelay(delay)
  }

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (mouseLeaveDelay) {
        clearTimeout(mouseLeaveDelay)
      }
    }
  }, [mouseLeaveDelay])

  // Generate a description if none is provided
  const description = bot.description || `Your guide to ${bot.subject} knowledge and wisdom.`

  // Generate random interaction count if none provided
  const interactions = bot.interactions || Math.floor(Math.random() * 900) + 100 + "k"

  return (
    <div
      ref={cardRef}
      className="perspective-1500 w-full"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Link href={`/chat/${bot.id}`} className="block">
        <Card
          className={`bg-midnight-indigo border-twilight-lavender/30 overflow-hidden transition-all duration-300 relative transform-style-3d ${
            isHovered ? "shadow-[0_0_30px_rgba(169,139,197,0.4)]" : ""
          }`}
          style={{
            transform: isHovered
              ? `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1.02, 1.02, 1.02)`
              : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
            transition: "transform 0.3s ease-out",
          }}
        >
          {/* Mouse glow effect */}
          {isHovered && (
            <div
              className="absolute pointer-events-none w-[200%] h-[200%] bg-gradient-radial from-ethereal-gold/20 to-transparent opacity-0 transition-opacity duration-300 ease-out"
              style={{
                opacity: isHovered ? 0.8 : 0,
                left: `${glowPosition.x - 100}%`,
                top: `${glowPosition.y - 100}%`,
                transform: "translate(0, 0)",
              }}
            />
          )}

          <CardContent className="p-3 flex items-center gap-3">
            {/* Avatar with aura */}
            <div
              className="relative transform-style-3d flex-shrink-0"
              style={{ transform: isHovered ? "translateZ(30px)" : "translateZ(0)" }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-r from-ethereal-gold/40 to-emerald-glint/40 rounded-full blur-md transition-opacity duration-500 ${
                  isHovered ? "opacity-90 scale-125" : "opacity-30 scale-110"
                }`}
              />
              <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-twilight-lavender/30">
                <Image src={bot.avatar || "/placeholder.svg"} alt={bot.name} fill className="object-cover" />
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex flex-col">
                <div className="flex items-center justify-between">
                  <h3
                    className="font-display text-lg text-parchment-white transform-style-3d truncate"
                    style={{ transform: isHovered ? "translateZ(40px)" : "translateZ(0)" }}
                  >
                    {bot.name}
                  </h3>

                  {bot.category && (
                    <Badge
                      className="bg-twilight-lavender/20 text-twilight-lavender transform-style-3d text-xs ml-1 flex-shrink-0"
                      style={{ transform: isHovered ? "translateZ(35px)" : "translateZ(0)" }}
                    >
                      {bot.category}
                    </Badge>
                  )}
                </div>

                <p className="text-xs text-twilight-lavender/70">
                  By <span className="text-twilight-lavender">LoreHouse</span>
                </p>
              </div>

              <p
                className="text-parchment-white text-sm my-1 transform-style-3d line-clamp-2"
                style={{ transform: isHovered ? "translateZ(25px)" : "translateZ(0)" }}
              >
                {description}
              </p>

              {/* Interactions count */}
              <div
                className="flex items-center gap-1 text-xs text-twilight-lavender transform-style-3d mt-1"
                style={{ transform: isHovered ? "translateZ(20px)" : "translateZ(0)" }}
              >
                <MessageSquare className="h-3 w-3" />
                <span>{interactions}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  )
}
