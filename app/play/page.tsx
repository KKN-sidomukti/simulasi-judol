"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import {
  Coins,
  Trophy,
  TrendingDown,
  Crown,
  LogOut,
  BarChart3,
  AlertTriangle,
  History,
  Zap,
  Volume2
} from "lucide-react"
import { SlotMachine } from "@/components/slot-machine"
import { LiveWinFeed } from "@/components/live-win-feed"
import {
  getCurrentUser,
  updateUser,
  updateStats,
  addToWinFeed,
  calculateGameResult,
  logout,
  type User,
} from "@/lib/game-store"

export default function PlayPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [betAmount, setBetAmount] = useState(10000)
  const [isSpinning, setIsSpinning] = useState(false)
  const [gameHistory, setGameHistory] = useState<Array<{ won: boolean; amount: number }>>([])

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/login")
      return
    }
    setUser(currentUser)
  }, [router])

  const handleSpin = useCallback(() => {
    if (!user) return { won: false, multiplier: 0, symbols: ["7", "BAR", "CHERRY"] }
    return calculateGameResult(user, betAmount)
  }, [user, betAmount])

  const handleSpinStart = useCallback(() => {
    setIsSpinning(true)
  }, [])

  const handleSpinEnd = useCallback((won: boolean, winAmount: number) => {
    if (!user) return

    setIsSpinning(false)

    // Update user coins
    const coinChange = won ? winAmount - betAmount : -betAmount
    const updatedUser = {
      ...user,
      coins: user.coins + coinChange,
      totalWins: user.totalWins + (won ? 1 : 0),
      totalLosses: user.totalLosses + (won ? 0 : 1),
      gamesPlayed: user.gamesPlayed + 1,
    }

    updateUser(updatedUser)
    setUser(updatedUser)

    // Update stats
    if (!user.isInfluencer) {
      updateStats({
        totalCoinsLostByUsers: won ? 0 : betAmount,
        totalGamesPlayed: 1,
      })
    } else {
      updateStats({
        totalCoinsWonByInfluencer: won ? winAmount : 0,
        totalGamesPlayed: 1,
      })
    }

    // Add to win feed if won
    if (won) {
      addToWinFeed({
        username: user.username,
        amount: winAmount,
        isInfluencer: user.isInfluencer,
      })
    }

    // Update game history
    setGameHistory(prev => [{ won, amount: won ? winAmount : betAmount }, ...prev.slice(0, 9)])

  }, [user, betAmount])

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#03131e] text-white flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Memuat...</div>
      </div>
    )
  }

  const canPlay = user.coins >= betAmount

  return (
    <div className="min-h-screen bg-[#03131e] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#041925]/95 backdrop-blur-sm sticky top-0 z-40 shadow-lg">
        <div className="container mx-auto  px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-[#20d3c4] to-[#087f86] flex items-center justify-center animate-pulse-glow">
                <span className="font-black text-black text-sm italic">777</span>
              </div>
              <span className="font-black text-[#20d3c4] hidden sm:block tracking-tighter">JACKPOT777</span>
            </Link>

            <div className="flex items-center gap-4">
              {/* User info */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-[#071b28] border border-[#16c9c1]/30 rounded-full px-4 py-1.5 shadow-[0_0_10px_rgba(22,201,193,0.1)]">
                  {user.isInfluencer && <Crown className="w-4 h-4 text-[#20d3c4] animate-bounce" />}
                  <span className="text-sm font-bold text-white uppercase">{user.username}</span>
                </div>
                <div className="flex items-center gap-2 bg-[#16c9c1]/10 border border-[#16c9c1]/30 rounded-full px-4 py-1.5 shadow-[0_0_15px_rgba(22,201,193,0.2)]">
                  <Coins className="w-4 h-4 text-[#20d3c4] fill-[#20d3c4]" />
                  <span className="font-black text-[#20d3c4]">IDR {user.coins.toLocaleString('id-ID')}</span>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex items-center gap-2">
                <Link href="/leaderboard">
                  <Button variant="ghost" size="sm" className="gap-1 hover:text-[#20d3c4] hover:bg-[#16c9c1]/10">
                    <Trophy className="w-4 h-4 text-[#20d3c4]" />
                    <span className="hidden sm:inline font-bold">TOP WINNER</span>
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1 hover:text-red-500 hover:bg-red-500/10">
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">KELUAR</span>
                </Button>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Running Text Ticker */}
      <div className="bg-[#061b29] border-b border-white/10 py-1 overflow-hidden">
        <p className="text-[10px] text-[#20d3c4] font-mono whitespace-nowrap animate-ticker">
          INFO: DEPOSIT MINIMAL 10RB | WITHDRAW MINIMAL 50RB | BONUS NEW MEMBER 100% | CASHBACK MINGGUAN 5% | EVENT PETIR ZEUS SETIAP HARI JAM 12:00
        </p>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main game area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Slot Machine */}
            <Card className="bg-[#071b28] border-[#16c9c1]/20 shadow-xl overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#16c9c1] to-transparent opacity-50" />
              <CardContent className="p-8">
                <SlotMachine
                  onSpin={handleSpin}
                  betAmount={betAmount}
                  userCoins={user.coins}
                  disabled={!canPlay || isSpinning}
                  onSpinStart={handleSpinStart}
                  onSpinEnd={handleSpinEnd}
                />
              </CardContent>
            </Card>

            {/* Bet controls */}
            <Card className="bg-[#071b28] border-[#16c9c1]/10">
              <CardHeader className="py-4 border-b border-white/5">
                <CardTitle className="text-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-[#20d3c4] fill-[#20d3c4]" />
                    <span>PENGATURAN TARUHAN</span>
                  </div>
                  <Volume2 className="w-4 h-4 text-muted-foreground cursor-pointer hover:text-white" />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="flex items-center justify-between bg-black/40 p-4 rounded-lg border border-white/5">
                  <span className="text-muted-foreground font-bold">TOTAL TARUHAN</span>
                  <span className="text-3xl font-black text-[#20d3c4] drop-shadow-sm">IDR {betAmount.toLocaleString('id-ID')}</span>
                </div>

                <Slider
                  value={[betAmount]}
                  onValueChange={([value]) => setBetAmount(value)}
                  min={5000}
                  max={Math.min(1000000, user.coins)}
                  step={5000}
                  disabled={isSpinning}
                  className="py-4"
                />

                {/* Quick bet buttons */}
                <div className="grid grid-cols-4 gap-2">
                  {[10000, 25000, 50000, 100000].map(amount => (
                    <Button
                      key={amount}
                      variant="outline"
                      size="sm"
                      onClick={() => setBetAmount(Math.min(amount, user.coins))}
                      disabled={amount > user.coins || isSpinning}
                      className="border-[#16c9c1]/30 hover:bg-[#16c9c1]/20 hover:text-[#20d3c4] hover:border-[#16c9c1] transition-all font-bold"
                    >
                      {(amount / 1000).toLocaleString('id-ID')}K
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Game history */}
            <Card className="bg-[#071b28] border-[#16c9c1]/10">
              <CardHeader className="py-4 border-b border-white/5">
                <CardTitle className="text-lg flex items-center gap-2">
                  <History className="w-5 h-5 text-muted-foreground" />
                  RIWAYAT PUTARAN
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                {gameHistory.length === 0 ? (
                  <p className="text-center text-muted-foreground py-4 italic">
                    Belum ada riwayat. Putar untuk menang!
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {gameHistory.map((game, index) => (
                      <div
                        key={index}
                        className={`px-3 py-1.5 rounded text-xs font-bold border ${game.won
                          ? "bg-green-500/10 text-green-500 border-green-500/30"
                          : "bg-red-500/10 text-red-500 border-red-500/30"
                          }`}
                      >
                        {game.won ? `WIN +IDR ${game.amount.toLocaleString('id-ID')}` : `LOSE -IDR ${game.amount.toLocaleString('id-ID')}`}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats */}
            <Card className="bg-[#071b28] border-[#16c9c1]/10">
              <CardHeader className="py-4 border-b border-white/5 bg-gradient-to-r from-[#16c9c1]/10 to-transparent">
                <CardTitle className="text-lg flex items-center gap-2 text-[#20d3c4]">
                  <BarChart3 className="w-5 h-5" />
                  STATISTIK HARI INI
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Total Main</span>
                  <span className="font-bold text-white">{user.gamesPlayed}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Menang</span>
                  <span className="font-bold text-green-500">{user.totalWins}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">RTP Live</span>
                  <span className={`font-black ${user.gamesPlayed > 0
                    ? (user.totalWins / user.gamesPlayed > 0.5 ? "text-green-500" : "text-red-500")
                    : "text-white"
                    }`}>
                    {user.gamesPlayed > 0
                      ? `${((user.totalWins / user.gamesPlayed) * 100).toFixed(1)}%`
                      : "-"
                    }
                  </span>
                </div>

                <div className="pt-4 mt-2 border-t border-white/5">
                  <Button className="w-full bg-[#08b6ad] hover:bg-[#25d8c9] text-[#04151e] font-black">
                    DEPOSIT LAGI
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Live Win Feed */}
            <div className="border border-[#16c9c1]/20 rounded-xl overflow-hidden">
              <div className="bg-[#16c9c1]/20 p-3 flex items-center gap-2 border-b border-[#16c9c1]/20">
                <Trophy className="w-4 h-4 text-[#20d3c4] animate-bounce" />
                <span className="text-sm font-black text-[#20d3c4]">LIVE JACKPOT WINNERS</span>
              </div>
              <div className="bg-black/40 p-2">
                <LiveWinFeed />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
