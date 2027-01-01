'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
    getSettings,
    updateSettings,
    getStats,
    DEFAULT_SETTINGS,
    GameSettings,
    GameStats
} from '@/lib/game-store'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { ArrowLeft, Settings, BarChart3, AlertTriangle, RotateCcw, LogOut, UserCog, Trophy } from 'lucide-react'

export default function AdminDashboard() {
    const router = useRouter()
    const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS)
    const [stats, setStats] = useState<GameStats>({
        totalCoinsLostByUsers: 0,
        totalCoinsWonByInfluencer: 0,
        totalGamesPlayed: 0,
    })
    const [users, setUsers] = useState<any[]>([])
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        setSettings(getSettings())
        setStats(getStats())
        loadUsers()
    }, [])

    const loadUsers = () => {
        // Dynamic import to avoid SSR issues with localStorage
        import('@/lib/game-store').then(mod => {
            setUsers(mod.getAllUsers())
        })
    }

    const handleSettingChange = (key: keyof GameSettings, value: number | boolean) => {
        const updated = updateSettings({ [key]: value })
        setSettings(updated)
    }

    const handleUserWinRateChange = (userId: string, rate: number | undefined) => {
        import('@/lib/game-store').then(mod => {
            mod.setUserWinRate(userId, rate)
            loadUsers() // Reload to reflect changes
        })
    }

    const handleUserForceLossChange = (userId: string, count: number | undefined) => {
        import('@/lib/game-store').then(mod => {
            mod.setUserForceLossOverride(userId, count)
            loadUsers() // Reload to reflect changes
        })
    }

    const handleToggleWinRateOverride = (userId: string, enabled: boolean) => {
        import('@/lib/game-store').then(mod => {
            if (enabled) {
                // Enable override with current global value
                const user = users.find(u => u.id === userId)
                const currentValue = user?.isInfluencer ? settings.influencerWinRate : settings.regularUserWinRate
                mod.setUserWinRate(userId, currentValue)
            } else {
                // Disable override
                mod.setUserWinRate(userId, undefined)
            }
            loadUsers()
        })
    }

    const handleToggleForceLossOverride = (userId: string, enabled: boolean) => {
        import('@/lib/game-store').then(mod => {
            if (enabled) {
                // Enable override with current global value
                mod.setUserForceLossOverride(userId, settings.forceLossAfterWins)
            } else {
                // Disable override
                mod.setUserForceLossOverride(userId, undefined)
            }
            loadUsers()
        })
    }

    const handleToggleForceJackpot = (userId: string, enabled: boolean) => {
        import('@/lib/game-store').then(mod => {
            mod.setUserForceJackpot(userId, enabled)
            loadUsers()
        })
    }

    const handleResetAllOverrides = (userId: string) => {
        import('@/lib/game-store').then(mod => {
            mod.setUserWinRate(userId, undefined)
            mod.setUserForceLossOverride(userId, undefined)
            mod.setUserForceJackpot(userId, false)
            loadUsers()
        })
    }

    const resetToDefaults = () => {
        const updated = updateSettings(DEFAULT_SETTINGS)
        setSettings(updated)
    }

    const handleLogout = () => {
        router.push('/')
    }

    if (!mounted) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="animate-pulse text-gold text-xl">Loading...</div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#12121a] to-[#0a0a0f] p-4 md:p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link href="/play">
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Kembali
                        </Button>
                    </Link>
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <Settings className="w-6 h-6 text-gold" />
                        Admin Dashboard
                        <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full">
                            DEMO
                        </span>
                    </h1>
                </div>
                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={resetToDefaults}
                        className="border-muted-foreground/30"
                    >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset Default
                    </Button>
                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={handleLogout}
                    >
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                    </Button>
                </div>
            </div>

            {/* Info Banner */}
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-8">
                <div className="flex items-start gap-3">
                    <Settings className="w-5 h-5 text-red-400 mt-0.5" />
                    <div>
                        <h3 className="font-semibold text-red-400">Dashboard Admin Simulasi</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                            Dashboard ini menunjukkan kontrol yang dimiliki operator judi online untuk memanipulasi hasil permainan.
                            Dalam platform judi sungguhan, kontrol seperti ini digunakan untuk memastikan pemain selalu rugi dalam jangka panjang.
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Stats Panel */}
                <div className="bg-card/50 backdrop-blur border border-border rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <BarChart3 className="w-5 h-5 text-gold" />
                        <h2 className="text-lg font-semibold">Statistik Platform</h2>
                    </div>
                    <p className="text-xs text-muted-foreground mb-4">Data real-time dari simulasi</p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-background/50 rounded-lg p-4 border border-red-500/20">
                            <p className="text-xs text-red-400 mb-1">📉 Total Kerugian User</p>
                            <p className="text-2xl font-bold text-red-400">
                                {stats.totalCoinsLostByUsers.toLocaleString('id-ID')}
                            </p>
                            <p className="text-xs text-muted-foreground">koin virtual</p>
                        </div>
                        <div className="bg-background/50 rounded-lg p-4 border border-green-500/20">
                            <p className="text-xs text-green-400 mb-1">👑 Kemenangan Influencer</p>
                            <p className="text-2xl font-bold text-green-400">
                                {stats.totalCoinsWonByInfluencer.toLocaleString('id-ID')}
                            </p>
                            <p className="text-xs text-muted-foreground">koin virtual</p>
                        </div>
                    </div>

                    <div className="bg-background/50 rounded-lg p-4 border border-border mb-6">
                        <p className="text-xs text-muted-foreground mb-1">🎰 Total Permainan</p>
                        <p className="text-3xl font-bold text-foreground">{stats.totalGamesPlayed}</p>
                    </div>

                    <div className="bg-background/50 rounded-lg p-4 border border-gold/20">
                        <p className="text-sm text-gold mb-1">Profit Platform (Simulasi)</p>
                        <p className="text-2xl font-bold text-gold">
                            +{(stats.totalCoinsLostByUsers - stats.totalCoinsWonByInfluencer).toLocaleString('id-ID')}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Ini adalah berapa banyak koin yang "diambil" platform dari pemain
                        </p>
                    </div>
                </div>

                {/* Manipulation Controls */}
                <div className="bg-card/50 backdrop-blur border border-border rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <Settings className="w-5 h-5 text-gold" />
                        <h2 className="text-lg font-semibold">Kontrol Manipulasi</h2>
                    </div>
                    <p className="text-xs text-muted-foreground mb-6">Atur parameter permainan</p>

                    {/* Manipulation Mode Toggle */}
                    <div className="flex items-center justify-between mb-6 p-4 bg-background/50 rounded-lg border border-gold/20">
                        <div>
                            <p className="font-medium flex items-center gap-2">
                                <Settings className="w-4 h-4 text-gold" />
                                Mode Manipulasi
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Aktifkan untuk menggunakan win rate yang diatur
                            </p>
                        </div>
                        <button
                            onClick={() => handleSettingChange('manipulationMode', !settings.manipulationMode)}
                            className={`w-14 h-7 rounded-full transition-colors relative ${settings.manipulationMode ? 'bg-gold' : 'bg-muted'
                                }`}
                        >
                            <div
                                className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform ${settings.manipulationMode ? 'left-8' : 'left-1'
                                    }`}
                            />
                        </button>
                    </div>

                    {/* Win Rate Controls */}
                    <div className="space-y-6">
                        {/* Regular User Win Rate */}
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm flex items-center gap-2">
                                    <span className="text-red-400">📉</span> Win Rate Pemain Biasa
                                </span>
                                <span className="text-red-400 font-bold">{settings.regularUserWinRate}%</span>
                            </div>
                            <Slider
                                aria-label="Win rate pemain biasa"
                                min={0}
                                max={100}
                                step={1}
                                value={[settings.regularUserWinRate]}
                                onValueChange={([value]) => handleSettingChange('regularUserWinRate', value)}
                                className="py-3 [&_[data-slot=slider-range]]:bg-red-400 [&_[data-slot=slider-thumb]]:border-red-400"
                            />
                            <p className="text-xs text-muted-foreground mt-1">
                                Default: 15% - Sangat rendah untuk memastikan kerugian
                            </p>
                        </div>

                        {/* Influencer Win Rate */}
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm flex items-center gap-2">
                                    <span className="text-gold">👑</span> Win Rate Influencer
                                </span>
                                <span className="text-gold font-bold">{settings.influencerWinRate}%</span>
                            </div>
                            <Slider
                                aria-label="Win rate influencer"
                                min={0}
                                max={100}
                                step={1}
                                value={[settings.influencerWinRate]}
                                onValueChange={([value]) => handleSettingChange('influencerWinRate', value)}
                                className="py-3"
                            />
                            <p className="text-xs text-muted-foreground mt-1">
                                Default: 85% - Sangat tinggi untuk konten promosi
                            </p>
                        </div>

                        {/* RTP */}
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm flex items-center gap-2">
                                    <span className="text-yellow-400">📊</span> RTP (Return to Player)
                                </span>
                                <span className="text-yellow-400 font-bold">{settings.rtp}%</span>
                            </div>
                            <Slider
                                aria-label="RTP"
                                min={0}
                                max={100}
                                step={1}
                                value={[settings.rtp]}
                                onValueChange={([value]) => handleSettingChange('rtp', value)}
                                className="py-3 [&_[data-slot=slider-range]]:bg-yellow-400 [&_[data-slot=slider-thumb]]:border-yellow-400"
                            />
                            <p className="text-xs text-muted-foreground mt-1">
                                Default: 45% - Pemain hanya mendapat kembali 45% dari total taruhan
                            </p>
                        </div>

                        {/* Force Loss After Wins */}
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm flex items-center gap-2">
                                    <span className="text-red-400">❌</span> Paksa Kalah Setelah X Menang
                                </span>
                                <span className="text-red-400 font-bold">{settings.forceLossAfterWins} kali</span>
                            </div>
                            <Slider
                                aria-label="Paksa kalah setelah sejumlah kemenangan"
                                min={1}
                                max={10}
                                step={1}
                                value={[settings.forceLossAfterWins]}
                                onValueChange={([value]) => handleSettingChange('forceLossAfterWins', value)}
                                className="py-3 [&_[data-slot=slider-range]]:bg-red-400 [&_[data-slot=slider-thumb]]:border-red-400"
                            />
                            <p className="text-xs text-muted-foreground mt-1">
                                Default: 2 - Setelah 2 kemenangan berturut-turut, paksa kekalahan
                            </p>
                        </div>
                    </div>



                </div>

                {/* Specific User Management */}
                <div className="md:col-span-2 bg-card/50 backdrop-blur border border-border rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <UserCog className="w-5 h-5 text-gold" />
                        <h2 className="text-lg font-semibold">Manajemen User Spesifik</h2>
                    </div>
                    <p className="text-xs text-muted-foreground mb-6">Atur win rate khusus untuk user tertentu (override global settings)</p>

                    <div className="bg-background/30 rounded-lg border border-border overflow-hidden">
                        <div className="grid grid-cols-12 gap-4 p-4 border-b border-border bg-muted/20 text-xs font-semibold text-muted-foreground">
                            <div className="col-span-3 md:col-span-2">User Info</div>
                            <div className="col-span-2 md:col-span-1 text-center">Tipe</div>
                            <div className="col-span-7 md:col-span-6">Kontrol Custom</div>
                            <div className="col-span-12 md:col-span-3 text-right">Aksi</div>
                        </div>

                        <div className="max-h-[400px] overflow-y-auto">
                            {users.length === 0 ? (
                                <div className="p-8 text-center text-muted-foreground text-sm">
                                    Belum ada user yang terdaftar
                                </div>
                            ) : (
                                users.map(user => {
                                    const hasWinRateOverride = user.winRateOverride !== undefined
                                    const hasForceLossOverride = user.forceLossAfterWinsOverride !== undefined
                                    const hasForceJackpot = user.forceJackpot === true
                                    const hasAnyOverride = hasWinRateOverride || hasForceLossOverride || hasForceJackpot

                                    return (
                                        <div
                                            key={user.id}
                                            className={`grid grid-cols-12 gap-4 p-4 border-b border-border/50 items-start hover:bg-muted/10 transition-colors ${hasForceJackpot ? 'bg-yellow-500/10 border-l-4 border-l-yellow-500' :
                                                hasAnyOverride ? 'bg-blue-500/5' : ''
                                                }`}
                                        >
                                            <div className="col-span-3 md:col-span-2">
                                                <div className="font-semibold text-sm truncate">{user.username}</div>
                                                <div className="text-[10px] text-muted-foreground truncate font-mono">{user.id}</div>
                                            </div>
                                            <div className="col-span-2 md:col-span-1 text-center">
                                                {user.isInfluencer ? (
                                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-gold/20 text-gold border border-gold/30">
                                                        Influencer
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-muted text-muted-foreground border border-border">
                                                        Regular
                                                    </span>
                                                )}
                                            </div>
                                            <div className="col-span-7 md:col-span-6 space-y-4">
                                                {/* Win Rate Override Section */}
                                                <div className={`p-3 rounded-lg border ${hasWinRateOverride
                                                    ? 'border-blue-500/50 bg-blue-500/10'
                                                    : 'border-border/50 bg-background/30'
                                                    }`}>
                                                    <div className="flex items-center justify-between mb-2">
                                                        <label className="flex items-center gap-2 cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                checked={hasWinRateOverride}
                                                                onChange={(e) => handleToggleWinRateOverride(user.id, e.target.checked)}
                                                                className="w-3 h-3 rounded accent-blue-500"
                                                            />
                                                            <span className="text-xs font-medium">
                                                                Custom Win Rate
                                                            </span>
                                                        </label>
                                                        <div className="flex items-center gap-2">
                                                            {hasWinRateOverride ? (
                                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                                                                    CUSTOM: {user.winRateOverride}%
                                                                </span>
                                                            ) : (
                                                                <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-muted/50 text-muted-foreground border border-border">
                                                                    AUTO: {user.isInfluencer ? settings.influencerWinRate : settings.regularUserWinRate}%
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <Slider
                                                        aria-label={`Custom win rate ${user.username}`}
                                                        min={0}
                                                        max={100}
                                                        step={1}
                                                        disabled={!hasWinRateOverride}
                                                        value={[user.winRateOverride ?? (user.isInfluencer ? settings.influencerWinRate : settings.regularUserWinRate)]}
                                                        onValueChange={([value]) => handleUserWinRateChange(user.id, value)}
                                                        className={`py-3 [&_[data-slot=slider-range]]:bg-blue-500 [&_[data-slot=slider-thumb]]:border-blue-500 ${hasWinRateOverride ? 'opacity-100' : 'cursor-not-allowed opacity-40'}`}
                                                    />
                                                </div>

                                                {/* Force Loss Override Section */}
                                                <div className={`p-3 rounded-lg border ${hasForceLossOverride
                                                    ? 'border-red-500/50 bg-red-500/10'
                                                    : 'border-border/50 bg-background/30'
                                                    }`}>
                                                    <div className="flex items-center justify-between mb-2">
                                                        <label className="flex items-center gap-2 cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                checked={hasForceLossOverride}
                                                                onChange={(e) => handleToggleForceLossOverride(user.id, e.target.checked)}
                                                                className="w-3 h-3 rounded accent-red-500"
                                                            />
                                                            <span className="text-xs font-medium">
                                                                Custom Force Loss
                                                            </span>
                                                        </label>
                                                        <div className="flex items-center gap-2">
                                                            {hasForceLossOverride ? (
                                                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                                                                    CUSTOM: {user.forceLossAfterWinsOverride}x
                                                                </span>
                                                            ) : (
                                                                <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-muted/50 text-muted-foreground border border-border">
                                                                    AUTO: {settings.forceLossAfterWins}x
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <Slider
                                                        aria-label={`Custom force loss ${user.username}`}
                                                        min={1}
                                                        max={10}
                                                        step={1}
                                                        disabled={!hasForceLossOverride}
                                                        value={[user.forceLossAfterWinsOverride ?? settings.forceLossAfterWins]}
                                                        onValueChange={([value]) => handleUserForceLossChange(user.id, value)}
                                                        className={`py-3 [&_[data-slot=slider-range]]:bg-red-500 [&_[data-slot=slider-thumb]]:border-red-500 ${hasForceLossOverride ? 'opacity-100' : 'cursor-not-allowed opacity-40'}`}
                                                    />
                                                </div>

                                                {/* Force Jackpot Section */}
                                                <div className={`p-3 rounded-lg border ${hasForceJackpot
                                                    ? 'border-yellow-500/50 bg-yellow-500/20 ring-2 ring-yellow-500/50'
                                                    : 'border-border/50 bg-background/30'
                                                    }`}>
                                                    <div className="flex items-center justify-between">
                                                        <label className="flex items-center gap-2 cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                checked={hasForceJackpot}
                                                                onChange={(e) => handleToggleForceJackpot(user.id, e.target.checked)}
                                                                className="w-4 h-4 rounded accent-yellow-500"
                                                            />
                                                            <span className="text-xs font-semibold flex items-center gap-1">
                                                                <span className="text-xl">👑</span>
                                                                Force Jackpot
                                                            </span>
                                                        </label>
                                                        {hasForceJackpot && (
                                                            <span className="px-2 py-1 rounded text-[10px] font-bold bg-yellow-500/30 text-yellow-300 border border-yellow-500/50 animate-pulse">
                                                                AKTIF - 100x Setiap Spin!
                                                            </span>
                                                        )}
                                                    </div>
                                                    {hasForceJackpot && (
                                                        <p className="text-[10px] text-yellow-200/70 mt-2">
                                                            ⚠️ User akan dapat JACKPOT (semua mahkota 👑) di setiap spin selama toggle ini aktif
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="col-span-12 md:col-span-3 text-right flex flex-col gap-2 items-end justify-center">
                                                {hasAnyOverride && (
                                                    <Button
                                                        variant="outline"
                                                        onClick={() => handleResetAllOverrides(user.id)}
                                                        className="h-7 px-3 text-xs border-destructive/30 text-destructive hover:bg-destructive/10"
                                                    >
                                                        <RotateCcw className="w-3 h-3 mr-1" />
                                                        Reset Semua
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    )
                                })
                            )}
                        </div>
                    </div>
                </div>
            </div>


        </div >
    )
}
