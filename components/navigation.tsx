"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, BookOpen, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const routes = [
    { name: "The Collection", path: "/", icon: BookOpen },
    { name: "Mint Character", path: "/mint", icon: Sparkles },
    { name: "Lore World", path: "/lore-world", icon: Users },
  ];

  return (
    <header className="border-b border-twilight-lavender/30 bg-midnight-indigo text-parchment-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <span className="font-display text-2xl">
              Living Lore Collection
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {routes.map((route) => {
              const Icon = route.icon;
              return (
                <Link
                  key={route.path}
                  href={route.path}
                  className={`flex items-center hover:text-ethereal-gold transition-colors ${
                    pathname === route.path
                      ? "text-ethereal-gold"
                      : "text-twilight-lavender"
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {route.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="text-twilight-lavender hover:text-parchment-white"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-midnight-indigo border-twilight-lavender/30 text-parchment-white"
            >
              <div className="flex flex-col space-y-6 mt-8">
                {routes.map((route) => {
                  const Icon = route.icon;
                  return (
                    <Link
                      key={route.path}
                      href={route.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center text-lg hover:text-ethereal-gold transition-colors ${
                        pathname === route.path
                          ? "text-ethereal-gold"
                          : "text-twilight-lavender"
                      }`}
                    >
                      <Icon className="h-5 w-5 mr-3" />
                      {route.name}
                    </Link>
                  );
                })}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
