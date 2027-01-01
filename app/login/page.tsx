"use client"

import React, { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { User, Coins, Lock, ArrowRight, ShieldCheck, Crown, CheckCircle } from "lucide-react"
import { registerUser, loginAsInfluencer, setCurrentUser } from "@/lib/game-store"

// Static accounts
const STATIC_ACCOUNTS = {
  korban: { password: "korban", isInfluencer: false, isAdmin: false },
  influencer: { password: "influencer", isInfluencer: true, isAdmin: false },
  admin: { password: "admin", isInfluencer: false, isAdmin: true },
}

function LoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (searchParams.get("registered") === "true") {
      setSuccess("Akun berhasil dibuat! Silakan login.")
    }
  }, [searchParams])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!username.trim() || !password.trim()) {
      setError("Masukkan username dan password")
      return
    }

    const lowercaseUsername = username.toLowerCase().trim()

    // Check static accounts first
    const staticAccount = STATIC_ACCOUNTS[lowercaseUsername as keyof typeof STATIC_ACCOUNTS]

    // Check localStorage for registered users
    const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "{}")
    const registeredAccount = registeredUsers[lowercaseUsername]

    if (!staticAccount && !registeredAccount) {
      setError("Username tidak ditemukan")
      return
    }

    // Validate password
    const account = staticAccount || registeredAccount
    if (account.password !== password) {
      setError("Password salah")
      return
    }

    setIsLoading(true)

    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 800))

    if (staticAccount?.isAdmin) {
      localStorage.setItem('isAdmin', 'true')
    } else if (staticAccount?.isInfluencer) {
      loginAsInfluencer()
    } else {
      // For registered users or korban
      const user = registerUser(lowercaseUsername)
      // If it's a registered user, set their balance from localStorage
      if (registeredAccount && registeredAccount.balance) {
        user.coins = registeredAccount.balance
      }
      setCurrentUser(user)
    }

    // Store current logged in user
    localStorage.setItem('currentUsername', lowercaseUsername)

    setIsLoading(false)

    if (staticAccount?.isAdmin) {
      router.push("/admin")
    } else {
      router.push("/play")
    }
  }

  return (
    <div className="min-h-screen bg-[#03131e] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#16c9c1]/10 via-[#03131e] to-[#03131e] opacity-50" />
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#16c9c1]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#08b6ad]/5 rounded-full blur-[100px]" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex flex-col items-center gap-2 mb-4 group">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#20d3c4] to-[#087f86] flex items-center justify-center shadow-[0_0_30px_rgba(22,201,193,0.25)] group-hover:scale-110 transition-transform duration-300">
              <span className="font-black text-black text-2xl italic">777</span>
            </div>
            <h1 className="font-black text-3xl text-[#20d3c4] tracking-tighter drop-shadow-md">JACKPOT777</h1>
          </Link>
          <div className="flex items-center justify-center gap-2">
            <span className="bg-[#16c9c1]/10 text-[#20d3c4] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16c9c1]/20 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> OFFICIAL PARTNER
            </span>
            <span className="bg-[#16c9c1]/10 text-[#20d3c4] text-[10px] font-bold px-2 py-0.5 rounded border border-[#16c9c1]/20 flex items-center gap-1">
              <Crown className="w-3 h-3" /> VIP ACCESS
            </span>
          </div>
        </div>

        <Card className="bg-[#071b28]/95 border-[#16c9c1]/30 shadow-2xl backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl text-center text-white">LOGIN MEMBER</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-muted-foreground">Username / No. HP</Label>
                <div className="relative">
                  <Input
                    id="username"
                    placeholder="Contoh: user123"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="bg-[#061923]/80 border-white/10 text-white pl-10 focus:border-[#16c9c1] focus:ring-[#16c9c1]/20 h-12"
                  />
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password" className="text-muted-foreground">Password</Label>
                  <a href="#" className="text-xs text-[#20d3c4] hover:text-white transition-colors">Lupa Password?</a>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type="password"
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-[#061923]/80 border-white/10 text-white pl-10 focus:border-[#16c9c1] focus:ring-[#16c9c1]/20 h-12"
                  />
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                </div>
              </div>

              {success && (
                <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-3 text-sm text-green-500 text-center flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  {success}
                </div>
              )}

              {error && (
                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-sm text-red-500 text-center animate-shake">
                  {error}
                </div>
              )}

              {/* Fake Promo in Login */}
              <div className="bg-gradient-to-r from-[#16c9c1]/20 to-transparent border-l-4 border-[#16c9c1] rounded-r-lg p-3">
                <div className="flex items-center gap-3">
                  <div className="bg-[#16c9c1]/20 p-2 rounded-full">
                    <Coins className="w-5 h-5 text-[#20d3c4]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#20d3c4] font-bold">BONUS NEW MEMBER 100%</p>
                    <p className="text-[10px] text-muted-foreground">Langsung masuk ke saldo akun!</p>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#08b6ad] to-[#087f86] text-[#04151e] font-black hover:opacity-90 h-12 shadow-[0_0_20px_rgba(22,201,193,0.2)]"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">Memproses...</span>
                ) : (
                  <span className="flex items-center gap-2">MASUK SEKARANG <ArrowRight className="w-4 h-4" /></span>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center space-y-4">
              <p className="text-sm text-muted-foreground">
                Belum punya akun? {" "}
                <Link href="/register" className="text-[#20d3c4] font-bold hover:underline">Daftar Disini</Link>
              </p>
              <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground pt-4 border-t border-white/10">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Online Server
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#03131e] flex items-center justify-center"><span className="text-[#20d3c4]">Loading...</span></div>}>
      <LoginContent />
    </Suspense>
  )
}
