"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { AlertTriangle, TrendingDown, Eye, Shield, ExternalLink } from "lucide-react"
import type { User } from "@/lib/game-store"

interface ReflectionModalProps {
  open: boolean
  onClose: () => void
  user: User
  gameHistory: Array<{ won: boolean; amount: number }>
}

export function ReflectionModal({ open, onClose, user, gameHistory }: ReflectionModalProps) {
  const totalLost = gameHistory.filter(g => !g.won).reduce((sum, g) => sum + g.amount, 0)
  const totalWon = gameHistory.filter(g => g.won).reduce((sum, g) => sum + g.amount, 0)
  const netResult = totalWon - totalLost
  
  const winRate = user.gamesPlayed > 0 
    ? ((user.totalWins / user.gamesPlayed) * 100).toFixed(1) 
    : "0"

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-card border-warning/50 border-2">
        <DialogHeader className="text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-warning/20 flex items-center justify-center mb-4">
            <AlertTriangle className="w-8 h-8 text-warning" />
          </div>
          <DialogTitle className="text-2xl">
            Saatnya Refleksi
          </DialogTitle>
          <DialogDescription>
            Mari lihat apa yang sebenarnya terjadi
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-6">
          {/* Stats breakdown */}
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
            <h4 className="font-semibold text-destructive mb-3 flex items-center gap-2">
              <TrendingDown className="w-4 h-4" />
              Statistik Permainanmu
            </h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Total Permainan</p>
                <p className="font-bold text-lg">{user.gamesPlayed}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Win Rate</p>
                <p className="font-bold text-lg text-destructive">{winRate}%</p>
              </div>
              <div>
                <p className="text-muted-foreground">Total Kalah</p>
                <p className="font-bold text-lg text-destructive">-{totalLost}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Hasil Akhir</p>
                <p className={`font-bold text-lg ${netResult >= 0 ? "text-neon-green" : "text-destructive"}`}>
                  {netResult >= 0 ? "+" : ""}{netResult}
                </p>
              </div>
            </div>
          </div>

          {/* The truth */}
          <div className="bg-card border border-border rounded-lg p-4 space-y-3">
            <h4 className="font-semibold flex items-center gap-2">
              <Eye className="w-4 h-4 text-warning" />
              Yang Perlu Kamu Ketahui
            </h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-destructive">1.</span>
                <span>
                  <strong>Sistem ini dimanipulasi</strong> - Win rate diatur sangat rendah untuk 
                  pemain biasa (sekitar 15%), sementara influencer diatur untuk selalu menang (85%).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive">2.</span>
                <span>
                  <strong>{`"Hampir menang" adalah jebakan`}</strong> - Animasi yang menunjukkan 
                  kamu hampir menang dirancang untuk membuatmu terus bermain.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive">3.</span>
                <span>
                  <strong>Kemenangan kecil adalah umpan</strong> - Kemenangan sesekali membuatmu 
                  merasa bisa menang besar, padahal dalam jangka panjang kamu pasti rugi.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive">4.</span>
                <span>
                  <strong>Influencer tidak menunjukkan realita</strong> - Mereka dibayar dan 
                  akunnya diatur untuk menang, menciptakan ilusi kemenangan yang mudah.
                </span>
              </li>
            </ul>
          </div>

          {/* Call to action */}
          <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-primary mb-1">Lindungi Dirimu</h4>
                <p className="text-sm text-muted-foreground">
                  Jika kamu atau orang terdekat memiliki masalah dengan judi, segera cari bantuan. 
                  Judi online adalah jalan menuju kehancuran finansial dan kesehatan mental.
                </p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-col">
          <Link href="/data-risk" className="w-full">
            <Button className="w-full gap-2 bg-transparent" variant="outline">
              <ExternalLink className="w-4 h-4" />
              Pelajari Risiko Data Pribadi
            </Button>
          </Link>
          <Button onClick={onClose} className="w-full bg-primary text-primary-foreground">
            Saya Mengerti - Lanjutkan Simulasi
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
