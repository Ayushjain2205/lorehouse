import { Loader2 } from "lucide-react"

export default function ChatLoading() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-midnight-indigo text-parchment-white">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-ethereal-gold" />
        <h2 className="font-display text-2xl">Summoning your agent...</h2>
        <p className="text-twilight-lavender text-center max-w-md">
          Preparing the magical knowledge realm for your learning journey
        </p>
      </div>
    </div>
  )
}
