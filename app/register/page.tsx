"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { User, Lock, ArrowRight, ShieldCheck, Crown, Gift } from "lucide-react"

export default function RegisterPage() {
    const router = useRouter()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        if (!username.trim() || !password.trim() || !confirmPassword.trim()) {
            setError("Semua field harus diisi")
            return
        }

        if (username.trim().length < 4) {
            setError("Username minimal 4 karakter")
            return
        }

        if (password.length < 4) {
            setError("Password minimal 4 karakter")
            return
        }

        if (password !== confirmPassword) {
            setError("Konfirmasi password tidak cocok")
            return
        }

        const lowercaseUsername = username.toLowerCase().trim()

        // Check reserved usernames
        if (["korban", "buzzer", "admin"].includes(lowercaseUsername)) {
            setError("Username tidak tersedia")
            return
        }

        // Get existing users from localStorage
        const existingUsers = JSON.parse(localStorage.getItem("registeredUsers") || "{}")

        // Check if username already exists
        if (existingUsers[lowercaseUsername]) {
            setError("Username sudah terdaftar")
            return
        }

        setIsLoading(true)

        // Simulate loading
        await new Promise(resolve => setTimeout(resolve, 800))

        // Save new user to localStorage
        existingUsers[lowercaseUsername] = {
            password: password,
            isInfluencer: false,
            isAdmin: false,
            balance: 100000, // Starting balance in IDR
            createdAt: new Date().toISOString()
        }
        localStorage.setItem("registeredUsers", JSON.stringify(existingUsers))

        setIsLoading(false)

        // Redirect to login with success message
        router.push("/login?registered=true")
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
                        <CardTitle className="text-xl text-center text-white">DAFTAR MEMBER BARU</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleRegister} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="username" className="text-muted-foreground">Username</Label>
                                <div className="relative">
                                    <Input
                                        id="username"
                                        placeholder="Masukkan username (min. 4 karakter)"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="bg-[#061923]/80 border-white/10 text-white pl-10 focus:border-[#16c9c1] focus:ring-[#16c9c1]/20 h-12"
                                    />
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-muted-foreground">Password</Label>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="Masukkan password (min. 4 karakter)"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="bg-[#061923]/80 border-white/10 text-white pl-10 focus:border-[#16c9c1] focus:ring-[#16c9c1]/20 h-12"
                                    />
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword" className="text-muted-foreground">Konfirmasi Password</Label>
                                <div className="relative">
                                    <Input
                                        id="confirmPassword"
                                        type="password"
                                        placeholder="Ulangi password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="bg-[#061923]/80 border-white/10 text-white pl-10 focus:border-[#16c9c1] focus:ring-[#16c9c1]/20 h-12"
                                    />
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                </div>
                            </div>

                            {error && (
                                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-sm text-red-500 text-center animate-shake">
                                    {error}
                                </div>
                            )}

                            {/* Bonus Promo */}
                            <div className="bg-gradient-to-r from-[#16c9c1]/20 to-transparent border-l-4 border-[#16c9c1] rounded-r-lg p-3">
                                <div className="flex items-center gap-3">
                                    <div className="bg-[#16c9c1]/20 p-2 rounded-full">
                                        <Gift className="w-5 h-5 text-[#20d3c4]" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#20d3c4] font-bold">BONUS NEW MEMBER IDR 100.000</p>
                                        <p className="text-[10px] text-muted-foreground">Daftar sekarang dan langsung dapat bonus!</p>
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
                                    <span className="flex items-center gap-2">DAFTAR SEKARANG <ArrowRight className="w-4 h-4" /></span>
                                )}
                            </Button>
                        </form>

                        <div className="mt-6 text-center space-y-4">
                            <p className="text-sm text-muted-foreground">
                                Sudah punya akun? {" "}
                                <Link href="/login" className="text-[#20d3c4] font-bold hover:underline">Login Disini</Link>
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
