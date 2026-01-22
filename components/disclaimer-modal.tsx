"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { AlertTriangle, Shield, BookOpen } from "lucide-react"

interface DisclaimerModalProps {
  open: boolean
  onAccept: () => void
}

export function DisclaimerModal({ open, onAccept }: DisclaimerModalProps) {
  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-lg bg-card border-border" showCloseButton={false}>
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-warning/20 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-warning" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl">
            Penting: Baca Sebelum Melanjutkan
          </DialogTitle>
          <DialogDescription className="text-center">
            Aplikasi ini adalah simulasi edukasi
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
            <div className="flex gap-3">
              <Shield className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-destructive mb-1">INI BUKAN JUDI SUNGGUHAN</h4>
                <p className="text-sm text-muted-foreground">
                  Tidak ada uang asli yang digunakan. Semua koin adalah virtual dan tidak memiliki nilai moneter.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
            <div className="flex gap-3">
              <BookOpen className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-primary mb-1">Tujuan Edukasi</h4>
                <p className="text-sm text-muted-foreground">
                  Aplikasi ini bertujuan untuk mengedukasi tentang bahaya judi online, 
                  taktik manipulasi yang digunakan, dan risiko yang ditimbulkan.
                </p>
              </div>
            </div>
          </div>

          <div className="text-sm text-muted-foreground space-y-2">
            <p>Dengan melanjutkan, kamu memahami bahwa:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Ini adalah simulasi untuk tujuan pembelajaran</li>
              <li>Sistem sengaja dimanipulasi untuk menunjukkan realita judi online</li>
              <li>Kami tidak mempromosikan atau mendukung perjudian</li>
              <li>Jika kamu atau orang terdekat memiliki masalah judi, segera cari bantuan profesional</li>
            </ul>
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-col">
          <Button 
            onClick={onAccept} 
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Saya Mengerti - Lanjutkan ke Simulasi
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Program KKN - Edukasi Kesadaran Judi Online
          </p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
