"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

interface HeroCardProps {
  agent: {
    id: string
    name: string
    avatar: string
    greeting: string
  }
}

export default function HeroCard({ agent }: HeroCardProps) {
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
    const rotateY = (x / rect.width - 0.5) * 25 // -12.5 to 12.5 degrees
    const rotateX = (y / rect.height - 0.5) * -25 // 12.5 to -12.5 degrees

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

  return (
    <div
      ref={cardRef}
      className="perspective-1500 w-full"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Link href={`/chat/${agent.id}`} className="block">
        <Card
          className={`bg-midnight-indigo/80 backdrop-blur-sm border-twilight-lavender/30 overflow-hidden transition-all duration-300 relative transform-style-3d ${
            isHovered ? "shadow-[0_0_30px_rgba(169,139,197,0.4)]" : ""
          }`}
          style={{
            transform: isHovered
              ? `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1.05, 1.05, 1.05)`
              : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
            transition: "transform 0.3s ease-out",
          }}
        >
          {/* Mouse glow effect */}
          {isHovered && (
            <div
              className="absolute pointer-events-none w-[200%] h-[200%] bg-gradient-radial from-ethereal-gold/30 to-transparent opacity-0 transition-opacity duration-300 ease-out"
              style={{
                opacity: isHovered ? 0.8 : 0,
                left: `${glowPosition.x - 100}%`,
                top: `${glowPosition.y - 100}%`,
                transform: "translate(0, 0)",
              }}
            />
          )}

          <CardContent className="p-3">
            <div className="flex items-center gap-3">
              {/* Avatar with aura */}
              <div
                className="relative flex-shrink-0 transform-style-3d"
                style={{ transform: isHovered ? "translateZ(50px)" : "translateZ(0)" }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-r from-ethereal-gold/40 to-emerald-glint/40 rounded-full blur-md transition-opacity duration-500 ${
                    isHovered ? "opacity-90 scale-125" : "opacity-30 scale-110"
                  }`}
                />
                <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-twilight-lavender/30">
                  <Image src={agent.avatar || "/placeholder.svg"} alt={agent.name} fill className="object-cover" />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h3
                    className="font-display text-lg text-ethereal-gold truncate transform-style-3d"
                    style={{ transform: isHovered ? "translateZ(40px)" : "translateZ(0)" }}
                  >
                    {agent.name}
                  </h3>
                </div>

                <p
                  className="text-parchment-white text-sm mb-2 line-clamp-2 transform-style-3d"
                  style={{ transform: isHovered ? "translateZ(30px)" : "translateZ(0)" }}
                >
                  {agent.greeting}
                </p>

                {/* Reply text */}
                <div
                  className="flex justify-end items-center w-full mt-auto transform-style-3d"
                  style={{ transform: isHovered ? "translateZ(20px)" : "translateZ(0)" }}
                >
                  <span className="text-twilight-lavender text-sm">Reply...</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  )
}
