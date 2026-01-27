// Game State Store - Client-side only simulation
// This is for educational purposes only - NOT real gambling

export interface User {
  id: string
  username: string
  coins: number
  isInfluencer: boolean
  totalWins: number
  totalLosses: number
  gamesPlayed: number
  winRateOverride?: number // Optional override for specific user win rate (0-100)
  forceLossAfterWinsOverride?: number // Optional override for force loss threshold
  forceJackpot?: boolean // Force jackpot on every spin while enabled
}

export interface GameSettings {
  regularUserWinRate: number // 0-100 percentage
  influencerWinRate: number // 0-100 percentage
  rtp: number // Return to Player percentage
  forceLossAfterWins: number // Force loss after X consecutive wins
  manipulationMode: boolean
}

export interface GameStats {
  totalCoinsLostByUsers: number
  totalCoinsWonByInfluencer: number
  totalGamesPlayed: number
}

export interface WinFeedItem {
  id: string
  username: string
  amount: number
  timestamp: Date
  isInfluencer: boolean
}

// Default settings - rigged against regular users
export const DEFAULT_SETTINGS: GameSettings = {
  regularUserWinRate: 15, // Very low win rate
  influencerWinRate: 85, // Always wins
  rtp: 45, // Very low RTP
  forceLossAfterWins: 2, // Force loss after 2 wins
  manipulationMode: true,
}

// Pre-configured influencer account
export const INFLUENCER_ACCOUNT: User = {
  id: 'influencer-001',
  username: 'buzzer',
  coins: 999999999, // IDR 999.999.999
  isInfluencer: true,
  totalWins: 1250,
  totalLosses: 45,
  gamesPlayed: 1295,
}

// Storage keys
const STORAGE_KEYS = {
  currentUser: 'jackpot777_current_user',
  users: 'jackpot777_users',
  settings: 'jackpot777_settings',
  stats: 'jackpot777_stats',
  winFeed: 'jackpot777_win_feed',
  consecutiveWins: 'jackpot777_consecutive_wins',
  hasSeenReflection: 'jackpot777_has_seen_reflection',
}

// Helper functions
export function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch {
    return defaultValue
  }
}

export function setToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage full or not available
  }
}

// User functions
export function getCurrentUser(): User | null {
  return getFromStorage<User | null>(STORAGE_KEYS.currentUser, null)
}

export function setCurrentUser(user: User | null): void {
  setToStorage(STORAGE_KEYS.currentUser, user)
}

export function getAllUsers(): User[] {
  return getFromStorage<User[]>(STORAGE_KEYS.users, [INFLUENCER_ACCOUNT])
}

export function registerUser(username: string): User {
  const users = getAllUsers()

  // Check if user exists
  const existingUser = users.find(u => u.username.toLowerCase() === username.toLowerCase())
  if (existingUser) {
    setCurrentUser(existingUser)
    return existingUser
  }

  // Create new user with limited coins
  const newUser: User = {
    id: `user-${Date.now()}`,
    username,
    coins: 100000, // Start with IDR 100.000
    isInfluencer: false,
    totalWins: 0,
    totalLosses: 0,
    gamesPlayed: 0,
  }

  users.push(newUser)
  setToStorage(STORAGE_KEYS.users, users)
  setCurrentUser(newUser)
  return newUser
}

export function setUserWinRate(userId: string, rate: number | undefined): void {
  const users = getAllUsers()
  const index = users.findIndex(u => u.id === userId)
  if (index >= 0) {
    // Ensure rate is valid (0-100) or undefined
    if (rate !== undefined) {
      rate = Math.max(0, Math.min(100, rate))
    }
    users[index].winRateOverride = rate
    setToStorage(STORAGE_KEYS.users, users)

    // Update current user if it's the same person
    const currentUser = getCurrentUser()
    if (currentUser?.id === userId) {
      setCurrentUser(users[index])
    }
  }
}

export function setUserForceLossOverride(userId: string, count: number | undefined): void {
  const users = getAllUsers()
  const index = users.findIndex(u => u.id === userId)
  if (index >= 0) {
    if (count !== undefined) {
      count = Math.max(1, count)
    }
    users[index].forceLossAfterWinsOverride = count
    setToStorage(STORAGE_KEYS.users, users)

    // Update current user if it's the same person
    const currentUser = getCurrentUser()
    if (currentUser?.id === userId) {
      setCurrentUser(users[index])
    }
  }
}

export function setUserForceJackpot(userId: string, enabled: boolean): void {
  const users = getAllUsers()
  const index = users.findIndex(u => u.id === userId)
  if (index >= 0) {
    users[index].forceJackpot = enabled
    setToStorage(STORAGE_KEYS.users, users)

    // Update current user if it's the same person
    const currentUser = getCurrentUser()
    if (currentUser?.id === userId) {
      setCurrentUser(users[index])
    }
  }
}

export function updateUser(user: User): void {
  const users = getAllUsers()
  const index = users.findIndex(u => u.id === user.id)
  if (index >= 0) {
    // CRITICAL: Preserve admin overrides from stored user
    // These are set by admin and should NOT be overwritten by play page
    const storedUser = users[index]
    const updatedUser = {
      ...user,
      winRateOverride: storedUser.winRateOverride,
      forceLossAfterWinsOverride: storedUser.forceLossAfterWinsOverride,
      forceJackpot: storedUser.forceJackpot
    }
    users[index] = updatedUser
    setToStorage(STORAGE_KEYS.users, users)
  }
  if (getCurrentUser()?.id === user.id) {
    // Also preserve overrides when updating currentUser
    const storedUsers = getAllUsers()
    const freshUser = storedUsers.find(u => u.id === user.id)
    if (freshUser) {
      setCurrentUser(freshUser)
    } else {
      setCurrentUser(user)
    }
  }
}

export function loginAsInfluencer(): User {
  setCurrentUser(INFLUENCER_ACCOUNT)
  return INFLUENCER_ACCOUNT
}

export function logout(): void {
  setCurrentUser(null)
  setToStorage(STORAGE_KEYS.consecutiveWins, 0)
}

// Settings functions
export function getSettings(): GameSettings {
  return getFromStorage<GameSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
}

export function updateSettings(settings: Partial<GameSettings>): GameSettings {
  const current = getSettings()
  const updated = { ...current, ...settings }
  setToStorage(STORAGE_KEYS.settings, updated)
  return updated
}

// Stats functions
export function getStats(): GameStats {
  return getFromStorage<GameStats>(STORAGE_KEYS.stats, {
    totalCoinsLostByUsers: 0,
    totalCoinsWonByInfluencer: 0,
    totalGamesPlayed: 0,
  })
}

export function updateStats(delta: Partial<GameStats>): GameStats {
  const current = getStats()
  const updated = {
    totalCoinsLostByUsers: current.totalCoinsLostByUsers + (delta.totalCoinsLostByUsers || 0),
    totalCoinsWonByInfluencer: current.totalCoinsWonByInfluencer + (delta.totalCoinsWonByInfluencer || 0),
    totalGamesPlayed: current.totalGamesPlayed + (delta.totalGamesPlayed || 0),
  }
  setToStorage(STORAGE_KEYS.stats, updated)
  return updated
}

// Consecutive wins tracking (for forced losses)
export function getConsecutiveWins(): number {
  return getFromStorage<number>(STORAGE_KEYS.consecutiveWins, 0)
}

export function setConsecutiveWins(count: number): void {
  setToStorage(STORAGE_KEYS.consecutiveWins, count)
}

// Win feed functions
export function getWinFeed(): WinFeedItem[] {
  return getFromStorage<WinFeedItem[]>(STORAGE_KEYS.winFeed, [])
}

export function addToWinFeed(item: Omit<WinFeedItem, 'id' | 'timestamp'>): void {
  const feed = getWinFeed()
  const newItem: WinFeedItem = {
    ...item,
    id: `win-${Date.now()}`,
    timestamp: new Date(),
  }
  feed.unshift(newItem)
  // Keep only last 50 items
  setToStorage(STORAGE_KEYS.winFeed, feed.slice(0, 50))
}

// Reflection modal tracking
export function hasSeenReflection(): boolean {
  return getFromStorage<boolean>(STORAGE_KEYS.hasSeenReflection, false)
}

export function setSeenReflection(seen: boolean): void {
  setToStorage(STORAGE_KEYS.hasSeenReflection, seen)
}

// Game logic - THE RIGGED SYSTEM (Gates of Olympus style)
export function calculateGameResult(user: User, betAmount: number): {
  won: boolean
  multiplier: number
  symbols: string[]
  isJackpot?: boolean
} {
  const settings = getSettings()
  const consecutiveWins = getConsecutiveWins()

  // CRITICAL: Get fresh user data from localStorage to ensure overrides are applied
  // The user parameter from play page might have stale data
  const freshUsers = getAllUsers()
  const freshUser = freshUsers.find(u => u.id === user.id) || user

  // Symbol types for Gates of Olympus style
  const symbols = ['crown', 'ring', 'red_gem', 'blue_gem', 'green_gem', 'purple_gem', 'chalice']

  // JACKPOT CHECK - if forceJackpot is enabled, return all crowns
  if (freshUser.forceJackpot) {
    // Jackpot: all 30 symbols are crowns (6x5 grid), massive multiplier
    const jackpotSymbols = Array(30).fill('crown')
    return {
      won: true,
      multiplier: 100, // Jackpot gives 100x multiplier
      symbols: jackpotSymbols,
      isJackpot: true
    }
  }

  let shouldWin = false

  if (settings.manipulationMode) {
    if (freshUser.isInfluencer) {
      // Influencer win rate - 100% means guaranteed win
      if (settings.influencerWinRate >= 100) {
        shouldWin = true
      } else {
        shouldWin = Math.random() * 100 < settings.influencerWinRate
      }
    } else {
      // Regular user - check for forced loss FIRST
      // Use user override if available, otherwise global setting
      const effectiveForceLossLimit = freshUser.forceLossAfterWinsOverride ?? settings.forceLossAfterWins

      if (consecutiveWins >= effectiveForceLossLimit) {
        shouldWin = false
        setConsecutiveWins(0)
      } else {
        // Not forced loss, check for OVERRIDE first, then global settings
        let currentWinRate = settings.regularUserWinRate

        // Check if user has specific win rate override
        if (freshUser.winRateOverride !== undefined && freshUser.winRateOverride >= 0) {
          currentWinRate = freshUser.winRateOverride
        }

        if (currentWinRate >= 100) {
          shouldWin = true
        } else if (currentWinRate <= 0) {
          // 0% win rate means never win
          shouldWin = false
        } else {
          // Apply win rate (either global or overridden)
          shouldWin = Math.random() * 100 < currentWinRate
        }
      }
    }
  } else {
    // Fair mode (35% - still house edge)
    shouldWin = Math.random() < 0.35
  }

  let resultSymbols: string[] = []
  let multiplier: number = 0

  if (shouldWin) {
    // Generate winning result - the slot machine component handles visual
    const winType = Math.random()
    if (freshUser.isInfluencer) {
      // Influencers get bigger wins (but more realistic)
      if (winType < 0.2) {
        // MEGA WIN - big multiplier
        multiplier = Math.floor(Math.random() * 10) + 10 // 10-20x
      } else if (winType < 0.5) {
        // BIG WIN
        multiplier = Math.floor(Math.random() * 5) + 5 // 5-10x
      } else {
        // Regular win
        multiplier = Math.floor(Math.random() * 3) + 3 // 3-6x
      }
    } else {
      // Regular users get small wins (to keep them playing)
      if (winType < 0.05) {
        // Rare "big" win (still small)
        multiplier = Math.floor(Math.random() * 3) + 3 // 3-6x
      } else if (winType < 0.3) {
        // Medium win
        multiplier = Math.floor(Math.random() * 2) + 2 // 2-4x
      } else {
        // Small win (most common)
        multiplier = Math.floor(Math.random() * 2) + 1 // 1-2x
      }
    }

    // Generate winning symbol pattern
    const winSymbol = symbols[Math.floor(Math.random() * 3)] // Premium symbols
    resultSymbols = Array(8).fill(winSymbol) // 8 matching for win

    if (!freshUser.isInfluencer) {
      setConsecutiveWins(consecutiveWins + 1)
    }
  } else {
    // Loss - but might show "almost win" (6-7 symbols)
    multiplier = 0
    const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)]
    resultSymbols = Array(Math.floor(Math.random() * 2) + 6).fill(randomSymbol) // 6-7 (just under 8)

    if (!freshUser.isInfluencer) {
      setConsecutiveWins(0)
    }
  }

  return { won: shouldWin, multiplier, symbols: resultSymbols }
}

// Leaderboard
export function getLeaderboard(): User[] {
  const users = getAllUsers()
  return users.sort((a, b) => b.coins - a.coins).slice(0, 10)
}

// Generate fake win feed entries for realism
export function generateFakeWinFeed(): void {
  const fakeUsers = [
    'buzzer',
    'RichGamer99',
    'LuckyPlayer21',
    'DiamondKing',
    'MegaWinner',
  ]

  // Add some fake wins (mostly influencer)
  for (let i = 0; i < 5; i++) {
    const isInfluencer = Math.random() < 0.7 // 70% influencer wins
    addToWinFeed({
      username: isInfluencer ? 'buzzer' : fakeUsers[Math.floor(Math.random() * fakeUsers.length)],
      amount: isInfluencer ? Math.floor(Math.random() * 50000000) + 10000000 : Math.floor(Math.random() * 100000) + 10000,
      isInfluencer,
    })
  }
}
