"use client"

import Link from "next/link"
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Flame,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const providers = [
  { name: "Hot Games", icon: "🔥" },
  { name: "Pragmatic Play", icon: "✦" },
  { name: "Spadegaming", icon: "♠" },
  { name: "Fastspin", icon: "⚡" },
  { name: "Microgaming", icon: "◉" },
  { name: "Playtech", icon: "⟳" },
  { name: "PG Soft", icon: "PG" },
  { name: "JILI", icon: "JILI" },
  { name: "RSG", icon: "RSG" },
  { name: "FC Gaming", icon: "FC" },
  { name: "PP POP", icon: "POP" },
]

const games = [
  { name: "Gates of Olympus", provider: "Pragmatic Play", image: "/img/gates.jpeg", tag: "HOT" },
  { name: "Mahjong Wins", provider: "PG Soft", image: "/img/mahjong-wins.webp", tag: "POPULAR" },
  { name: "Mahjong Ways", provider: "PG Soft", image: "/img/mahjong-ways.webp", tag: "" },
  { name: "Poker Win", provider: "Pragmatic Play", image: "/img/pokerwin.webp", tag: "NEW" },
  { name: "Gates of Olympus", provider: "Pragmatic Play", image: "/img/gates.jpeg", tag: "" },
  { name: "Mahjong Wins", provider: "PG Soft", image: "/img/mahjong-wins.webp", tag: "HOT" },
  { name: "Mahjong Ways", provider: "PG Soft", image: "/img/mahjong-ways.webp", tag: "" },
]

const navItems = [
  { label: "SLOT", icon: "▣" },
  { label: "SPORTS", icon: "◉" },
  { label: "CASINO", icon: "◌" },
  { label: "CRASH GAME", icon: "⟳" },
  { label: "FISHING", icon: "♧" },
  { label: "LOTTERY", icon: "◎" },
  { label: "POKER", icon: "♠" },
  { label: "PROMO", icon: "♧" },
  { label: "VIP", icon: "♛" },
]

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#03131e] text-white">
      <div className="border-b border-white/10 bg-[#061b29]">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-4 text-xs text-slate-300">
          <span className="flex items-center gap-2"><span className="text-base">🇮🇩</span> Indonesia⌄</span>
          <div className="flex items-center gap-2">
            <Link href="/login"><Button size="sm" className="h-7 rounded-sm bg-slate-100 px-6 text-[11px] font-bold text-[#008b9a] hover:bg-white">LOGIN</Button></Link>
            <Link href="/register"><Button size="sm" className="h-7 rounded-sm bg-[#c51f26] px-5 text-[11px] font-black text-white hover:bg-red-600">JOIN NOW!</Button></Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#041925]/95 shadow-lg backdrop-blur">
        <div className="mx-auto flex min-h-[82px] max-w-[1440px] items-center justify-between gap-5 px-4">
          <Link href="/" className="shrink-0 text-[32px] font-black leading-none tracking-[-3px] text-[#00a2b5] sm:text-[38px]">JACKPOT<span className="text-white">777</span></Link>
          <nav className="hidden flex-1 items-center justify-center gap-4 lg:flex xl:gap-7">
            {navItems.map((item) => (
              <Link key={item.label} href={item.label === "PROMO" ? "#games" : "/login"} className="group flex min-w-12 flex-col items-center gap-1 text-[10px] font-bold text-slate-300 transition hover:text-[#13c8c3]">
                <span className="text-[23px] leading-6 text-[#06b8b3] group-hover:scale-110">{item.icon}</span>{item.label}
              </Link>
            ))}
          </nav>
          <Link href="/register" className="hidden shrink-0 items-center gap-2 rounded-md border border-[#00b6bd]/50 px-3 py-2 text-xs font-bold text-[#26d4d0] sm:flex lg:hidden"><Users className="h-4 w-4" /> JOIN</Link>
          <div className="flex items-center gap-2 lg:hidden">
            <Link href="/login"><Button variant="outline" size="sm" className="border-[#12bdbb]/40 text-[#12bdbb]">LOGIN</Button></Link>
            <Link href="/register"><Button size="sm" className="bg-[#bd2028] font-bold">DAFTAR</Button></Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-3 pt-4 sm:px-5">
        <section className="relative isolate min-h-[290px] overflow-hidden rounded-xl border border-[#10b9bd]/25 bg-[radial-gradient(ellipse_at_70%_50%,#115765_0%,#0c3445_35%,#071e2c_75%)] sm:min-h-[350px]">
          <div className="absolute -right-20 -top-36 -z-10 h-[420px] w-[420px] rounded-full border-[35px] border-[#28d4c4]/10" />
          <div className="absolute -right-5 bottom-0 -z-10 h-40 w-2/3 bg-gradient-to-t from-[#00aab0]/15 to-transparent" />
          <div className="relative z-10 flex min-h-[290px] items-center px-6 py-8 sm:min-h-[350px] sm:px-12 lg:w-[56%]">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#2ad7c4]/30 bg-[#0c222d]/65 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#49e0d0]"><Sparkles className="h-3.5 w-3.5" /> GAME PILIHAN MINGGU INI</div>
              <h1 className="text-4xl font-black leading-[0.98] tracking-tight sm:text-6xl">MAIN SERU,<br /><span className="text-[#20d3c4]">TEMUKAN</span> GAME<br />FAVORITMU</h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">Jelajahi koleksi permainan dalam simulasi edukasi ini. Semua saldo dan hasil permainan hanya virtual.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/login"><Button className="h-11 bg-[#08b6ad] px-5 font-black text-[#04151e] hover:bg-[#25d8c9]">LIHAT PERMAINAN <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
                <Link href="/data-risk"><Button variant="outline" className="h-11 border-white/25 bg-black/10 px-5 font-bold text-white hover:bg-white/10"><ShieldCheck className="mr-2 h-4 w-4 text-[#25d4ca]" /> TENTANG SIMULASI</Button></Link>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-[-28px] right-[-12px] hidden h-[330px] w-[49%] items-end justify-center gap-3 overflow-hidden sm:flex">
            {[games[1], games[0], games[2]].map((game, index) => (
              <div key={`${game.name}-${index}`} className={`relative w-[27%] overflow-hidden rounded-t-xl border border-white/25 shadow-2xl ${index === 1 ? "z-10 h-[300px] -translate-y-1" : "h-[250px] opacity-75"}`}>
                <img src={game.image} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 text-xs font-bold">{game.name}</div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-3 right-4 z-20 hidden gap-2 sm:flex"><button aria-label="Banner sebelumnya" className="grid h-9 w-9 place-items-center rounded bg-black/40 text-white hover:bg-[#08aaa9]"><ChevronLeft className="h-5 w-5" /></button><button aria-label="Banner berikutnya" className="grid h-9 w-9 place-items-center rounded bg-black/40 text-white hover:bg-[#08aaa9]"><ChevronRight className="h-5 w-5" /></button></div>
        </section>

        <section aria-label="Kategori penyedia game" className="relative mt-5">
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
            {providers.map((provider, index) => (
              <Link href="/login" key={provider.name} className={`flex h-[62px] min-w-[112px] shrink-0 flex-col items-center justify-center rounded border px-3 text-center transition sm:min-w-[126px] ${index === 0 ? "border-[#04c9c0] bg-[#082b35] text-white" : "border-white/15 bg-[#071b28] text-slate-300 hover:border-[#04c9c0]/60 hover:text-white"}`}>
                <span className={`mb-1 text-lg font-black ${index === 0 ? "text-orange-400" : "text-[#13c8c1]"}`}>{provider.icon}</span><span className="text-[10px] font-semibold">{provider.name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section id="games" className="pb-12 pt-4">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div><div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#16c9c1]"><Flame className="h-4 w-4 text-orange-400" /> Koleksi Game</div><h2 className="text-xl font-black sm:text-2xl">Game Populer</h2></div>
            <Link href="/login" className="flex items-center gap-1 text-xs font-bold text-[#21c9c2] hover:text-white">Lihat semua <ChevronRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
            {games.map((game, index) => (
              <Link href="/login" key={`${game.name}-${index}`} className="group overflow-hidden rounded-md border border-white/10 bg-[#111e2a] transition hover:-translate-y-1 hover:border-[#16c9c1]/70 hover:shadow-[0_10px_30px_rgba(0,190,185,0.14)]">
                <div className="relative aspect-[0.82] overflow-hidden bg-[#132633]">
                  <img src={game.image} alt={game.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                  {game.tag && <span className="absolute left-2 top-2 rounded-sm bg-[#cf2429] px-2 py-1 text-[9px] font-black tracking-wide text-white">{game.tag}</span>}
                  <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 to-transparent" />
                </div>
                <div className="flex min-h-[48px] items-center gap-2 px-2.5 py-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#07141e] text-[9px] font-black text-[#12c8c0]">{game.provider === "PG Soft" ? "PG" : "P"}</span>
                  <div className="min-w-0"><p className="truncate text-[11px] font-bold text-slate-100">{game.name}</p><p className="truncate text-[9px] text-slate-500">{game.provider}</p></div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <footer className="border-t border-white/10 bg-[#061923]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="font-black tracking-wide text-[#15c3be]">JACKPOT777 <span className="font-normal text-slate-500">· Simulasi Edukasi KKN</span></p><p className="mt-1">Permainan dan saldo pada situs ini bersifat virtual.</p></div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2"><Link href="/data-risk" className="hover:text-white">Risiko Data Pribadi</Link><Link href="/login" className="hover:text-white">Masuk Simulasi</Link><span className="flex items-center gap-1"><CircleHelp className="h-3.5 w-3.5" /> Bantuan edukasi</span></div>
        </div>
      </footer>

      <Link href="/data-risk" aria-label="Baca informasi edukasi" className="fixed bottom-4 right-4 z-50 grid h-12 w-12 place-items-center rounded-full bg-[#08aaa9] text-[#06202a] shadow-lg shadow-cyan-950/40 transition hover:scale-105"><MessageCircle className="h-5 w-5" /></Link>
    </main>
  )
}
