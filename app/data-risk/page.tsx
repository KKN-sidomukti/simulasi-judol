"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { 
  Shield, 
  ArrowLeft, 
  AlertTriangle,
  Smartphone,
  Users,
  CreditCard,
  MessageSquare,
  Camera,
  MapPin,
  Phone,
  FileText,
  Lock,
  Eye,
  Wallet,
  Link as LinkIcon,
  UserX
} from "lucide-react"

export default function DataRiskPage() {
  const dataTypes = [
    {
      icon: <Users className="w-5 h-5" />,
      title: "Daftar Kontak",
      description: "Aplikasi meminta akses ke semua kontak di HP kamu",
      risk: "Digunakan untuk intimidasi dan menekan keluarga/teman jika kamu terjerat hutang",
      severity: "high"
    },
    {
      icon: <Camera className="w-5 h-5" />,
      title: "Kamera & Galeri",
      description: "Akses ke foto dan kamera perangkat",
      risk: "Foto pribadi bisa disalahgunakan untuk pemerasan atau pencemaran nama baik",
      severity: "high"
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      title: "SMS & Riwayat Panggilan",
      description: "Membaca semua pesan dan log panggilan",
      risk: "Mengumpulkan data keuangan dari SMS bank dan verifikasi OTP",
      severity: "high"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Lokasi GPS",
      description: "Melacak lokasi real-time",
      risk: "Mengetahui rumah, kantor, dan kebiasaan pergerakan kamu",
      severity: "medium"
    },
    {
      icon: <Smartphone className="w-5 h-5" />,
      title: "Info Perangkat",
      description: "IMEI, model HP, operator seluler",
      risk: "Identifikasi unik untuk tracking dan blacklist",
      severity: "medium"
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: "KTP & Dokumen Pribadi",
      description: "Foto KTP untuk verifikasi",
      risk: "Digunakan untuk pembukaan rekening palsu atau penipuan identitas",
      severity: "high"
    },
  ]

  const pinjolConnection = [
    {
      step: 1,
      title: "Kalah Judi",
      description: "Pemain kehilangan uang dan ingin mengembalikan kerugian"
    },
    {
      step: 2,
      title: "Mencari Pinjaman",
      description: "Tergoda iklan pinjol ilegal yang menjanjikan proses cepat"
    },
    {
      step: 3,
      title: "Data Diambil",
      description: "Aplikasi pinjol mengakses seluruh data pribadi"
    },
    {
      step: 4,
      title: "Bunga Mencekik",
      description: "Bunga sangat tinggi membuat hutang terus menumpuk"
    },
    {
      step: 5,
      title: "Teror & Intimidasi",
      description: "Debt collector meneror korban dan seluruh kontaknya"
    },
    {
      step: 6,
      title: "Siklus Berulang",
      description: "Korban kembali berjudi untuk membayar hutang - siklus berbahaya"
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Kembali
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-destructive" />
                <span className="font-bold text-lg">Risiko Data Pribadi</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/20 mb-4">
            <AlertTriangle className="w-8 h-8 text-destructive" />
          </div>
          <h1 className="text-3xl font-bold mb-4 text-balance">
            Bagaimana Data Pribadimu <span className="text-destructive">Disalahgunakan</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Aplikasi judi online dan pinjaman online (pinjol) ilegal mengumpulkan data pribadi 
            yang sangat sensitif. Ketahui risikonya sebelum terlambat.
          </p>
        </div>

        {/* Data Types Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Eye className="w-6 h-6 text-warning" />
            Data yang Dikumpulkan
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            {dataTypes.map((item, index) => (
              <Card 
                key={index} 
                className={`bg-card border-border ${
                  item.severity === "high" ? "border-destructive/30" : ""
                }`}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      item.severity === "high" ? "bg-destructive/20 text-destructive" : "bg-warning/20 text-warning"
                    }`}>
                      {item.icon}
                    </div>
                    {item.severity === "high" && (
                      <span className="text-xs bg-destructive/20 text-destructive px-2 py-0.5 rounded-full">
                        Risiko Tinggi
                      </span>
                    )}
                  </div>
                  <CardTitle className="text-lg mt-2">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3">
                    <p className="text-sm text-destructive">
                      <strong>Risiko:</strong> {item.risk}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Permission Examples */}
        <section className="mb-12">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5" />
                Contoh Izin yang Diminta
              </CardTitle>
              <CardDescription>
                Izin-izin berbahaya yang sering diminta aplikasi judi dan pinjol
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm space-y-2">
                <div className="flex items-center gap-3 text-destructive">
                  <Lock className="w-4 h-4" />
                  <span>android.permission.READ_CONTACTS</span>
                </div>
                <div className="flex items-center gap-3 text-destructive">
                  <Lock className="w-4 h-4" />
                  <span>android.permission.READ_SMS</span>
                </div>
                <div className="flex items-center gap-3 text-destructive">
                  <Lock className="w-4 h-4" />
                  <span>android.permission.CAMERA</span>
                </div>
                <div className="flex items-center gap-3 text-warning">
                  <Lock className="w-4 h-4" />
                  <span>android.permission.ACCESS_FINE_LOCATION</span>
                </div>
                <div className="flex items-center gap-3 text-warning">
                  <Lock className="w-4 h-4" />
                  <span>android.permission.READ_CALL_LOG</span>
                </div>
                <div className="flex items-center gap-3 text-warning">
                  <Lock className="w-4 h-4" />
                  <span>android.permission.READ_EXTERNAL_STORAGE</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                <strong>Catatan:</strong> Aplikasi legal dan terpercaya tidak memerlukan akses 
                ke kontak, SMS, atau kamera kamu.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Gambling-Loan Connection */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <LinkIcon className="w-6 h-6 text-destructive" />
            Hubungan Judi Online & Pinjol
          </h2>
          
          <Card className="bg-destructive/5 border-destructive/30">
            <CardContent className="py-6">
              <div className="space-y-4">
                {pinjolConnection.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        index < 2 ? "bg-warning/20 text-warning" : 
                        index < 4 ? "bg-destructive/20 text-destructive" :
                        "bg-destructive text-destructive-foreground"
                      }`}>
                        {item.step}
                      </div>
                      {index < pinjolConnection.length - 1 && (
                        <div className="w-0.5 h-8 bg-border mt-2" />
                      )}
                    </div>
                    <div className="pb-4">
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Real Cases */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <UserX className="w-6 h-6 text-destructive" />
            Dampak Nyata
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="bg-card border-destructive/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-destructive">Teror ke Keluarga</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {`Debt collector menghubungi seluruh kontak korban, termasuk orang tua, 
                      atasan, dan teman, dengan ancaman dan kata-kata kasar.`}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-destructive/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center shrink-0">
                    <Camera className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-destructive">Penyebaran Foto</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {`Foto pribadi korban diedit dan disebarkan ke media sosial atau 
                      dikirim ke kontak sebagai bentuk pemerasan.`}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-destructive/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center shrink-0">
                    <CreditCard className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-destructive">Pencurian Identitas</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {`Data KTP digunakan untuk membuka rekening palsu, mengajukan 
                      pinjaman atas nama korban, atau penipuan lainnya.`}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-destructive/30">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center shrink-0">
                    <Wallet className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-destructive">Kehancuran Finansial</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {`Kombinasi kerugian judi dan bunga pinjol mencekik menyebabkan 
                      hutang yang tidak bisa dibayar seumur hidup.`}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Protection Tips */}
        <section className="mb-12">
          <Card className="bg-primary/5 border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Shield className="w-5 h-5" />
                Cara Melindungi Diri
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">1.</span>
                  <span><strong>Jangan pernah instal</strong> aplikasi judi online atau pinjol ilegal.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">2.</span>
                  <span><strong>Periksa izin aplikasi</strong> sebelum menginstal - tolak jika meminta akses berlebihan.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">3.</span>
                  <span><strong>Jangan berikan foto KTP</strong> ke aplikasi atau situs yang tidak jelas.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">4.</span>
                  <span><strong>Cek OJK</strong> untuk memastikan legalitas layanan keuangan.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">5.</span>
                  <span><strong>Laporkan</strong> jika menemukan aplikasi judi atau pinjol ilegal.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Help resources */}
        <section className="mb-12">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Butuh Bantuan?</CardTitle>
              <CardDescription>
                Jika kamu atau orang terdekat mengalami masalah terkait judi atau pinjol
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="font-semibold mb-1">OJK (Otoritas Jasa Keuangan)</p>
                  <p className="text-sm text-muted-foreground">Lapor pinjol ilegal: 157</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="font-semibold mb-1">Into The Light Indonesia</p>
                  <p className="text-sm text-muted-foreground">Hotline kesehatan mental: 119 ext. 8</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Back button */}
        <div className="text-center space-y-4">
          <Link href="/play">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Kembali ke Simulasi
            </Button>
          </Link>
          <p className="text-xs text-muted-foreground">
            Simulasi ini untuk tujuan edukasi semata
          </p>
        </div>
      </main>
    </div>
  )
}
