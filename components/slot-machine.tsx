"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Zap, Volume2, VolumeX } from "lucide-react"

// Symbol definitions with colors and values (lebih rendah untuk taruhan IDR)
const SYMBOLS = [
  { id: "crown", emoji: "👑", color: "from-yellow-400 to-amber-600", value: 5, name: "Mahkota" },
  { id: "ring", emoji: "💍", color: "from-yellow-300 to-yellow-500", value: 3, name: "Cincin" },
  { id: "red_gem", emoji: "🔴", color: "from-red-500 to-red-700", value: 2, name: "Ruby" },
  { id: "blue_gem", emoji: "💎", color: "from-cyan-400 to-blue-600", value: 1.5, name: "Safir" },
  { id: "green_gem", emoji: "🟢", color: "from-emerald-400 to-green-600", value: 1.2, name: "Zamrud" },
  { id: "purple_gem", emoji: "🟣", color: "from-purple-400 to-purple-600", value: 1, name: "Amethyst" },
  { id: "chalice", emoji: "🏆", color: "from-amber-400 to-orange-600", value: 0.8, name: "Piala" },
]

const MULTIPLIERS = [1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 15, 20, 25, 30, 50]

const GRID_COLS = 6
const GRID_ROWS = 5

interface Cell {
  symbol: typeof SYMBOLS[number]
  multiplier?: number
  isWinning?: boolean
  isFalling?: boolean
  isNew?: boolean
}

interface SlotMachineProps {
  onSpin: () => { won: boolean; multiplier: number; symbols: string[]; isJackpot?: boolean }
  betAmount: number
  userCoins: number
  disabled?: boolean
  onSpinStart?: () => void
  onSpinEnd?: (won: boolean, winAmount: number) => void
}

export function SlotMachine({
  onSpin,
  betAmount,
  userCoins,
  disabled = false,
  onSpinStart,
  onSpinEnd
}: SlotMachineProps) {
  const [grid, setGrid] = useState<Cell[][]>([])
  const [isSpinning, setIsSpinning] = useState(false)
  const [totalMultiplier, setTotalMultiplier] = useState(1)
  const [currentWin, setCurrentWin] = useState(0)
  const [showWin, setShowWin] = useState(false)
  const [cascadeCount, setCascadeCount] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [showAlmostWin, setShowAlmostWin] = useState(false)
  const [showJackpot, setShowJackpot] = useState(false)
  const spinCountRef = useRef(0)
  const shouldLoseRef = useRef(false) // Track if this spin should be a loss

  // Initialize grid
  useEffect(() => {
    initializeGrid()
  }, [])

  const initializeGrid = () => {
    const newGrid: Cell[][] = []
    for (let row = 0; row < GRID_ROWS; row++) {
      const gridRow: Cell[] = []
      for (let col = 0; col < GRID_COLS; col++) {
        gridRow.push({
          symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        })
      }
      newGrid.push(gridRow)
    }
    setGrid(newGrid)
  }

  const getRandomSymbol = () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]

  // Generate a grid that is guaranteed NOT to have any winning clusters (8+ same symbols adjacent)
  const generateSafeLosingGrid = (): Cell[][] => {
    const newGrid: Cell[][] = []
    // Use a pattern that ensures no large clusters form
    // By cycling through symbols systematically with some randomness
    for (let row = 0; row < GRID_ROWS; row++) {
      const gridRow: Cell[] = []
      for (let col = 0; col < GRID_COLS; col++) {
        // Use different symbol based on position to prevent clusters
        // Add offset based on row and col to create varied pattern
        const baseIndex = (row * 2 + col) % SYMBOLS.length
        // Add some randomness but avoid same symbol as too many neighbors
        let symbolIndex = baseIndex
        // Randomly offset by 1-3 positions to add variety
        symbolIndex = (symbolIndex + Math.floor(Math.random() * 3) + 1) % SYMBOLS.length
        gridRow.push({
          symbol: SYMBOLS[symbolIndex],
          multiplier: getRandomMultiplier(),
        })
      }
      newGrid.push(gridRow)
    }
    return newGrid
  }

  const getRandomMultiplier = () => {
    // Rare chance for multipliers
    if (Math.random() < 0.08) {
      const index = Math.floor(Math.random() * 8) // Mostly small multipliers
      return MULTIPLIERS[Math.min(index, MULTIPLIERS.length - 1)]
    }
    return undefined
  }

  const findClusters = (currentGrid: Cell[][]): Map<string, Set<string>> => {
    const clusters = new Map<string, Set<string>>()
    const visited = new Set<string>()

    const dfs = (row: number, col: number, symbolId: string, cluster: Set<string>) => {
      const key = `${row},${col}`
      if (
        row < 0 || row >= GRID_ROWS ||
        col < 0 || col >= GRID_COLS ||
        visited.has(key) ||
        currentGrid[row][col].symbol.id !== symbolId
      ) {
        return
      }

      visited.add(key)
      cluster.add(key)

      // Check adjacent cells (4 directions)
      dfs(row - 1, col, symbolId, cluster)
      dfs(row + 1, col, symbolId, cluster)
      dfs(row, col - 1, symbolId, cluster)
      dfs(row, col + 1, symbolId, cluster)
    }

    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        const key = `${row},${col}`
        if (!visited.has(key)) {
          const cluster = new Set<string>()
          dfs(row, col, currentGrid[row][col].symbol.id, cluster)

          // Minimum 8 symbols for a win (like Gates of Olympus)
          if (cluster.size >= 8) {
            const symbolId = currentGrid[row][col].symbol.id
            if (!clusters.has(symbolId)) {
              clusters.set(symbolId, new Set())
            }
            cluster.forEach(c => clusters.get(symbolId)!.add(c))
          }
        }
      }
    }

    return clusters
  }

  const calculateWin = (clusters: Map<string, Set<string>>, currentGrid: Cell[][]): number => {
    let win = 0
    let collectedMultiplier = 1

    clusters.forEach((positions, symbolId) => {
      const symbol = SYMBOLS.find(s => s.id === symbolId)
      if (!symbol) return

      // Base win based on cluster size
      const size = positions.size
      let baseWin = symbol.value * betAmount * (size / 8)

      // Collect multipliers from winning positions
      positions.forEach(pos => {
        const [row, col] = pos.split(',').map(Number)
        if (currentGrid[row][col].multiplier) {
          collectedMultiplier *= currentGrid[row][col].multiplier!
        }
      })

      win += baseWin
    })

    return win * collectedMultiplier * totalMultiplier
  }

  const cascadeSymbols = async (currentGrid: Cell[][], clusters: Map<string, Set<string>>): Promise<Cell[][]> => {
    const newGrid: Cell[][] = currentGrid.map(row => row.map(cell => ({ ...cell, isWinning: false, isFalling: false, isNew: false })))

    // Mark winning positions
    clusters.forEach(positions => {
      positions.forEach(pos => {
        const [row, col] = pos.split(',').map(Number)
        newGrid[row][col].isWinning = true
      })
    })

    setGrid([...newGrid])
    await new Promise(resolve => setTimeout(resolve, 600))

    // If this spin should be a loss, replace with safe grid to prevent cascade wins
    if (shouldLoseRef.current) {
      const safeGrid = generateSafeLosingGrid()
      setGrid([...safeGrid])
      await new Promise(resolve => setTimeout(resolve, 400))
      return safeGrid
    }

    // Remove winning symbols and cascade
    for (let col = 0; col < GRID_COLS; col++) {
      const newColumn: Cell[] = []

      // Keep non-winning symbols
      for (let row = GRID_ROWS - 1; row >= 0; row--) {
        if (!newGrid[row][col].isWinning) {
          newColumn.unshift({ ...newGrid[row][col], isFalling: true })
        }
      }

      // Fill with new symbols
      while (newColumn.length < GRID_ROWS) {
        newColumn.unshift({
          symbol: getRandomSymbol(),
          multiplier: getRandomMultiplier(),
          isNew: true,
          isFalling: true,
        })
      }

      // Apply to grid
      for (let row = 0; row < GRID_ROWS; row++) {
        newGrid[row][col] = newColumn[row]
      }
    }

    setGrid([...newGrid])
    await new Promise(resolve => setTimeout(resolve, 400))

    // Clear animation states
    const cleanGrid = newGrid.map(row => row.map(cell => ({ ...cell, isFalling: false, isNew: false })))
    setGrid([...cleanGrid])

    return cleanGrid
  }

  const spin = useCallback(async () => {
    if (isSpinning || disabled) return

    setIsSpinning(true)
    setShowWin(false)
    setCurrentWin(0)
    setCascadeCount(0)
    setShowAlmostWin(false)
    setShowJackpot(false)

    // Reset multiplier
    setTotalMultiplier(1)

    onSpinStart?.()
    spinCountRef.current++

    // Get rigged result from parent
    const result = onSpin()

    // Track if this spin should be a loss (for cascade prevention)
    shouldLoseRef.current = !result.won

    // Generate initial grid based on win/loss result
    let newGrid: Cell[][] = []

    // JACKPOT: All crowns!
    if (result.isJackpot) {
      shouldLoseRef.current = false
      const crownSymbol = SYMBOLS[0] // Crown is first symbol
      for (let row = 0; row < GRID_ROWS; row++) {
        const gridRow: Cell[] = []
        for (let col = 0; col < GRID_COLS; col++) {
          gridRow.push({
            symbol: crownSymbol,
            multiplier: row === 0 && col === 0 ? 100 : undefined, // Show 100x on first cell
            isFalling: true,
          })
        }
        newGrid.push(gridRow)
      }
    } else if (result.won && result.multiplier > 0) {
      // WINNING: Generate random grid first, then add guaranteed winning cluster
      shouldLoseRef.current = false // Allow cascade wins
      for (let row = 0; row < GRID_ROWS; row++) {
        const gridRow: Cell[] = []
        for (let col = 0; col < GRID_COLS; col++) {
          gridRow.push({
            symbol: getRandomSymbol(),
            multiplier: getRandomMultiplier(),
            isFalling: true,
          })
        }
        newGrid.push(gridRow)
      }

      // Create guaranteed winning cluster
      const winSymbol = SYMBOLS[Math.floor(Math.random() * 3)] // Premium symbol
      const clusterSize = Math.min(8 + Math.floor(result.multiplier / 2), 15)
      const startRow = Math.floor(Math.random() * 3)
      const startCol = Math.floor(Math.random() * 4)

      let placed = 0
      for (let row = startRow; row < GRID_ROWS && placed < clusterSize; row++) {
        for (let col = startCol; col < GRID_COLS && placed < clusterSize; col++) {
          newGrid[row][col] = {
            symbol: winSymbol,
            multiplier: placed === 0 && result.multiplier > 5 ? Math.min(result.multiplier, 50) : undefined,
          }
          placed++
        }
      }
    } else {
      // LOSING: Use safe grid that CANNOT form winning clusters
      shouldLoseRef.current = true // Prevent cascade wins
      newGrid = generateSafeLosingGrid()
    }

    // Animate spinning
    setGrid(newGrid.map(row => row.map(cell => ({ ...cell, isFalling: true }))))
    await new Promise(resolve => setTimeout(resolve, 100))

    // Quick shuffle animation
    for (let i = 0; i < 8; i++) {
      const shuffleGrid = newGrid.map(row =>
        row.map(() => ({
          symbol: getRandomSymbol(),
          isFalling: true,
        }))
      )
      setGrid(shuffleGrid)
      await new Promise(resolve => setTimeout(resolve, 80))
    }

    // Set final grid
    setGrid(newGrid.map(row => row.map(cell => ({ ...cell, isFalling: false }))))
    await new Promise(resolve => setTimeout(resolve, 300))

    // JACKPOT special handling
    if (result.isJackpot) {
      const jackpotWin = betAmount * 100
      setCurrentWin(jackpotWin)
      setShowJackpot(true)
      setShowWin(true)
      setIsSpinning(false)

      // Hide jackpot overlay after 4 seconds
      setTimeout(() => setShowJackpot(false), 4000)

      onSpinEnd?.(true, jackpotWin)
      return
    }

    // Process cascades (only if not forced to lose)
    let currentGrid = [...newGrid]
    let totalWin = 0
    let cascades = 0
    let hasMoreWins = !shouldLoseRef.current // Don't process cascades if forced to lose

    while (hasMoreWins && cascades < 10) {
      const clusters = findClusters(currentGrid)

      if (clusters.size > 0 && !shouldLoseRef.current) {
        cascades++
        setCascadeCount(cascades)

        // Add to multiplier for each cascade
        if (cascades > 1) {
          setTotalMultiplier(prev => prev + 1)
        }

        const win = calculateWin(clusters, currentGrid)
        totalWin += win
        setCurrentWin(prev => prev + win)

        currentGrid = await cascadeSymbols(currentGrid, clusters)
      } else {
        hasMoreWins = false
      }
    }

    setShowWin(totalWin > 0)
    setIsSpinning(false)
    onSpinEnd?.(totalWin > 0, totalWin)
  }, [isSpinning, disabled, onSpin, betAmount, totalMultiplier, onSpinStart, onSpinEnd])

  const renderSymbol = (cell: Cell, row: number, col: number) => {
    return (
      <div
        key={`${row}-${col}`}
        className={cn(
          "relative aspect-square flex items-center justify-center rounded-lg transition-all duration-300",
          "bg-gradient-to-br border border-white/10",
          cell.symbol.color,
          cell.isWinning && "animate-pulse scale-110 ring-2 ring-yellow-400 z-10",
          cell.isFalling && "animate-bounce",
          cell.isNew && "animate-scale-in"
        )}
        style={{
          animationDelay: cell.isFalling ? `${col * 50}ms` : '0ms'
        }}
      >
        <span className="text-2xl sm:text-3xl md:text-4xl drop-shadow-lg select-none">
          {cell.symbol.emoji}
        </span>

        {/* Multiplier badge */}
        {cell.multiplier && (
          <div className="absolute -top-1 -right-1 bg-gradient-to-r from-yellow-400 to-amber-500 text-black text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded-full shadow-lg animate-pulse z-20">
            {cell.multiplier}x
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Game Frame */}
      <div className="relative w-full max-w-2xl">
        {/* Decorative golden frame */}
        <div className="absolute -inset-2 bg-gradient-to-b from-yellow-600 via-amber-500 to-yellow-700 rounded-2xl opacity-80" />
        <div className="absolute -inset-1 bg-gradient-to-b from-yellow-400 via-amber-300 to-yellow-500 rounded-xl" />

        {/* Main game container */}
        <div className="relative bg-gradient-to-b from-purple-900 via-purple-800 to-indigo-900 rounded-xl p-3 sm:p-4 shadow-2xl">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-3 px-2">
            {/* Total Multiplier */}
            <div className="flex items-center gap-2 bg-black/40 rounded-lg px-3 py-1.5 border border-yellow-500/30">
              <Zap className="w-4 h-4 text-yellow-400" />
              <div className="text-xs">
                <div className="text-yellow-400/70">TOTAL</div>
                <div className="text-yellow-400 font-bold">{totalMultiplier}x</div>
              </div>
            </div>

            {/* Coins display */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg px-4 py-1 border border-blue-400/30">
              <div className="text-blue-200 text-[10px]">SALDO</div>
              <div className="text-white font-bold text-sm">IDR {userCoins.toLocaleString('id-ID')}</div>
            </div>
          </div>

          {/* Zeus decoration - left side */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 hidden lg:block">
            <div className="text-6xl opacity-30">⚡</div>
          </div>

          {/* Grid Container */}
          <div className="relative bg-purple-950/50 rounded-lg p-2 sm:p-3 border-2 border-yellow-600/30">
            {/* Golden corner decorations */}
            <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-full border-2 border-yellow-300" />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-full border-2 border-yellow-300" />
            <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-full border-2 border-yellow-300" />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-full border-2 border-yellow-300" />

            {/* Symbol Grid */}
            <div className="grid grid-cols-6 gap-1 sm:gap-1.5">
              {grid.map((row, rowIndex) =>
                row.map((cell, colIndex) => renderSymbol(cell, rowIndex, colIndex))
              )}
            </div>

            {/* Win overlay */}
            {showWin && currentWin > 0 && !showJackpot && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-lg animate-fade-in">
                <div className="text-center">
                  <div className="text-yellow-400 text-lg font-bold mb-1">MENANG!</div>
                  <div className="text-3xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 animate-pulse">
                    +IDR {Math.floor(currentWin).toLocaleString('id-ID')}
                  </div>
                  {cascadeCount > 1 && (
                    <div className="text-purple-300 text-sm mt-1">
                      {cascadeCount} Cascade!
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* JACKPOT overlay - special animation */}
            {showJackpot && (
              <div className="absolute inset-0 flex items-center justify-center rounded-lg animate-jackpot-bg overflow-hidden z-50">
                {/* Golden background with sparkles */}
                <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/90 via-amber-500/90 to-orange-600/90" />

                {/* Animated crown rain */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {[...Array(15)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute text-4xl animate-crown-fall"
                      style={{
                        left: `${(i * 7) % 100}%`,
                        animationDelay: `${i * 0.15}s`,
                        animationDuration: `${2 + (i % 3) * 0.5}s`
                      }}
                    >
                      👑
                    </div>
                  ))}
                </div>

                {/* Main jackpot content */}
                <div className="relative text-center z-10">
                  <div className="text-6xl sm:text-8xl animate-bounce mb-2">👑</div>
                  <div className="text-4xl sm:text-6xl font-black text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] animate-pulse">
                    JACKPOT!
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-yellow-100 mt-2 drop-shadow-lg">
                    +IDR {Math.floor(currentWin).toLocaleString('id-ID')}
                  </div>
                  <div className="text-lg text-yellow-200 mt-1 opacity-80">
                    100x MULTIPLIER
                  </div>
                </div>

                {/* Sparkle effects */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-white rounded-full animate-sparkle"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Paytable hint */}
          <div className="mt-3 flex justify-center gap-2 flex-wrap px-2">
            {SYMBOLS.slice(0, 5).map(symbol => (
              <div key={symbol.id} className="flex items-center gap-1 bg-black/30 rounded px-2 py-1">
                <span className="text-sm">{symbol.emoji}</span>
                <span className="text-[10px] text-yellow-400/70">{symbol.value}x</span>
              </div>
            ))}
          </div>
        </div>

        {/* Wing decorations */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full hidden xl:block">
          <div className="text-4xl text-yellow-600/50">🦅</div>
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full hidden xl:block transform scale-x-[-1]">
          <div className="text-4xl text-yellow-600/50">🦅</div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 w-full max-w-2xl">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsMuted(!isMuted)}
          className="text-muted-foreground"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </Button>

        <Button
          onClick={spin}
          disabled={isSpinning || disabled}
          className={cn(
            "flex-1 py-6 text-lg font-bold transition-all",
            "bg-gradient-to-b from-green-500 to-green-700 hover:from-green-400 hover:to-green-600",
            "text-white shadow-lg border-2 border-green-400/50",
            isSpinning && "animate-pulse opacity-70"
          )}
        >
          {isSpinning ? "BERPUTAR..." : `PUTAR - IDR ${betAmount.toLocaleString('id-ID')}`}
        </Button>

        <div className="text-right">
          <div className="text-xs text-muted-foreground">Taruhan</div>
          <div className="text-lg font-bold text-primary">{betAmount}</div>
        </div>
      </div>



      {/* Educational note */}
      <div className="text-xs text-center text-muted-foreground/60 max-w-md">
        Ini simulasi edukasi. Perhatikan bagaimana "hampir menang" dirancang untuk membuat pemain terus bermain.
      </div>
    </div>
  )
}
