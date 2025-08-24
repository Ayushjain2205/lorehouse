"use client";

import type React from "react";

import { useState, useRef } from "react";
import { Sparkles, Heart, BookOpen, Users, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Sample character data showing evolution
const sampleCharacters = [
  {
    id: "1",
    name: "Lumina the Starweaver",
    originLore:
      "Born from stardust and ancient cosmic whispers, Lumina began as a simple constellation pattern in the night sky.",
    currentLore:
      "Now a celestial guardian who weaves the fabric of reality, Lumina has discovered the power to bend time itself.",
    originImage: "/ancient-star-gazer.png",
    currentImage: "/starlight-sage.png",
    evolutionStage: "Chapter 3",
    rarity: "Legendary",
  },
  {
    id: "2",
    name: "Merlin the Timeless",
    originLore:
      "A young apprentice who found an ancient spellbook in the ruins of a forgotten library.",
    currentLore:
      "Transformed into an immortal sage who guards the secrets of time magic and mentors new generations of wizards.",
    originImage: "/scholarly-owl.png",
    currentImage: "/starlight-sage.png",
    evolutionStage: "Chapter 5",
    rarity: "Epic",
  },
];

// How it works steps
const howItWorks = [
  {
    step: 1,
    title: "Mint Your Base Character",
    description:
      "Choose from unique AI-generated archetypes, each with their own origin story and starting appearance.",
    icon: Sparkles,
  },
  {
    step: 2,
    title: "Watch Evolution Unfold",
    description:
      "Your character grows through regular updates - new art, expanded lore, and unexpected story developments.",
    icon: Heart,
  },
  {
    step: 3,
    title: "Shape Their Destiny",
    description:
      "Make choices that influence your character's path and contribute to the shared universe lore.",
    icon: BookOpen,
  },
];

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <main
      className="min-h-screen bg-midnight-indigo text-parchment-white relative overflow-hidden"
      ref={containerRef}
      onMouseMove={handleMouseMove}
    >
      {/* Ambient background glow */}
      <div
        className="pointer-events-none fixed bg-gradient-to-r from-ethereal-gold/10 via-emerald-glint/10 to-twilight-lavender/10 rounded-full blur-3xl opacity-30 transition-all duration-300 ease-out"
        style={{
          width: "40vw",
          height: "40vw",
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Hero Section */}
      <div className="relative w-full h-[600px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/magical-library.png"
            alt="Magical Library Background"
            fill
            className="object-cover"
            priority
          />

          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-midnight-indigo via-midnight-indigo/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-midnight-indigo/90 z-10" />

          {/* Vignette effect */}
          <div className="absolute inset-0 z-10 bg-gradient-radial from-transparent to-midnight-indigo/50 opacity-70" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 z-20 flex flex-col md:flex-row items-center">
          {/* Left side - Text */}
          <div className="w-full md:w-1/2 mb-8 md:mb-0 pr-0 md:pr-8">
            <h1 className="font-display text-4xl md:text-6xl mb-6">
              Living Lore Collection
            </h1>
            <p className="text-lg text-twilight-lavender/90 mb-8 max-w-lg">
              Own a living character that writes its own destiny. Dynamic NFTs
              that evolve over time with both visual transformations and story
              expansions.
            </p>
            <Link href="/mint">
              <Button className="bg-ethereal-gold text-midnight-indigo hover:bg-ethereal-gold/90 px-8 py-6 text-lg font-display">
                <Sparkles className="h-5 w-5 mr-2" />
                Mint Your Character
              </Button>
            </Link>
          </div>

          {/* Right side - Character Preview */}
          <div className="w-full md:w-1/2">
            <Card className="bg-midnight-indigo/80 border-twilight-lavender/30 backdrop-blur-sm">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-xl text-ethereal-gold">
                  {sampleCharacters[0].name}
                </CardTitle>
                <div className="flex items-center justify-center gap-2 text-sm text-twilight-lavender">
                  <span className="px-2 py-1 bg-twilight-lavender/20 rounded-full">
                    {sampleCharacters[0].rarity}
                  </span>
                  <span>•</span>
                  <span>{sampleCharacters[0].evolutionStage}</span>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-xs text-twilight-lavender mb-2">
                      Origin
                    </p>
                    <div className="relative w-20 h-20 mx-auto rounded-lg overflow-hidden border border-twilight-lavender/30">
                      <Image
                        src={sampleCharacters[0].originImage}
                        alt="Origin"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-twilight-lavender mb-2">
                      Current
                    </p>
                    <div className="relative w-20 h-20 mx-auto rounded-lg overflow-hidden border-2 border-ethereal-gold/50 shadow-[0_0_15px_rgba(255,212,121,0.3)]">
                      <Image
                        src={sampleCharacters[0].currentImage}
                        alt="Current"
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-ethereal-gold/20 to-transparent opacity-60"></div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-parchment-white/90">
                    <strong>Origin:</strong> {sampleCharacters[0].originLore}
                  </p>
                  <p className="text-ethereal-gold">
                    <strong>Evolution:</strong>{" "}
                    {sampleCharacters[0].currentLore}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* How It Works Section */}
        <div className="mb-16">
          <h2 className="font-display text-3xl text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((step) => {
              const Icon = step.icon;
              return (
                <Card
                  key={step.step}
                  className="bg-midnight-indigo border-twilight-lavender/30 text-center"
                >
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-ethereal-gold to-emerald-glint rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-midnight-indigo" />
                    </div>
                    <h3 className="font-display text-xl mb-3">{step.title}</h3>
                    <p className="text-twilight-lavender">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-ethereal-gold/10 to-emerald-glint/10 border-ethereal-gold/30">
            <CardContent className="p-8">
              <h2 className="font-display text-3xl mb-4">
                Join the Living Universe
              </h2>
              <p className="text-twilight-lavender text-lg mb-6 max-w-2xl mx-auto">
                Every character contributes to the shared lore. Watch as
                alliances form, rivalries develop, and epic stories unfold
                across the entire collection.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/mint">
                  <Button className="bg-ethereal-gold text-midnight-indigo hover:bg-ethereal-gold/90 px-8 py-6 text-lg">
                    <Sparkles className="h-5 w-5 mr-2" />
                    Mint Your Character
                  </Button>
                </Link>
                <Link href="/lore-world">
                  <Button
                    variant="outline"
                    className="border-twilight-lavender text-twilight-lavender hover:bg-twilight-lavender/20 px-8 py-6 text-lg"
                  >
                    <BookOpen className="h-5 w-5 mr-2" />
                    Explore Lore World
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
