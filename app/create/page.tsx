"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Sparkles,
  RefreshCw,
  Wallet,
  Crown,
  Shield,
  Zap,
  Heart,
  BookOpen,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Character archetypes with their base characteristics
const characterArchetypes = [
  {
    id: "warrior",
    name: "The Warrior",
    description:
      "Born for battle and honor, with unbreakable spirit and legendary combat skills.",
    traits: ["Brave", "Honorable", "Strong"],
    rarity: "Common",
    icon: Shield,
    baseImage: "/renaissance-flight.png",
    originStory:
      "A young fighter who discovered ancient combat techniques in a forgotten temple.",
  },
  {
    id: "mage",
    name: "The Mage",
    description:
      "Wielder of ancient magic, with knowledge of spells that can reshape reality itself.",
    traits: ["Wise", "Mysterious", "Powerful"],
    rarity: "Rare",
    icon: Zap,
    baseImage: "/starlight-sage.png",
    originStory:
      "An apprentice who found a grimoire containing forbidden magical knowledge.",
  },
  {
    id: "rogue",
    name: "The Rogue",
    description:
      "Master of stealth and cunning, with skills that make them invisible in the shadows.",
    traits: ["Cunning", "Agile", "Mysterious"],
    rarity: "Uncommon",
    icon: Heart,
    baseImage: "/celestial-feline.png",
    originStory:
      "A street urchin who learned to survive by mastering the art of stealth.",
  },
  {
    id: "sage",
    name: "The Sage",
    description:
      "Keeper of ancient wisdom, with knowledge spanning centuries of forgotten lore.",
    traits: ["Wise", "Patient", "Knowledgeable"],
    rarity: "Epic",
    icon: BookOpen,
    baseImage: "/scholarly-owl.png",
    originStory:
      "A scholar who discovered a library containing the secrets of the ancients.",
  },
  {
    id: "noble",
    name: "The Noble",
    description:
      "Born to lead, with natural charisma and the ability to inspire others to greatness.",
    traits: ["Charismatic", "Leadership", "Honorable"],
    rarity: "Legendary",
    icon: Crown,
    baseImage: "/lady-babbage.png",
    originStory:
      "A royal heir who chose to walk among the people to understand their struggles.",
  },
];

export default function MintCharacterPage() {
  const router = useRouter();
  const [isMinting, setIsMinting] = useState(false);
  const [mintingProgress, setMintingProgress] = useState(0);
  const [selectedArchetype, setSelectedArchetype] = useState<string | null>(
    null
  );
  const [characterName, setCharacterName] = useState("");
  const [customOrigin, setCustomOrigin] = useState("");
  const [walletConnected, setWalletConnected] = useState(false);

  const connectWallet = () => {
    // Simulate wallet connection
    setWalletConnected(true);
  };

  const handleMint = () => {
    if (!selectedArchetype || !characterName) return;

    setIsMinting(true);
    setMintingProgress(0);

    // Simulate minting process with progress updates
    const interval = setInterval(() => {
      setMintingProgress((prev) => {
        const newProgress = prev + 20;
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            router.push("/my-characters");
          }, 2000);
          return 100;
        }
        return newProgress;
      });
    }, 800);
  };

  const selectedArchetypeData = selectedArchetype
    ? characterArchetypes.find((a) => a.id === selectedArchetype)
    : null;

  return (
    <div className="min-h-screen bg-midnight-indigo text-parchment-white py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl mb-4">Mint Your Character</h1>
          <p className="text-twilight-lavender text-xl max-w-3xl mx-auto">
            Choose your character's archetype and watch as they evolve into a
            living legend. Each character starts with a unique origin story and
            will grow through ongoing updates.
          </p>
        </div>

        {/* Wallet Connection */}
        {!walletConnected && (
          <Card className="bg-midnight-indigo border-twilight-lavender/30 mb-8">
            <CardContent className="p-8 text-center">
              <Wallet className="h-16 w-16 text-twilight-lavender mx-auto mb-4" />
              <h2 className="text-2xl mb-4">Connect Your Wallet</h2>
              <p className="text-twilight-lavender mb-6">
                Connect your wallet to mint your living character NFT
              </p>
              <Button
                onClick={connectWallet}
                className="bg-ethereal-gold text-midnight-indigo hover:bg-ethereal-gold/90 px-8 py-4 text-lg"
              >
                <Wallet className="h-5 w-5 mr-2" />
                Connect Wallet
              </Button>
            </CardContent>
          </Card>
        )}

        {walletConnected && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Character Creation */}
            <div className="space-y-6">
              <Card className="bg-midnight-indigo border-twilight-lavender/30">
                <CardHeader>
                  <CardTitle className="text-2xl">Character Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Character Name */}
                  <div className="space-y-2">
                    <label className="text-parchment-white text-lg">
                      Character Name
                    </label>
                    <Input
                      value={characterName}
                      onChange={(e) => setCharacterName(e.target.value)}
                      placeholder="Enter your character's name..."
                      className="bg-midnight-indigo border-twilight-lavender text-parchment-white placeholder:text-twilight-lavender/70"
                      disabled={isMinting}
                    />
                  </div>

                  {/* Archetype Selection */}
                  <div className="space-y-4">
                    <label className="text-parchment-white text-lg">
                      Choose Archetype
                    </label>
                    <div className="grid grid-cols-1 gap-3">
                      {characterArchetypes.map((archetype) => {
                        const Icon = archetype.icon;
                        return (
                          <div
                            key={archetype.id}
                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                              selectedArchetype === archetype.id
                                ? "border-ethereal-gold bg-ethereal-gold/10"
                                : "border-twilight-lavender/30 hover:border-twilight-lavender/50"
                            }`}
                            onClick={() => setSelectedArchetype(archetype.id)}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gradient-to-r from-ethereal-gold to-emerald-glint rounded-full flex items-center justify-center">
                                <Icon className="h-6 w-6 text-midnight-indigo" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-display text-lg">
                                    {archetype.name}
                                  </h3>
                                  <span className="px-2 py-1 bg-twilight-lavender/20 rounded-full text-xs">
                                    {archetype.rarity}
                                  </span>
                                </div>
                                <p className="text-twilight-lavender text-sm">
                                  {archetype.description}
                                </p>
                                <div className="flex gap-2 mt-2">
                                  {archetype.traits.map((trait) => (
                                    <span
                                      key={trait}
                                      className="px-2 py-1 bg-twilight-lavender/10 rounded text-xs text-parchment-white/80"
                                    >
                                      {trait}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Custom Origin Story */}
                  <div className="space-y-2">
                    <label className="text-parchment-white text-lg">
                      Custom Origin Story (Optional)
                    </label>
                    <Textarea
                      value={customOrigin}
                      onChange={(e) => setCustomOrigin(e.target.value)}
                      placeholder="Add your own twist to your character's origin story..."
                      className="bg-midnight-indigo border-twilight-lavender text-parchment-white placeholder:text-twilight-lavender/70 min-h-[100px]"
                      disabled={isMinting}
                    />
                  </div>

                  {/* Mint Button */}
                  <Button
                    onClick={handleMint}
                    disabled={isMinting || !selectedArchetype || !characterName}
                    className="w-full bg-ethereal-gold text-midnight-indigo hover:bg-ethereal-gold/90 py-6 text-lg font-display"
                  >
                    <span className="flex items-center gap-2">
                      {isMinting ? "Minting..." : "Mint Character"}
                      <Sparkles className="h-5 w-5" />
                    </span>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Right Side - Character Preview */}
            <div className="space-y-6">
              <Card className="bg-midnight-indigo border-twilight-lavender/30">
                <CardHeader>
                  <CardTitle className="text-2xl">Character Preview</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  {selectedArchetypeData ? (
                    <div className="space-y-6">
                      {/* Character Image */}
                      <div className="relative mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-r from-ethereal-gold/30 via-emerald-glint/30 to-twilight-lavender/30 rounded-2xl blur-xl"></div>
                        <div className="relative h-64 w-64 mx-auto rounded-2xl overflow-hidden border-2 border-ethereal-gold/50 shadow-[0_0_30px_rgba(255,212,121,0.3)]">
                          <Image
                            src={selectedArchetypeData.baseImage}
                            alt={selectedArchetypeData.name}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-ethereal-gold/20 to-transparent opacity-40"></div>
                        </div>
                      </div>

                      {/* Character Info */}
                      <div className="space-y-4">
                        <h3 className="text-2xl font-display text-ethereal-gold">
                          {characterName || "Your Character"}
                        </h3>
                        <div className="flex items-center justify-center gap-2">
                          <span className="px-3 py-1 bg-twilight-lavender/20 rounded-full text-sm">
                            {selectedArchetypeData.rarity}
                          </span>
                          <span className="text-twilight-lavender">•</span>
                          <span className="text-twilight-lavender">
                            {selectedArchetypeData.name}
                          </span>
                        </div>

                        <div className="text-left space-y-3">
                          <div>
                            <h4 className="text-parchment-white font-semibold mb-1">
                              Origin Story:
                            </h4>
                            <p className="text-twilight-lavender text-sm">
                              {customOrigin ||
                                selectedArchetypeData.originStory}
                            </p>
                          </div>

                          <div>
                            <h4 className="text-parchment-white font-semibold mb-1">
                              Traits:
                            </h4>
                            <div className="flex gap-2 flex-wrap">
                              {selectedArchetypeData.traits.map((trait) => (
                                <span
                                  key={trait}
                                  className="px-2 py-1 bg-ethereal-gold/20 rounded text-xs text-ethereal-gold"
                                >
                                  {trait}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-16 text-center">
                      <Sparkles className="h-16 w-16 text-twilight-lavender/50 mx-auto mb-4" />
                      <p className="text-twilight-lavender">
                        Select an archetype to see your character preview
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Evolution Preview */}
              <Card className="bg-midnight-indigo border-twilight-lavender/30">
                <CardHeader>
                  <CardTitle className="text-xl">Evolution Preview</CardTitle>
                  <CardDescription className="text-twilight-lavender">
                    Your character will evolve through regular updates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-3 h-3 bg-ethereal-gold rounded-full"></div>
                      <span className="text-parchment-white">
                        Chapter 1: Origin Story
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-3 h-3 bg-emerald-glint rounded-full"></div>
                      <span className="text-twilight-lavender">
                        Chapter 2: First Evolution (Coming Soon)
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-3 h-3 bg-twilight-lavender/50 rounded-full"></div>
                      <span className="text-twilight-lavender/50">
                        Chapter 3: Advanced Powers (Future)
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>

      {/* Minting Progress Overlay */}
      {isMinting && (
        <div className="fixed inset-0 bg-midnight-indigo/90 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="text-center max-w-md">
            <div className="relative mb-8">
              {/* Animated magical circle */}
              <div className="absolute inset-0 rounded-full">
                <div
                  className="absolute inset-0 rounded-full border-4 border-ethereal-gold/30 animate-ping"
                  style={{ animationDuration: "3s" }}
                ></div>
                <div
                  className="absolute inset-0 rounded-full border-4 border-emerald-glint/30 animate-ping"
                  style={{ animationDuration: "4s", animationDelay: "0.5s" }}
                ></div>
                <div
                  className="absolute inset-0 rounded-full border-4 border-twilight-lavender/30 animate-ping"
                  style={{ animationDuration: "5s", animationDelay: "1s" }}
                ></div>
              </div>

              {/* Character image */}
              <div className="relative h-40 w-40 mx-auto rounded-2xl overflow-hidden border-4 border-ethereal-gold/50 shadow-[0_0_30px_rgba(255,212,121,0.5)]">
                {selectedArchetypeData && (
                  <Image
                    src={selectedArchetypeData.baseImage}
                    alt={selectedArchetypeData.name}
                    fill
                    className="object-cover"
                  />
                )}
              </div>

              {/* Floating particles */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-ethereal-gold rounded-full animate-float"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      opacity: 0.7,
                      animationDuration: `${3 + Math.random() * 7}s`,
                      animationDelay: `${Math.random() * 5}s`,
                    }}
                  ></div>
                ))}
              </div>
            </div>

            <h2 className="font-display text-3xl text-ethereal-gold mb-2">
              {characterName || "Your Character"} is Being Born
            </h2>
            <p className="text-twilight-lavender text-lg mb-6">
              Infusing magical essence and binding to the blockchain...
            </p>

            {/* Progress bar */}
            <div className="w-64 h-2 bg-twilight-lavender/20 rounded-full mx-auto mb-4 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-ethereal-gold to-emerald-glint rounded-full transition-all duration-500 ease-out"
                style={{ width: `${mintingProgress}%` }}
              ></div>
            </div>

            <p className="text-parchment-white animate-pulse">
              {mintingProgress < 25 && "Gathering cosmic energy..."}
              {mintingProgress >= 25 &&
                mintingProgress < 50 &&
                "Crafting unique traits..."}
              {mintingProgress >= 50 &&
                mintingProgress < 75 &&
                "Binding to blockchain..."}
              {mintingProgress >= 75 &&
                mintingProgress < 100 &&
                "Awakening consciousness..."}
              {mintingProgress >= 100 && "Character minted successfully!"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
