"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Crown, Coins, Radio } from "lucide-react"
import { getWinFeed, generateFakeWinFeed, type WinFeedItem } from "@/lib/game-store"
import { cn } from "@/lib/utils"

export function LiveWinFeed() {
  const [feed, setFeed] = useState<WinFeedItem[]>([])
  const [newItemId, setNewItemId] = useState<string | null>(null)

  useEffect(() => {
    // Generate some fake wins on mount
    generateFakeWinFeed()
    setFeed(getWinFeed())

    // Periodically update the feed
    const interval = setInterval(() => {
      setFeed(getWinFeed())
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  // Track new items for animation
  useEffect(() => {
    if (feed.length > 0) {
      setNewItemId(feed[0].id)
      const timeout = setTimeout(() => setNewItemId(null), 1000)
      return () => clearTimeout(timeout)
    }
  }, [feed])

  const formatTime = (timestamp: Date) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="relative">
            <Radio className="w-5 h-5 text-destructive" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-destructive rounded-full animate-pulse" />
          </div>
          Live Kemenangan
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {feed.length === 0 ? (
            <p className="text-center text-muted-foreground py-4 text-sm">
              Belum ada kemenangan...
            </p>
          ) : (
            feed.slice(0, 10).map((item) => (
              <div
                key={item.id}
                className={cn(
                  "flex items-center justify-between p-2 rounded-lg transition-all",
                  item.isInfluencer
                    ? "bg-primary/10 border border-primary/30"
                    : "bg-muted/50",
                  newItemId === item.id && "animate-pulse ring-2 ring-primary/50"
                )}
              >
                <div className="flex items-center gap-2">
                  {item.isInfluencer && (
                    <Crown className="w-4 h-4 text-primary" />
                  )}
                  <span className={cn(
                    "font-medium text-sm",
                    item.isInfluencer && "text-primary"
                  )}>
                    {item.username}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Coins className="w-3 h-3 text-primary" />
                  <span className={cn(
                    "font-bold text-sm",
                    item.isInfluencer ? "text-primary" : "text-foreground"
                  )}>
                    +IDR {item.amount.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Educational note */}
        <div className="mt-4 pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground">
            <span className="text-warning font-medium">Perhatikan:</span> Influencer
            (ditandai mahkota) hampir selalu muncul dengan kemenangan besar.
            Ini adalah manipulasi untuk menciptakan ilusi kemenangan mudah.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
