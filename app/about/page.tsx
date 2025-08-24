import { Scroll, Sparkles, Users, BookOpen } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-midnight-indigo text-parchment-white">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="font-display text-5xl md:text-6xl mb-4">About LoreHouse</h1>
            <div className="h-1 w-24 bg-ethereal-gold mx-auto mb-6"></div>
            <p className="text-xl text-twilight-lavender">A magical place to learn with AI agents</p>
          </div>

          {/* Main content */}
          <div className="prose prose-lg prose-invert max-w-none">
            <p className="text-xl leading-relaxed mb-8">
              LoreHouse is not just another educational platform. It's a magical hall where learning comes alive through
              conversations with AI agents designed to make every subject an adventure.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
              <div className="bg-midnight-indigo border border-twilight-lavender/30 rounded-lg p-6 hover:shadow-[0_0_15px_rgba(169,139,197,0.2)] transition-all duration-300">
                <Scroll className="h-10 w-10 text-ethereal-gold mb-4" />
                <h3 className="font-display text-xl mb-2">Learning Through Conversation</h3>
                <p className="text-twilight-lavender">
                  We believe that learning is more engaging when it comes from a character with personality, not just a
                  faceless interface.
                </p>
              </div>

              <div className="bg-midnight-indigo border border-twilight-lavender/30 rounded-lg p-6 hover:shadow-[0_0_15px_rgba(169,139,197,0.2)] transition-all duration-300">
                <Sparkles className="h-10 w-10 text-emerald-glint mb-4" />
                <h3 className="font-display text-xl mb-2">Learning as Magic</h3>
                <p className="text-twilight-lavender">
                  Education shouldn't be boring—it should feel like summoning wisdom from the greatest minds across time
                  and space.
                </p>
              </div>

              <div className="bg-midnight-indigo border border-twilight-lavender/30 rounded-lg p-6 hover:shadow-[0_0_15px_rgba(169,139,197,0.2)] transition-all duration-300">
                <Users className="h-10 w-10 text-twilight-lavender mb-4" />
                <h3 className="font-display text-xl mb-2">Community of Creators</h3>
                <p className="text-twilight-lavender">
                  We invite everyone to create and share their own LoreBots, building a decentralized library of
                  knowledge.
                </p>
              </div>

              <div className="bg-midnight-indigo border border-twilight-lavender/30 rounded-lg p-6 hover:shadow-[0_0_15px_rgba(169,139,197,0.2)] transition-all duration-300">
                <BookOpen className="h-10 w-10 text-ethereal-gold mb-4" />
                <h3 className="font-display text-xl mb-2">Simplicity with Depth</h3>
                <p className="text-twilight-lavender">
                  Our interface is minimal, but the knowledge is vast. No distractions—just you and your magical mentor.
                </p>
              </div>
            </div>

            <blockquote className="border-l-4 border-ethereal-gold pl-6 italic my-8">
              "In the ancient halls of wisdom, knowledge was never just information—it was a living, breathing entity
              passed from master to student. LoreHouse recaptures this timeless tradition."
            </blockquote>

            <p className="text-xl leading-relaxed mb-8">
              We're building LoreHouse for the curious minds, the eternal students, the knowledge seekers who believe
              that learning should be as enchanting as it is enlightening.
            </p>

            <p className="text-xl leading-relaxed mb-12">
              Join us in this magical journey. Create your own LoreBot, share your wisdom, and help us build a new kind
              of educational experience—one scroll at a time.
            </p>

            <div className="text-center">
              <Link href="/chat/1" className="inline-block">
                <div className="bg-ethereal-gold text-midnight-indigo hover:bg-ethereal-gold/90 text-lg px-8 py-6 rounded-md font-medium">
                  Start Learning
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
