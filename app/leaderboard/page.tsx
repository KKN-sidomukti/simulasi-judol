"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Trophy,
  Crown,
  Coins,
  ArrowLeft,
  Medal,
  Flame
} from "lucide-react"
import { getLeaderboard, getCurrentUser, type User } from "@/lib/game-store"
import { cn } from "@/lib/utils"

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<User[]>([])
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  useEffect(() => {
    setLeaderboard(getLeaderboard())
    setCurrentUser(getCurrentUser())
  }, [])

  const getMedalColor = (position: number) => {
    switch (position) {
      case 0: return "text-yellow-400 drop-shadow-md"
      case 1: return "text-gray-300 drop-shadow-md"
      case 2: return "text-amber-700 drop-shadow-md"
      default: return "text-muted-foreground"
    }
  }

  const getPositionBg = (position: number) => {
    switch (position) {
      case 0: return "bg-gradient-to-r from-gold/20 to-transparent border-gold/50"
      case 1: return "bg-white/5 border-white/10"
      case 2: return "bg-white/5 border-white/10"
      default: return "bg-card border-white/5"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/90 backdrop-blur-sm sticky top-0 z-40 shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/play">
                <Button variant="ghost" size="sm" className="gap-2 hover:bg-gold/10 hover:text-gold">
                  <ArrowLeft className="w-4 h-4" />
                  KEMBALI KE GAME
                </Button>
              </Link>
            </div>
            {currentUser && (
              <div className="flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                <Coins className="w-4 h-4 text-gold fill-gold" />
                <span className="font-black text-gold">IDR {currentUser.coins.toLocaleString('id-ID')}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-gold mb-2 flex items-center justify-center gap-2">
            <Trophy className="w-8 h-8 text-gold animate-bounce" />
            HALL OF FAME
            <Trophy className="w-8 h-8 text-gold animate-bounce" />
          </h1>
          <p className="text-muted-foreground font-medium">DAFTAR PEMENANG JACKPOT TERBESAR HARI INI</p>
        </div>

        {/* Leaderboard */}
        <Card className="bg-card border-gold/20 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />
          <CardHeader className="bg-gradient-to-b from-gold/5 to-transparent">
            <CardTitle className="flex items-center gap-2 text-gold">
              <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
              TOP GLOBAL RANKING
            </CardTitle>
            <CardDescription className="text-white/60">
              Update Real-Time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leaderboard.length === 0 ? (
                <p className="text-center text-muted-foreground py-8 italic">
                  Belum ada data...
                </p>
              ) : (
                leaderboard.map((player, index) => {
                  const isCurrentUser = currentUser?.id === player.id

                  return (
                    <div
                      key={player.id}
                      className={cn(
                        "flex items-center justify-between p-4 rounded-lg border transition-all",
                        getPositionBg(index),
                        isCurrentUser && "ring-2 ring-gold shadow-[0_0_15px_rgba(234,179,8,0.2)]",
                      )}
                    >
                      <div className="flex items-center gap-4">
                        {/* Position */}
                        <div className="w-10 flex justify-center">
                          {index < 3 ? (
                            <Medal className={cn("w-8 h-8", getMedalColor(index))} />
                          ) : (
                            <span className="text-lg font-bold text-muted-foreground">
                              #{index + 1}
                            </span>
                          )}
                        </div>

                        {/* Player info */}
                        <div>
                          <div className="flex items-center gap-2">
                            {player.isInfluencer && (
                              <Crown className="w-4 h-4 text-gold fill-gold animate-pulse" />
                            )}
                            <span className={cn(
                              "font-bold text-lg",
                              player.isInfluencer ? "text-gold" : "text-white",
                              isCurrentUser && "text-gold"
                            )}>
                              {player.username}
                            </span>
                            {isCurrentUser && (
                              <span className="text-[10px] bg-gold text-black font-bold px-2 py-0.5 rounded-full">
                                YOU
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                            <span className="text-green-500 font-bold">Total Win: {player.totalWins}</span>
                          </div>
                        </div>
                      </div>

                      {/* Coins */}
                      <div className="flex items-center gap-2">
                        <Coins className={cn(
                          "w-5 h-5",
                          (index === 0 || player.isInfluencer) ? "text-gold fill-gold" : "text-muted-foreground"
                        )} />
                        <span className={cn(
                          "font-black text-xl tracking-wide",
                          (index === 0 || player.isInfluencer) ? "text-gold" : "text-white"
                        )}>
                          IDR {player.coins.toLocaleString('id-ID')}
                        </span>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
