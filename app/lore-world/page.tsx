"use client";

import type React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Users, Heart, Zap, Crown, Shield } from "lucide-react";

// Sample world data with existing characters
const existingCharacters = [
  {
    id: "1",
    name: "Lumina the Starweaver",
    archetype: "The Sage",
    rarity: "Epic",
    mintDate: "2024-01-15",
    tokenId: "0x1234...5678",
    currentImage: "/starlight-sage.png",
    originImage: "/ancient-star-gazer.png",
    evolutionStage: "Chapter 3",
    isAlive: true,
    price: "0.5 ETH",
    owner: "0x1234...5678",
    stats: {
      power: 85,
      wisdom: 95,
      charisma: 70,
      evolution: 75,
    },
    lore: [
      {
        chapter: "Genesis",
        title: "Birth of a Star",
        date: "2024-01-15",
        content:
          "Born from stardust and ancient cosmic whispers, Lumina began as a simple constellation pattern in the night sky.",
        image: "/ancient-star-gazer.png",
        type: "origin",
      },
      {
        chapter: "Chapter 3",
        title: "Weaver of Reality",
        date: "2024-04-01",
        content:
          "Lumina has discovered the power to bend time itself. The constellation now exists in multiple temporal states simultaneously.",
        image: "/starlight-sage.png",
        type: "current",
      },
    ],
  },
  {
    id: "2",
    name: "Merlin the Timeless",
    archetype: "The Mage",
    rarity: "Rare",
    mintDate: "2024-01-10",
    tokenId: "0x8765...4321",
    currentImage: "/starlight-sage.png",
    originImage: "/scholarly-owl.png",
    evolutionStage: "Chapter 5",
    isAlive: true,
    price: "0.8 ETH",
    owner: "0x8765...4321",
    stats: {
      power: 90,
      wisdom: 100,
      charisma: 85,
      evolution: 100,
    },
    lore: [
      {
        chapter: "Genesis",
        title: "The Apprentice's Discovery",
        date: "2024-01-10",
        content:
          "A young apprentice who found an ancient spellbook in the ruins of a forgotten library.",
        image: "/scholarly-owl.png",
        type: "origin",
      },
      {
        chapter: "Chapter 5",
        title: "Mentor to Generations",
        date: "2024-04-15",
        content:
          "Now an immortal sage who guards the secrets of time magic and mentors new generations of wizards.",
        image: "/starlight-sage.png",
        type: "current",
      },
    ],
  },
  {
    id: "3",
    name: "Athena the Wise",
    archetype: "The Sage",
    rarity: "Rare",
    mintDate: "2024-02-01",
    tokenId: "0x9999...8888",
    currentImage: "/lumina-guide.png",
    originImage: "/wise-scribe.png",
    evolutionStage: "Chapter 2",
    isAlive: true,
    price: "0.6 ETH",
    owner: "0x9999...8888",
    stats: {
      power: 75,
      wisdom: 90,
      charisma: 80,
      evolution: 40,
    },
    lore: [
      {
        chapter: "Genesis",
        title: "Oracle of the Grove",
        date: "2024-02-01",
        content:
          "A simple village girl who discovered she could speak to ancient spirits dwelling in the old oak trees.",
        image: "/wise-scribe.png",
        type: "origin",
      },
      {
        chapter: "Chapter 2",
        title: "Nature's Voice",
        date: "2024-04-10",
        content:
          "Now the Oracle of the Sacred Grove, Athena communes with nature itself and can see into the past and future.",
        image: "/lumina-guide.png",
        type: "current",
      },
    ],
  },
  {
    id: "4",
    name: "Leonardo the Polymath",
    archetype: "The Noble",
    rarity: "Uncommon",
    mintDate: "2024-03-01",
    tokenId: "0x7777...6666",
    currentImage: "/renaissance-flight.png",
    originImage: "/renaissance-flight.png",
    evolutionStage: "Chapter 1",
    isAlive: true,
    price: "0.3 ETH",
    owner: "0x7777...6666",
    stats: {
      power: 70,
      wisdom: 85,
      charisma: 90,
      evolution: 20,
    },
    lore: [
      {
        chapter: "Genesis",
        title: "Renaissance Master",
        date: "2024-03-01",
        content:
          "The ultimate Renaissance polymath who bridges art, science, and engineering with creative genius.",
        image: "/renaissance-flight.png",
        type: "origin",
      },
    ],
  },
  {
    id: "5",
    name: "Shadow the Phantom",
    archetype: "The Rogue",
    rarity: "Epic",
    mintDate: "2024-01-20",
    tokenId: "0x5555...4444",
    currentImage: "/celestial-feline.png",
    originImage: "/celestial-feline.png",
    evolutionStage: "Chapter 4",
    isAlive: true,
    price: "0.7 ETH",
    owner: "0x5555...4444",
    stats: {
      power: 95,
      wisdom: 80,
      charisma: 85,
      evolution: 80,
    },
    lore: [
      {
        chapter: "Genesis",
        title: "Shadow in the Night",
        date: "2024-01-20",
        content:
          "A mysterious figure who could move between shadows, becoming invisible to all but the most observant.",
        image: "/celestial-feline.png",
        type: "origin",
      },
      {
        chapter: "Chapter 4",
        title: "Master of the Void",
        date: "2024-04-20",
        content:
          "Shadow has learned to manipulate the space between dimensions, becoming a master of stealth and illusion.",
        image: "/celestial-feline.png",
        type: "current",
      },
    ],
  },
  {
    id: "6",
    name: "Valeria the Ironheart",
    archetype: "The Warrior",
    rarity: "Uncommon",
    mintDate: "2024-02-15",
    tokenId: "0x3333...2222",
    currentImage: "/renaissance-flight.png",
    originImage: "/renaissance-flight.png",
    evolutionStage: "Chapter 2",
    isAlive: true,
    price: "0.4 ETH",
    owner: "0x3333...2222",
    stats: {
      power: 95,
      wisdom: 70,
      charisma: 75,
      evolution: 35,
    },
    lore: [
      {
        chapter: "Genesis",
        title: "The Blacksmith's Daughter",
        date: "2024-02-15",
        content:
          "Born to a legendary blacksmith, Valeria learned to forge weapons that could cut through any armor.",
        image: "/renaissance-flight.png",
        type: "origin",
      },
      {
        chapter: "Chapter 2",
        title: "Blade of the Ancients",
        date: "2024-04-15",
        content:
          "Valeria has discovered ancient forging techniques that allow her to create weapons with magical properties.",
        image: "/renaissance-flight.png",
        type: "current",
      },
    ],
  },
  {
    id: "7",
    name: "Zephyr the Windcaller",
    archetype: "The Mage",
    rarity: "Legendary",
    mintDate: "2024-01-05",
    tokenId: "0x1111...0000",
    currentImage: "/starlight-sage.png",
    originImage: "/enchanted-workshop.png",
    evolutionStage: "Chapter 6",
    isAlive: true,
    price: "1.2 ETH",
    owner: "0x1111...0000",
    stats: {
      power: 85,
      wisdom: 95,
      charisma: 90,
      evolution: 100,
    },
    lore: [
      {
        chapter: "Genesis",
        title: "Child of the Storm",
        date: "2024-01-05",
        content:
          "Born during a legendary storm, Zephyr could control the wind from birth, making leaves dance and clouds swirl.",
        image: "/enchanted-workshop.png",
        type: "origin",
      },
      {
        chapter: "Chapter 6",
        title: "Master of the Elements",
        date: "2024-04-25",
        content:
          "Zephyr has mastered all four elements and can create weather patterns that affect entire regions.",
        image: "/starlight-sage.png",
        type: "current",
      },
    ],
  },
  {
    id: "8",
    name: "Luna the Dreamweaver",
    archetype: "The Sage",
    rarity: "Rare",
    mintDate: "2024-03-10",
    tokenId: "0x8888...7777",
    currentImage: "/magical-library.png",
    originImage: "/magical-library.png",
    evolutionStage: "Chapter 1",
    isAlive: true,
    price: "0.5 ETH",
    owner: "0x8888...7777",
    stats: {
      power: 65,
      wisdom: 85,
      charisma: 95,
      evolution: 15,
    },
    lore: [
      {
        chapter: "Genesis",
        title: "Keeper of Dreams",
        date: "2024-03-10",
        content:
          "Luna discovered she could enter and manipulate the dreams of others, becoming a guardian of the dream realm.",
        image: "/magical-library.png",
        type: "origin",
      },
    ],
  },
];

export default function LoreWorldPage() {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Common":
        return "bg-gray-500";
      case "Uncommon":
        return "bg-green-500";
      case "Rare":
        return "bg-blue-500";
      case "Epic":
        return "bg-purple-500";
      case "Legendary":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  const getArchetypeIcon = (archetype: string) => {
    switch (archetype) {
      case "The Warrior":
        return Shield;
      case "The Mage":
        return Zap;
      case "The Rogue":
        return Heart;
      case "The Sage":
        return Users;
      case "The Noble":
        return Crown;
      default:
        return Sparkles;
    }
  };

  return (
    <div className="min-h-screen bg-midnight-indigo text-parchment-white py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl mb-4">Lore World</h1>
          <p className="text-twilight-lavender text-xl max-w-3xl mx-auto">
            Explore existing characters in the universe. Click on any character
            to see their full story, evolution, and purchase options.
          </p>
        </div>

        {/* Characters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {existingCharacters.map((character) => {
            const Icon = getArchetypeIcon(character.archetype);
            return (
              <Link key={character.id} href={`/character/${character.id}`}>
                <Card className="bg-midnight-indigo border-twilight-lavender/30 hover:border-ethereal-gold/50 transition-all cursor-pointer group">
                  <CardHeader className="text-center pb-2">
                    <div className="relative mx-auto mb-4">
                      <div className="w-24 h-24 rounded-lg overflow-hidden border border-twilight-lavender/30">
                        <Image
                          src={character.currentImage}
                          alt={character.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      {character.isAlive && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      )}
                    </div>
                    <CardTitle className="text-lg text-ethereal-gold">
                      {character.name}
                    </CardTitle>
                    <div className="flex items-center justify-center gap-2 text-sm text-twilight-lavender">
                      <Icon className="h-3 w-3" />
                      <span>{character.archetype}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <Badge
                        className={`text-xs ${getRarityColor(
                          character.rarity
                        )}`}
                      >
                        {character.rarity}
                      </Badge>
                      <span className="text-xs text-twilight-lavender">
                        {character.evolutionStage}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-twilight-lavender">
                          Evolution
                        </span>
                        <span className="text-sm text-ethereal-gold">
                          {character.stats.evolution}%
                        </span>
                      </div>
                      <div className="w-full bg-twilight-lavender/20 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-ethereal-gold to-emerald-glint h-2 rounded-full transition-all duration-500"
                          style={{ width: `${character.stats.evolution}%` }}
                        ></div>
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-twilight-lavender/20">
                        <span className="text-sm text-twilight-lavender">
                          Price
                        </span>
                        <span className="text-sm text-emerald-glint font-semibold">
                          {character.price}
                        </span>
                      </div>

                      <div className="text-center">
                        <Button
                          variant="outline"
                          className="w-full border-ethereal-gold/30 text-ethereal-gold hover:bg-ethereal-gold/10"
                          onClick={(e) => e.preventDefault()}
                        >
                          <Sparkles className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Simple CTA at bottom */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-to-r from-ethereal-gold/10 to-emerald-glint/10 border-ethereal-gold/30">
            <CardContent className="p-8">
              <h2 className="font-display text-3xl mb-4">
                Join the Living Universe
              </h2>
              <p className="text-twilight-lavender text-lg mb-6 max-w-2xl mx-auto">
                Every character you mint becomes part of this ever-expanding
                universe. Watch as your character's story intertwines with
                others, creating epic narratives that span the entire
                collection.
              </p>
              <Button className="bg-ethereal-gold text-midnight-indigo hover:bg-ethereal-gold/90 px-8 py-4 text-lg">
                <Sparkles className="h-5 w-5 mr-2" />
                Mint Your Character
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
