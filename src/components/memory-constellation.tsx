"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, RotateCcw, Lightbulb, Trophy, Sparkles, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface MemoryConstellationProps {
  onComplete: () => void
}

interface ConstellationCard {
  id: number
  constellation: string
  stars: { x: number; y: number }[]
  isFlipped: boolean
  isMatched: boolean
  pairId: number // This identifies which pair this card belongs to
}

const constellations = [
  {
    name: "Alma's Crown",
    stars: [
      { x: 50, y: 20 },
      { x: 30, y: 40 },
      { x: 70, y: 40 },
      { x: 20, y: 60 },
      { x: 80, y: 60 },
    ],
  },
  {
    name: "Brilliant Mind",
    stars: [
      { x: 50, y: 15 },
      { x: 35, y: 35 },
      { x: 65, y: 35 },
      { x: 50, y: 55 },
      { x: 25, y: 75 },
      { x: 75, y: 75 },
    ],
  },
  {
    name: "Heart of Gold",
    stars: [
      { x: 40, y: 25 },
      { x: 60, y: 25 },
      { x: 30, y: 45 },
      { x: 70, y: 45 },
      { x: 50, y: 70 },
    ],
  },
  {
    name: "Success Path",
    stars: [
      { x: 20, y: 80 },
      { x: 35, y: 60 },
      { x: 50, y: 40 },
      { x: 65, y: 20 },
      { x: 80, y: 10 },
    ],
  },
  {
    name: "Wisdom Tree",
    stars: [
      { x: 50, y: 20 },
      { x: 40, y: 40 },
      { x: 60, y: 40 },
      { x: 30, y: 60 },
      { x: 50, y: 60 },
      { x: 70, y: 60 },
      { x: 50, y: 80 },
    ],
  },
  {
    name: "Future Dreams",
    stars: [
      { x: 25, y: 30 },
      { x: 50, y: 20 },
      { x: 75, y: 30 },
      { x: 40, y: 50 },
      { x: 60, y: 50 },
      { x: 50, y: 70 },
    ],
  },
]

const rewards = [
  {
    title: "🌟 Stellar Memory!",
    message: "Your memory shines brighter than the stars! You see patterns and connections that others miss.",
    icon: Star,
    color: "from-blue-400 via-purple-400 to-pink-500",
  },
  {
    title: "✨ Cosmic Genius!",
    message: "Like a constellation in the night sky, your brilliance guides and inspires everyone around you!",
    icon: Sparkles,
    color: "from-purple-400 via-pink-400 to-rose-500",
  },
  {
    title: "💫 Universal Wonder!",
    message: "Your mind is like the universe - vast, beautiful, and full of infinite possibilities!",
    icon: Heart,
    color: "from-pink-400 via-purple-400 to-indigo-500",
  },
]

export default function MemoryConstellation({ onComplete }: MemoryConstellationProps) {
  const [cards, setCards] = useState<ConstellationCard[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [matches, setMatches] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [showReward, setShowReward] = useState(false)
  const [currentReward, setCurrentReward] = useState(0)
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium")

  const getDifficultyPairs = () => {
    switch (difficulty) {
      case "easy":
        return 3
      case "medium":
        return 4
      case "hard":
        return 6
      default:
        return 4
    }
  }

  const initializeGame = () => {
    const pairs = getDifficultyPairs()
    const selectedConstellations = constellations.slice(0, pairs)
    const gameCards: ConstellationCard[] = []

    selectedConstellations.forEach((constellation, pairIndex) => {
      // Add two cards for each constellation (pair)
      // Both cards in a pair have the same pairId
      gameCards.push({
        id: pairIndex * 2, // Unique card ID
        constellation: constellation.name,
        stars: constellation.stars,
        isFlipped: false,
        isMatched: false,
        pairId: pairIndex, // This is the key - both cards in a pair have the same pairId
      })
      gameCards.push({
        id: pairIndex * 2 + 1, // Unique card ID
        constellation: constellation.name,
        stars: constellation.stars,
        isFlipped: false,
        isMatched: false,
        pairId: pairIndex, // Same pairId as the first card
      })
    })

    // Shuffle cards
    const shuffledCards = gameCards.sort(() => Math.random() - 0.5)
    setCards(shuffledCards)
    setFlippedCards([])
    setMoves(0)
    setMatches(0)
    setIsComplete(false)
    setShowReward(false)
  }

  useEffect(() => {
    initializeGame()
  }, [difficulty])

  const handleCardClick = (cardId: number) => {
    if (flippedCards.length === 2) return
    if (flippedCards.includes(cardId)) return
    if (cards.find((card) => card.id === cardId)?.isMatched) return

    const newFlippedCards = [...flippedCards, cardId]
    setFlippedCards(newFlippedCards)

    // Update card flip state
    setCards((prev) => prev.map((card) => (card.id === cardId ? { ...card, isFlipped: true } : card)))

    if (newFlippedCards.length === 2) {
      setMoves(moves + 1)

      const [firstId, secondId] = newFlippedCards
      const firstCard = cards.find((card) => card.id === firstId)
      const secondCard = cards.find((card) => card.id === secondId)

      // Check if cards match by comparing pairId (not constellation name)
      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        // Match found
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) => (card.id === firstId || card.id === secondId ? { ...card, isMatched: true } : card)),
          )
          setMatches(matches + 1)
          setFlippedCards([])

          // Check if game is complete
          if (matches + 1 === getDifficultyPairs()) {
            setIsComplete(true)
            setCurrentReward(Math.floor(Math.random() * rewards.length))
            setTimeout(() => {
              setShowReward(true)
              onComplete()
            }, 1000)
          }
        }, 1000)
      } else {
        // No match
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) => (card.id === firstId || card.id === secondId ? { ...card, isFlipped: false } : card)),
          )
          setFlippedCards([])
        }, 1500)
      }
    }
  }

  const getHint = () => {
    const unmatchedCards = cards.filter((card) => !card.isMatched && !card.isFlipped)
    if (unmatchedCards.length >= 2) {
      // Find the first available pair by pairId
      const availablePairIds = [...new Set(unmatchedCards.map((card) => card.pairId))]
      const targetPairId = availablePairIds[0]
      const matchingCards = unmatchedCards.filter((card) => card.pairId === targetPairId)

      if (matchingCards.length >= 2) {
        const [first, second] = matchingCards
        handleCardClick(first.id)
        setTimeout(() => handleCardClick(second.id), 500)
      }
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Card className="bg-white/30 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl overflow-hidden">
        <CardHeader className="text-center bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm">
          <CardTitle className="text-4xl font-bold text-purple-900 flex items-center justify-center gap-3 mb-6">
            <Star className="text-purple-700 drop-shadow-sm" />
            Memory Constellation
          </CardTitle>
          <div className="flex justify-center gap-4">
            <Badge variant="outline" className="bg-white/20 backdrop-blur-sm px-4 py-2">
              Difficulty: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </Badge>
            <Badge variant="outline" className="bg-white/20 backdrop-blur-sm px-4 py-2">
              Moves: {moves}
            </Badge>
            <Badge variant="outline" className="bg-white/20 backdrop-blur-sm px-4 py-2">
              Matches: {matches}/{getDifficultyPairs()}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-10">
          <div className="flex justify-center gap-3 mb-8">
            {(["easy", "medium", "hard"] as const).map((level) => (
              <Button
                key={level}
                variant={difficulty === level ? "default" : "outline"}
                size="sm"
                onClick={() => setDifficulty(level)}
                disabled={isComplete}
                className={`px-6 py-2 rounded-xl ${
                  difficulty === level
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                    : "bg-white/20 backdrop-blur-sm border-white/30"
                }`}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)} (
                {level === "easy" ? "3" : level === "medium" ? "4" : "6"} pairs)
              </Button>
            ))}
          </div>

          <div className="text-center mb-8">
            <p className="text-lg text-purple-900/80 mb-4">
              Match the constellation pairs by remembering their star patterns! ✨
            </p>
            <p className="text-sm text-purple-800/70">
              Debug: Cards are grouped by pairId. Cards with the same pairId should match.
            </p>
          </div>

          {/* Game Board */}
          <div
            className={`grid gap-4 mb-8 ${
              getDifficultyPairs() === 3 ? "grid-cols-3" : getDifficultyPairs() === 4 ? "grid-cols-4" : "grid-cols-6"
            } max-w-4xl mx-auto`}
          >
            {cards.map((card) => (
              <motion.div
                key={card.id}
                className="aspect-square cursor-pointer"
                onClick={() => handleCardClick(card.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="relative w-full h-full">
                  <motion.div
                    className="absolute inset-0 rounded-2xl shadow-lg"
                    animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Card Back */}
                    <div
                      className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 flex items-center justify-center"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      <Star className="text-white drop-shadow-lg" size={32} />
                    </div>

                    {/* Card Front */}
                    <div
                      className={`absolute inset-0 rounded-2xl ${
                        card.isMatched
                          ? "bg-gradient-to-br from-green-400 via-emerald-400 to-teal-500"
                          : "bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"
                      } flex items-center justify-center relative overflow-hidden`}
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                    >
                      {/* Debug info - shows pairId */}
                      <div className="absolute top-1 left-1 text-xs text-white/60 bg-black/20 px-1 rounded">
                        P{card.pairId}
                      </div>

                      {/* Stars */}
                      {card.stars.map((star, index) => (
                        <motion.div
                          key={index}
                          className="absolute"
                          style={{ left: `${star.x}%`, top: `${star.y}%` }}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{
                            scale: card.isFlipped || card.isMatched ? 1 : 0,
                            opacity: card.isFlipped || card.isMatched ? 1 : 0,
                          }}
                          transition={{ delay: index * 0.1, duration: 0.3 }}
                        >
                          <Star
                            className={`${card.isMatched ? "text-white" : "text-yellow-300"} drop-shadow-lg`}
                            size={8}
                            fill="currentColor"
                          />
                        </motion.div>
                      ))}

                      {/* Constellation lines */}
                      <svg className="absolute inset-0 w-full h-full">
                        {card.stars.map((star, index) => {
                          if (index === card.stars.length - 1) return null
                          const nextStar = card.stars[index + 1]
                          return (
                            <motion.line
                              key={index}
                              x1={`${star.x}%`}
                              y1={`${star.y}%`}
                              x2={`${nextStar.x}%`}
                              y2={`${nextStar.y}%`}
                              stroke={card.isMatched ? "white" : "#fbbf24"}
                              strokeWidth="1"
                              opacity={card.isFlipped || card.isMatched ? 0.6 : 0}
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: card.isFlipped || card.isMatched ? 1 : 0 }}
                              transition={{ delay: 0.5, duration: 0.5 }}
                            />
                          )
                        })}
                      </svg>

                      {/* Constellation name */}
                      <div className="absolute bottom-2 left-2 right-2">
                        <p
                          className={`text-xs font-medium text-center ${
                            card.isMatched ? "text-white" : "text-yellow-200"
                          }`}
                        >
                          {card.constellation}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center gap-4 mb-8">
            <Button
              variant="outline"
              onClick={initializeGame}
              className="bg-white/20 backdrop-blur-sm border-white/30 text-purple-800 hover:bg-white/30 px-6 py-3 rounded-xl"
            >
              <RotateCcw size={16} className="mr-2" />
              New Game
            </Button>
            <Button
              variant="outline"
              onClick={getHint}
              className="bg-white/20 backdrop-blur-sm border-white/30 text-purple-800 hover:bg-white/30 px-6 py-3 rounded-xl"
            >
              <Lightbulb size={16} className="mr-2" />
              Hint
            </Button>
          </div>

          {/* Success Animation */}
          <AnimatePresence>
            {isComplete && !showReward && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl p-10 text-white shadow-2xl">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="inline-block mb-6"
                  >
                    <Trophy size={56} className="drop-shadow-lg" />
                  </motion.div>
                  <h3 className="text-3xl font-bold mb-4">Stellar Performance! 🌟</h3>
                  <p className="text-xl font-light">Preparing your cosmic reward...</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Reward Modal */}
          <AnimatePresence>
            {showReward && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={() => setShowReward(false)}
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="bg-white/40 backdrop-blur-xl rounded-3xl max-w-md w-full p-10 text-center shadow-2xl border border-white/20"
                  onClick={(e) => e.stopPropagation()}
                >
                  <motion.div
                    className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-r ${rewards[currentReward].color} flex items-center justify-center mb-8 shadow-xl`}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    {(() => {
                      const IconComponent = rewards[currentReward].icon
                      return <IconComponent className="text-white drop-shadow-lg" size={36} />
                    })()}
                  </motion.div>

                  <h3 className="text-3xl font-bold text-purple-900 mb-6 leading-tight">
                    {rewards[currentReward].title}
                  </h3>

                  <p className="text-purple-800/90 leading-relaxed mb-8 text-lg">{rewards[currentReward].message}</p>

                  <div className="flex justify-center gap-4">
                    <Button
                      onClick={() => setShowReward(false)}
                      className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg"
                    >
                      Thank you! 💫
                    </Button>
                    <Button
                      variant="outline"
                      onClick={initializeGame}
                      className="bg-white/20 backdrop-blur-sm border-white/30 text-purple-800 hover:bg-white/30 px-8 py-4 text-lg font-semibold rounded-2xl"
                    >
                      Play Again
                    </Button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  )
}
