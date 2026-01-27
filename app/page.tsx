"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Flame, Zap, Gift, Smartphone, MessageCircle, ChevronRight, Star, CreditCard } from "lucide-react"

// Fake data for the ticker
const WINNERS = [
  { name: "BudiS***", amount: "IDR 50.000.000", game: "Gates of Olympus" },
  { name: "Dragon***", amount: "IDR 12.500.000", game: "Mahjong Ways" },
  { name: "Hoki88", amount: "IDR 250.000.000", game: "Starlight Princess" },
  { name: "SlotG***", amount: "IDR 5.000.000", game: "Sweet Bonanza" },
  { name: "Zeus***", amount: "IDR 88.000.000", game: "Gates of Olympus" },
]

export default function LandingPage() {
  const [activePromo, setActivePromo] = useState(0)

  // Auto-rotate promos
  useEffect(() => {
    const interval = setInterval(() => {
      setActivePromo((prev) => (prev + 1) % 3)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className="min-h-screen bg-background text-foreground overflow-x-hidden relative"
      style={{
        backgroundImage: 'url(/img/background.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/70 z-0" />
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-gold/20 shadow-lg shadow-gold/5 relative">
        <div className="container mx-auto px-2 py-3 flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-gold to-yellow-600 flex items-center justify-center shadow-lg shadow-gold/20 animate-pulse-glow">
              <span className="font-black text-black text-base sm:text-xl italic">777</span>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-base sm:text-xl text-gold leading-none tracking-tighter">JACKPOT777</span>
              <span className="text-[8px] sm:text-[10px] text-muted-foreground font-bold tracking-widest">OFFICIAL SITE</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="#" className="text-gold hover:text-white transition-colors">SLOTS</Link>
            <Link href="#" className="text-muted-foreground hover:text-white transition-colors">LIVE CASINO</Link>
            <Link href="#" className="text-muted-foreground hover:text-white transition-colors">SPORTS</Link>
            <Link href="#" className="text-muted-foreground hover:text-white transition-colors">PROMOSI</Link>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link href="/login">
              <Button variant="outline" size="sm" className="border-gold text-gold hover:bg-gold/10 font-bold hidden sm:flex text-xs sm:text-sm px-2 sm:px-4">
                MASUK
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="bg-gradient-to-r from-gold to-yellow-600 text-black font-black hover:opacity-90 shadow-lg shadow-gold/20 animate-pulse text-xs sm:text-sm px-3 sm:px-4">
                DAFTAR
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Live Winners Ticker */}
      <div className="bg-black/50 border-b border-white/5 py-2 overflow-hidden relative z-10">
        <div className="flex animate-ticker whitespace-nowrap gap-8 items-center">
          {[...WINNERS, ...WINNERS, ...WINNERS].map((winner, i) => (
            <div key={i} className="flex items-center gap-2 text-xs font-mono">
              <Trophy className="w-3 h-3 text-gold" />
              <span className="text-muted-foreground">{winner.name}</span>
              <span className="text-neon-green font-bold">{winner.amount}</span>
              <span className="text-white/50">on {winner.game}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-6 sm:py-12 px-3 sm:px-4 overflow-hidden z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/20 via-background to-background z-0" />

        <div className="container mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-6 sm:mb-12">
            <div className="inline-flex items-center gap-1 sm:gap-2 bg-gradient-to-r from-gold/20 to-transparent border border-gold/30 rounded-full px-2 sm:px-4 py-1 sm:py-1.5 mb-4 sm:mb-6">
              <Flame className="w-3 h-3 sm:w-4 sm:h-4 text-gold animate-bounce" />
              <span className="text-[10px] sm:text-xs font-bold text-gold tracking-wider">SITUS GACOR TERPERCAYA #1 INDONESIA</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black mb-4 sm:mb-6 leading-tight">
              MENANG <span className="bg-clip-text bg-gradient-to-r from-gold via-yellow-200 to-gold animate-shimmer">JACKPOT</span> HARI INI
              <br />
              <span className="text-white text-2xl sm:text-4xl md:text-6xl">PASTI BAYAR LUNAS!</span>
            </h1>

            <p className="text-sm sm:text-lg text-muted-foreground mb-6 sm:mb-8 text-balance max-w-2xl mx-auto px-2">
              Nikmati sensasi kemenangan tanpa batas dengan RTP tertinggi 98.9%.
              Deposit hitungan detik, Withdraw kilat 24 jam nonstop.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-2">
              <Link href="/login" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-neon-green to-green-600 text-black font-black text-base sm:text-lg h-12 sm:h-14 px-6 sm:px-8 hover:scale-105 transition-transform shadow-[0_0_20px_rgba(72,255,145,0.3)]">
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5 mr-2 fill-black" />
                  LOGIN SEKARANG
                </Button>
              </Link>
              <Link href="/login" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/20 hover:bg-white/5 h-12 sm:h-14 px-6 sm:px-8 font-bold text-sm sm:text-base">
                  <Gift className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-gold" />
                  KLAIM BONUS 100%
                </Button>
              </Link>
            </div>
          </div>

          {/* Game Grid with "Hot" Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 max-w-5xl mx-auto">
            {[
              { name: "Gates of Olympus", provider: "Pragmatic Play", rtp: "99.2%", hot: true, img: "/img/gates.jpeg" },
              { name: "Mahjong Wins 3", provider: "PG Soft", rtp: "98.8%", hot: true, img: "/img/mahjong-wins.webp" },
              { name: "Mahjong Ways", provider: "PG Soft", rtp: "97.5%", hot: false, img: "/img/mahjong-ways.webp" },
              { name: "Poker Win", provider: "Pragmatic Play", rtp: "96.9%", hot: false, img: "/img/pokerwin.webp" },
            ].map((game, i) => (
              <Link href="/login" key={i}>
                <Card className="bg-card border-none overflow-hidden group hover:ring-2 hover:ring-gold transition-all cursor-pointer relative">
                  <div className="absolute top-1 right-1 sm:top-2 sm:right-2 z-10 flex gap-1">
                    {game.hot && (
                      <span className="bg-red-600 text-white text-[8px] sm:text-[10px] font-black px-1.5 sm:px-2 py-0.5 rounded shadow-lg animate-pulse">
                        HOT
                      </span>
                    )}
                  </div>
                  <div className="aspect-[3/4] p-2 sm:p-4 flex flex-col justify-end relative" style={{ backgroundImage: `url(${game.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                    <div className="relative z-10">
                      <h3 className="font-bold text-white text-sm sm:text-lg leading-tight">{game.name}</h3>
                      <p className="text-white/60 text-[10px] sm:text-xs mb-1 sm:mb-2">{game.provider}</p>
                      <div className="flex items-center gap-1">
                        <div className="w-full bg-black/50 h-1 sm:h-1.5 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-green-500 to-neon-green" style={{ width: game.rtp }} />
                        </div>
                        <span className="text-[8px] sm:text-[10px] text-neon-green font-bold">{game.rtp}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features / Benefits */}
      <section className="py-8 sm:py-16 px-3 sm:px-4 bg-card/30 border-y border-white/5 relative z-10">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 text-center">
            <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/5">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                <Smartphone className="w-6 h-6 sm:w-8 sm:h-8 text-gold" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gold mb-1 sm:mb-2">Akses Mudah</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">Mainkan kapan saja dimana saja melalui Smartphone Android & iOS Anda.</p>
            </div>
            <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/5">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-gold" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gold mb-1 sm:mb-2">Deposit Kilat</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">Proses deposit otomatis hanya 1 detik. Support Bank & E-Wallet 24 Jam.</p>
            </div>
            <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/5">
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                <Start className="w-6 h-6 sm:w-8 sm:h-8 text-gold" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gold mb-1 sm:mb-2">Bonus Melimpah</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">Bonus New Member 100%, Cashback Mingguan 5%, dan Event Petir zeus.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Payment Methods */}
      <footer className="py-8 sm:py-12 px-3 sm:px-4 bg-black text-center text-muted-foreground text-sm relative z-10">
        <div className="container mx-auto max-w-4xl">
          <p className="mb-4 sm:mb-6 font-medium text-white/40 text-xs sm:text-sm">METODE PEMBAYARAN TERLENGKAP</p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-12 opacity-70 grayscale hover:grayscale-0 transition-all">
            {/* Bank & E-Wallet Logos */}
            {[
              { name: "BCA", src: "/img/bca.png" },
              { name: "Mandiri", src: "/img/mandiri.png" },
              { name: "BRI", src: "/img/bri.png" },
              { name: "BNI", src: "/img/bni.png" },
              { name: "DANA", src: "/img/DANA.webp" },
              { name: "OVO", src: "/img/OVO.webp" },
              { name: "SeaBank", src: "/img/seabank.png" },
              { name: "QRIS", src: "/img/QR.webp" },
            ].map((payment) => (
              <div key={payment.name} className="bg-white px-2 sm:px-3 py-1.5 sm:py-2 rounded flex items-center justify-center h-8 sm:h-10 w-14 sm:w-20">
                <img
                  src={payment.src}
                  alt={payment.name}
                  className="max-h-4 sm:max-h-6 max-w-full object-contain"
                />
              </div>
            ))}
          </div>

          <div className="space-y-3 sm:space-y-4">
            <p className="text-[10px] sm:text-xs">
              Copyright © 2024 JACKPOT777. All rights reserved.
              <br />
              Situs ini telah memiliki lisensi resmi dari PAGCOR dan BMM Testlabs.
            </p>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-[10px] sm:text-xs">
              <Link href="#" className="hover:text-gold">Hubungi Kami</Link>
              <Link href="#" className="hover:text-gold">Syarat & Ketentuan</Link>
              <Link href="#" className="hover:text-gold">Kebijakan Privasi</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Live Chat */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        <Button className="h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg shadow-green-500/20 flex flex-col items-center justify-center p-0 animate-bounce">
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          <span className="text-[7px] sm:text-[8px] font-bold text-white leading-none">CHAT</span>
        </Button>
      </div>
    </div>
  )
}

function Start(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}
