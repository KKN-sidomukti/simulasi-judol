"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Gift, Zap, RotateCcw, AlertTriangle } from "lucide-react"

interface PsychologicalPopupProps {
  open: boolean
  type: "almostWin" | "tryAgain" | "bonus"
  onClose: () => void
}

export function PsychologicalPopup({ open, type, onClose }: PsychologicalPopupProps) {
  const [showEducation, setShowEducation] = useState(false)

  useEffect(() => {
    if (open) {
      setShowEducation(false)
    }
  }, [open])

  const content = {
    almostWin: {
      icon: <Zap className="w-8 h-8 text-warning" />,
      title: "HAMPIR MENANG!",
      description: "Kamu sangat dekat dengan jackpot! Satu putaran lagi mungkin membawa keberuntungan!",
      buttonText: "Putar Lagi!",
      bgColor: "bg-warning/10",
      borderColor: "border-warning/30",
    },
    tryAgain: {
      icon: <RotateCcw className="w-8 h-8 text-primary" />,
      title: "Jangan Menyerah!",
      description: "Keberuntungan bisa berubah kapan saja. Banyak pemain menang setelah beberapa kekalahan!",
      buttonText: "Coba Lagi!",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30",
    },
    bonus: {
      icon: <Gift className="w-8 h-8 text-neon-green" />,
      title: "BONUS KHUSUS!",
      description: "Selamat atas kemenanganmu! Terus mainkan untuk mendapatkan bonus lebih besar!",
      buttonText: "Lanjut Main!",
      bgColor: "bg-neon-green/10",
      borderColor: "border-neon-green/30",
    },
  }

  const current = content[type]

  const handleAction = () => {
    setShowEducation(true)
  }

  const handleClose = () => {
    setShowEducation(false)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className={`sm:max-w-md bg-card ${current.borderColor} border-2`}>
        {!showEducation ? (
          <>
            <DialogHeader className="text-center">
              <div className={`mx-auto w-16 h-16 rounded-full ${current.bgColor} flex items-center justify-center mb-4`}>
                {current.icon}
              </div>
              <DialogTitle className="text-2xl">{current.title}</DialogTitle>
              <DialogDescription className="text-base">
                {current.description}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex-col gap-2 sm:flex-col">
              <Button 
                onClick={handleAction}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {current.buttonText}
              </Button>
              <Button 
                variant="ghost" 
                onClick={handleClose}
                className="w-full text-muted-foreground"
              >
                Tutup
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-warning/20 flex items-center justify-center mb-4">
                <AlertTriangle className="w-8 h-8 text-warning" />
              </div>
              <DialogTitle className="text-xl text-warning">
                Ini Adalah Jebakan Psikologis
              </DialogTitle>
            </DialogHeader>
            <div className="py-4 space-y-4">
              <p className="text-sm text-muted-foreground">
                Popup yang baru saja kamu lihat adalah contoh <strong>manipulasi psikologis</strong> yang 
                digunakan oleh situs judi online untuk membuat pemain terus bermain.
              </p>
              <div className="bg-warning/10 border border-warning/30 rounded-lg p-4 space-y-2">
                <p className="font-semibold text-warning text-sm">Taktik yang Digunakan:</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>- {`"Hampir menang" membuat kamu merasa dekat dengan kemenangan`}</li>
                  <li>- {`"Jangan menyerah" memanfaatkan sunk cost fallacy`}</li>
                  <li>- Bonus palsu menciptakan ilusi keuntungan</li>
                  <li>- Warna cerah dan animasi menarik perhatian</li>
                </ul>
              </div>
              <p className="text-xs text-muted-foreground">
                Dalam judi online sungguhan, taktik ini dirancang untuk membuat kamu kecanduan 
                dan terus kehilangan uang.
              </p>
            </div>
            <DialogFooter>
              <Button onClick={handleClose} className="w-full">
                Saya Mengerti
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
