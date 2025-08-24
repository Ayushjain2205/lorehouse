"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Share2,
  Star,
  Zap,
  Shield,
  Sword,
  BookOpen,
  Eye,
  EyeOff,
} from "lucide-react";

interface Character {
  id: string;
  name: string;
  title: string;
  description: string;
  personality: string;
  background: string;
  abilities: string[];
  image: string;
  rarity: string;
  stats: {
    intelligence: number;
    creativity: number;
    wisdom: number;
    charisma: number;
  };
  tags: string[];
  mintPrice: number;
  mintStatus: "available" | "minted" | "reserved";
  owner?: string;
  mintDate?: string;
  totalMints?: number;
  maxMints?: number;
}

export default function CharacterPage() {
  const params = useParams();
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [showStats, setShowStats] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchCharacter = async () => {
      setIsLoading(true);
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockCharacter: Character = {
        id: params.id as string,
        name: "Lumina Bibliotheca",
        title: "The Enlightened Librarian",
        description:
          "A mystical guardian of ancient knowledge, Lumina Bibliotheca possesses the rare ability to commune with the spirits of forgotten texts and unlock secrets hidden within the pages of time-worn tomes. Her presence illuminates the darkest corners of forgotten libraries, revealing wisdom that has been lost to the ages.",
        personality:
          "Wise, contemplative, and deeply curious, Lumina approaches every mystery with methodical precision and boundless wonder. She believes that every book contains a story waiting to be discovered, and every reader has the potential to become a hero in their own tale.",
        background:
          "Born from the convergence of starlight and ancient magic, Lumina emerged from the depths of the Celestial Library during a rare cosmic alignment. She has spent centuries wandering between realms, collecting stories and preserving knowledge that would otherwise be lost to time.",
        abilities: [
          "Starlight Illumination - Can reveal hidden text and secrets in ancient manuscripts",
          "Memory Preservation - Absorbs and retains knowledge from any text she touches",
          "Dimensional Travel - Moves between different libraries and realms of knowledge",
          "Spirit Communication - Can speak with the essence of books and their authors",
        ],
        image: "/lumina-bibliotheca.png",
        rarity: "Legendary",
        stats: {
          intelligence: 95,
          creativity: 88,
          wisdom: 92,
          charisma: 85,
        },
        tags: ["Scholar", "Mystic", "Guardian", "Wanderer", "Ancient"],
        mintPrice: 0.5,
        mintStatus: "available",
        totalMints: 0,
        maxMints: 100,
      };

      setCharacter(mockCharacter);
      setIsLoading(false);
    };

    if (params.id) {
      fetchCharacter();
    }
  }, [params.id]);

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleMint = () => {
    // Handle minting logic
    console.log("Minting character:", character?.id);
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity.toLowerCase()) {
      case "common":
        return "bg-gray-500";
      case "uncommon":
        return "bg-green-500";
      case "rare":
        return "bg-blue-500";
      case "epic":
        return "bg-purple-500";
      case "legendary":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  const getMintStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800 border-green-200";
      case "minted":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "reserved":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-slate-700 rounded w-32 mb-6"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="h-96 bg-slate-700 rounded-lg mb-6"></div>
                <div className="space-y-4">
                  <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-700 rounded w-1/2"></div>
                  <div className="h-4 bg-slate-700 rounded w-2/3"></div>
                </div>
              </div>
              <div className="lg:col-span-2 space-y-6">
                <div className="h-8 bg-slate-700 rounded w-1/2"></div>
                <div className="h-4 bg-slate-700 rounded w-full"></div>
                <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                <div className="h-4 bg-slate-700 rounded w-5/6"></div>
                <div className="h-32 bg-slate-700 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Character Not Found
          </h1>
          <p className="text-slate-300">
            The character you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          className="mb-6 text-slate-300 hover:text-white hover:bg-slate-800"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Character Image and Basic Info */}
          <div className="lg:col-span-1">
            {/* Character Image */}
            <Card className="bg-slate-800/50 border-slate-700 mb-6 overflow-hidden">
              <div className="relative">
                <img
                  src={character.image}
                  alt={character.name}
                  className="w-full h-auto max-h-96 object-cover rounded-t-lg"
                />
                <div className="absolute top-4 right-4">
                  <Badge
                    className={`${getRarityColor(
                      character.rarity
                    )} text-white border-0`}
                  >
                    {character.rarity}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`p-2 ${
                        isLiked ? "text-red-500" : "text-slate-400"
                      }`}
                      onClick={handleLike}
                    >
                      <Heart
                        className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`}
                      />
                    </Button>
                    <span className="text-sm text-slate-400">1.2k</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-2 text-slate-400"
                    >
                      <MessageCircle className="w-5 h-5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-2 text-slate-400"
                    >
                      <Share2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Mint Price</span>
                    <span className="text-lg font-semibold text-white">
                      {character.mintPrice} USDC
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Status</span>
                    <Badge className={getMintStatusColor(character.mintStatus)}>
                      {character.mintStatus.charAt(0).toUpperCase() +
                        character.mintStatus.slice(1)}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">Minted</span>
                    <span className="text-sm text-white">
                      {character.totalMints} / {character.maxMints}
                    </span>
                  </div>
                </div>

                <Button
                  className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  onClick={handleMint}
                  disabled={character.mintStatus !== "available"}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  {character.mintStatus === "available"
                    ? "Mint Character"
                    : "Already Minted"}
                </Button>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-white">Stats</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-2 text-slate-400"
                    onClick={() => setShowStats(!showStats)}
                  >
                    {showStats ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {showStats ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <BookOpen className="w-4 h-4 text-blue-400" />
                        <span className="text-sm text-slate-300">
                          Intelligence
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-slate-700 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{
                              width: `${character.stats.intelligence}%`,
                            }}
                          ></div>
                        </div>
                        <span className="text-sm text-white w-8">
                          {character.stats.intelligence}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-slate-300">
                          Creativity
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-slate-700 rounded-full h-2">
                          <div
                            className="bg-yellow-500 h-2 rounded-full"
                            style={{ width: `${character.stats.creativity}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-white w-8">
                          {character.stats.creativity}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-purple-400" />
                        <span className="text-sm text-slate-300">Wisdom</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-slate-700 rounded-full h-2">
                          <div
                            className="bg-purple-500 h-2 rounded-full"
                            style={{ width: `${character.stats.wisdom}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-white w-8">
                          {character.stats.wisdom}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Heart className="w-4 h-4 text-pink-400" />
                        <span className="text-sm text-slate-300">Charisma</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-slate-700 rounded-full h-2">
                          <div
                            className="bg-pink-500 h-2 rounded-full"
                            style={{ width: `${character.stats.charisma}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-white w-8">
                          {character.stats.charisma}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <EyeOff className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                    <p className="text-sm text-slate-400">Stats hidden</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Character Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Character Header */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl font-bold text-white mb-2">
                      {character.name}
                    </CardTitle>
                    <CardDescription className="text-xl text-slate-300 mb-4">
                      {character.title}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2">
                      {character.tags.map((tag, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="bg-slate-700 text-slate-300 border-slate-600"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Description */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-blue-400" />
                  About
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 leading-relaxed">
                  {character.description}
                </p>
              </CardContent>
            </Card>

            {/* Personality */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center">
                  <Heart className="w-5 h-5 mr-2 text-pink-400" />
                  Personality
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 leading-relaxed">
                  {character.personality}
                </p>
              </CardContent>
            </Card>

            {/* Background */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center">
                  <Star className="w-5 h-5 mr-2 text-yellow-400" />
                  Background
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 leading-relaxed">
                  {character.background}
                </p>
              </CardContent>
            </Card>

            {/* Abilities */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center">
                  <Zap className="w-5 h-5 mr-2 text-yellow-400" />
                  Abilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {character.abilities.map((ability, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-slate-300">{ability}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
