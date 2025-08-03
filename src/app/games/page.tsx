"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Crown, Trophy, Star, Puzzle, Sparkles } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import QueensPuzzle from "@/components/queens-puzzle"
import MemoryConstellation from "@/components/memory-constellation"
import PuzzlePortrait from "@/components/puzzle-portrait"
import WordsAppreciation from "@/components/words-appreciation"
import FloatingHearts from "@/components/floating-hearts"
import BeatingHeartsBackground from "@/components/beating-hearts-background"

export default function GamesPage() {
  const [selectedGame, setSelectedGame] = useState<string | null>(null)
  const [completedGames, setCompletedGames] = useState<string[]>([])

  const games = [
    {
      id: "queens",
      title: "Advanced Queens Challenge",
      description: "Master the complex queens puzzle with proximity and color rules",
      icon: Crown,
      difficulty: "Expert",
      color: "from-purple-500 via-pink-500 to-rose-500",
      unlocks: "Special Achievement Gallery",
    },
    {
      id: "memory",
      title: "Memory Constellation",
      description: "Match constellation patterns in this cosmic memory game",
      icon: Star,
      difficulty: "Medium",
      color: "from-pink-500 via-purple-500 to-indigo-500",
      unlocks: "Starry Photo Collection",
    },
    {
      id: "puzzle",
      title: "Puzzle Portrait",
      description: "Piece together beautiful illustrations in this jigsaw challenge",
      icon: Puzzle,
      difficulty: "Easy",
      color: "from-purple-400 via-pink-400 to-rose-400",
      unlocks: "Hidden Appreciation Message",
    },
    {
      id: "wordgame",
      title: "Words of Appreciation",
      description: "Find hidden compliments and kind words in this word search",
      icon: Sparkles,
      difficulty: "Medium",
      color: "from-pink-400 via-purple-400 to-indigo-400",
      unlocks: "Personal Message Collection",
    },
  ]

  const handleGameComplete = (gameId: string) => {
    if (!completedGames.includes(gameId)) {
      setCompletedGames([...completedGames, gameId])
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 via-rose-300 to-fuchsia-300 relative overflow-hidden">
      {/* Beating Hearts Background */}
      <BeatingHeartsBackground />

      {/* Floating Hearts Background */}
      <FloatingHearts />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-white/20 backdrop-blur-xl border-b border-white/30 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/">
              <motion.div
                className="text-2xl font-bold bg-gradient-to-r from-pink-700 via-purple-700 to-indigo-700 bg-clip-text text-transparent cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                For Alma ✨
              </motion.div>
            </Link>
            <div className="flex space-x-8">
              {[
                { href: "/", label: "Home" },
                { href: "/gallery", label: "Gallery" },
                { href: "/memories", label: "Memories" },
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <motion.span
                    className="text-purple-900 hover:text-pink-700 transition-all duration-300 cursor-pointer font-medium relative group"
                    whileHover={{ y: -2 }}
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                  </motion.span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-16 relative z-10">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              <span className="bg-gradient-to-r from-purple-800 via-pink-700 to-rose-700 bg-clip-text text-transparent drop-shadow-sm">
                Games & Challenges
              </span>
            </h1>
            <p className="text-xl text-purple-900/80 max-w-3xl mx-auto font-light">
              Interactive entertainment designed to celebrate your amazing problem-solving skills
            </p>
          </motion.div>

          {/* Game Selection or Game View */}
          <AnimatePresence mode="wait">
            {!selectedGame ? (
              <motion.div
                key="game-selection"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid md:grid-cols-2 gap-10"
              >
                {games.map((game, index) => (
                  <motion.div
                    key={game.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    whileHover={{ y: -15, scale: 1.02 }}
                  >
                    <Card className="h-full bg-white/40 backdrop-blur-xl border border-white/30 shadow-2xl hover:shadow-3xl transition-all duration-500 cursor-pointer rounded-3xl group overflow-hidden">
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-purple-100/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                      <CardHeader className="text-center pb-6 relative z-10">
                        <motion.div
                          className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-r ${game.color} flex items-center justify-center mb-6 shadow-xl`}
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.8 }}
                        >
                          <game.icon className="text-white drop-shadow-lg" size={36} />
                        </motion.div>
                        <CardTitle className="text-2xl font-bold text-purple-900 mb-4 leading-tight">
                          {game.title}
                        </CardTitle>
                        <div className="flex justify-center gap-3 mb-4">
                          <Badge
                            variant={
                              game.difficulty === "Expert"
                                ? "destructive"
                                : game.difficulty === "Medium"
                                  ? "default"
                                  : "secondary"
                            }
                            className="px-3 py-1 text-sm font-medium"
                          >
                            {game.difficulty}
                          </Badge>
                          {completedGames.includes(game.id) && (
                            <Badge
                              variant="outline"
                              className="bg-green-100/80 text-green-700 border-green-300 px-3 py-1"
                            >
                              <Trophy size={12} className="mr-1" />
                              Completed
                            </Badge>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="text-center px-8 pb-8 relative z-10">
                        <p className="text-purple-800/80 mb-6 text-lg leading-relaxed">{game.description}</p>
                        <p className="text-sm text-pink-800 font-medium mb-8 bg-white/30 backdrop-blur-sm rounded-full px-4 py-2">
                          🎁 Unlocks: {game.unlocks}
                        </p>
                        <Button
                          onClick={() => setSelectedGame(game.id)}
                          className={`w-full bg-gradient-to-r ${game.color} hover:opacity-90 text-white py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300`}
                        >
                          Play Now
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="game-view"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="max-w-6xl mx-auto"
              >
                <div className="mb-8 flex justify-between items-center">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedGame(null)}
                    className="flex items-center gap-2 bg-white/30 backdrop-blur-md border-white/40 text-purple-900 hover:bg-white/40 px-6 py-3 rounded-2xl"
                  >
                    ← Back to Games
                  </Button>
                  <h2 className="text-3xl font-bold text-purple-900">
                    {games.find((g) => g.id === selectedGame)?.title}
                  </h2>
                </div>

                {/* Game Components */}
                {selectedGame === "queens" && <QueensPuzzle onComplete={() => handleGameComplete("queens")} />}
                {selectedGame === "memory" && <MemoryConstellation onComplete={() => handleGameComplete("memory")} />}
                {selectedGame === "puzzle" && <PuzzlePortrait onComplete={() => handleGameComplete("puzzle")} />}
                {selectedGame === "wordgame" && <WordsAppreciation onComplete={() => handleGameComplete("wordgame")} />}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress Section */}
          {completedGames.length > 0 && !selectedGame && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-20 text-center"
            >
              <div className="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                <div className="relative z-10">
                  <Trophy className="mx-auto mb-6 drop-shadow-lg" size={56} />
                  <h3 className="text-3xl font-bold mb-6">Amazing Progress! 🎉</h3>
                  <p className="text-xl mb-6 font-light">
                    You've completed {completedGames.length} out of {games.length} games!
                  </p>
                  <div className="flex justify-center gap-3 flex-wrap">
                    {completedGames.map((gameId) => (
                      <Badge
                        key={gameId}
                        variant="secondary"
                        className="bg-white/20 text-white px-4 py-2 text-sm backdrop-blur-sm"
                      >
                        {games.find((g) => g.id === gameId)?.title}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
