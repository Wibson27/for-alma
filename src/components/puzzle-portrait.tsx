"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Puzzle, RotateCcw, Lightbulb, Trophy, Heart, Crown, Star, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface PuzzlePortraitProps {
  onComplete: () => void
}

interface PuzzlePiece {
  id: number
  correctPosition: number
  currentPosition: number
  isEmpty: boolean
}

const puzzleImages = [
  {
    name: "Crown of Achievement",
    description: "A beautiful crown representing your royal achievements",
    color: "from-yellow-400 via-orange-400 to-red-500",
    icon: Crown,
  },
  {
    name: "Heart of Kindness",
    description: "A glowing heart showing your beautiful soul",
    color: "from-pink-400 via-rose-400 to-purple-500",
    icon: Heart,
  },
  {
    name: "Star of Brilliance",
    description: "A shining star representing your bright mind",
    color: "from-blue-400 via-purple-400 to-pink-500",
    icon: Star,
  },
]

const rewardsByDifficulty = {
  3: [
    {
      title: "🧩 Puzzle Starter!",
      message: "Great job on your first puzzle! Your problem-solving skills are already shining bright!",
      icon: Puzzle,
      color: "from-green-400 via-emerald-400 to-teal-500",
    },
    {
      title: "🌟 Rising Star!",
      message: "You're getting the hang of this! Your patience and focus are truly admirable!",
      icon: Star,
      color: "from-blue-400 via-cyan-400 to-teal-500",
    },
    {
      title: "💖 Sweet Success!",
      message: "Like putting together the pieces of your amazing personality - beautiful and perfect!",
      icon: Heart,
      color: "from-pink-400 via-rose-400 to-purple-500",
    },
  ],
  4: [
    {
      title: "👑 Puzzle Royalty!",
      message: "Now we're talking! You've mastered the intermediate level with the grace of a true queen!",
      icon: Crown,
      color: "from-purple-400 via-pink-400 to-rose-500",
    },
    {
      title: "🎨 Artistic Genius!",
      message: "Your mind works like a master artist - seeing how all the pieces fit together perfectly!",
      icon: Puzzle,
      color: "from-orange-400 via-pink-400 to-purple-500",
    },
    {
      title: "✨ Brilliant Mind!",
      message: "16 pieces, infinite possibilities, one amazing solution - just like your brilliant thinking!",
      icon: Sparkles,
      color: "from-yellow-400 via-orange-400 to-red-500",
    },
  ],
  5: [
    {
      title: "🏆 PUZZLE CHAMPION!",
      message: "INCREDIBLE! 25 pieces conquered! Your persistence and intelligence are absolutely legendary!",
      icon: Trophy,
      color: "from-yellow-300 via-orange-300 to-red-400",
    },
    {
      title: "🌟 MASTER SOLVER!",
      message: "You've reached puzzle mastery! Your problem-solving abilities are truly extraordinary and inspiring!",
      icon: Crown,
      color: "from-purple-300 via-pink-300 to-rose-400",
    },
    {
      title: "💎 DIAMOND INTELLECT!",
      message: "Like a precious diamond, your mind is multifaceted, brilliant, and absolutely priceless!",
      icon: Heart,
      color: "from-cyan-300 via-blue-300 to-purple-400",
    },
  ],
}

export default function PuzzlePortrait({ onComplete }: PuzzlePortraitProps) {
  const [puzzleSize, setPuzzleSize] = useState(3) // 3x3, 4x4, or 5x5
  const [pieces, setPieces] = useState<PuzzlePiece[]>([])
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null)
  const [moves, setMoves] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [showReward, setShowReward] = useState(false)
  const [currentReward, setCurrentReward] = useState(0)
  const [currentImage, setCurrentImage] = useState(0)

  // Check if a puzzle state is solvable
  const isSolvable = (puzzle: number[]): boolean => {
    const size = puzzleSize
    let invCount = 0
    const arr = puzzle.filter((x) => x !== 0) // Remove empty space

    // Count inversions
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] > arr[j]) {
          invCount++
        }
      }
    }

    // For odd grid width, puzzle is solvable if inversion count is even
    if (size % 2 === 1) {
      return invCount % 2 === 0
    } else {
      // For even grid width
      const emptyRowFromBottom = size - Math.floor(puzzle.indexOf(0) / size)

      if (emptyRowFromBottom % 2 === 1) {
        return invCount % 2 === 0
      } else {
        return invCount % 2 === 1
      }
    }
  }

  const initializePuzzle = () => {
    const totalPieces = puzzleSize * puzzleSize
    let newPieces: PuzzlePiece[] = []
    let attempts = 0
    const maxAttempts = 100

    do {
      newPieces = []

      // Create pieces (last piece is empty)
      for (let i = 0; i < totalPieces; i++) {
        newPieces.push({
          id: i,
          correctPosition: i,
          currentPosition: i,
          isEmpty: i === totalPieces - 1,
        })
      }

      // Shuffle pieces using valid moves only
      for (let i = 0; i < 1000; i++) {
        const emptyIndex = newPieces.findIndex((piece) => piece.isEmpty)
        const possibleMoves = getPossibleMoves(emptyIndex)
        if (possibleMoves.length > 0) {
          const randomMove = possibleMoves[Math.floor(Math.random() * possibleMoves.length)]
          swapPieces(newPieces, emptyIndex, randomMove)
        }
      }

      // Convert to number array for solvability check
      const puzzleState = new Array(totalPieces)
      newPieces.forEach((piece, index) => {
        puzzleState[index] = piece.isEmpty ? 0 : piece.correctPosition + 1
      })

      attempts++
    } while (!isSolvable(puzzleState) && attempts < maxAttempts)

    setPieces(newPieces)
    setMoves(0)
    setIsComplete(false)
    setShowReward(false)
    setSelectedPiece(null)
  }

  useEffect(() => {
    initializePuzzle()
  }, [puzzleSize])

  const getPossibleMoves = (emptyIndex: number) => {
    const row = Math.floor(emptyIndex / puzzleSize)
    const col = emptyIndex % puzzleSize
    const moves = []

    if (row > 0) moves.push(emptyIndex - puzzleSize) // Up
    if (row < puzzleSize - 1) moves.push(emptyIndex + puzzleSize) // Down
    if (col > 0) moves.push(emptyIndex - 1) // Left
    if (col < puzzleSize - 1) moves.push(emptyIndex + 1) // Right

    return moves
  }

  const swapPieces = (pieceArray: PuzzlePiece[], index1: number, index2: number) => {
    const temp = pieceArray[index1].currentPosition
    pieceArray[index1].currentPosition = pieceArray[index2].currentPosition
    pieceArray[index2].currentPosition = temp

    const tempPiece = pieceArray[index1]
    pieceArray[index1] = pieceArray[index2]
    pieceArray[index2] = tempPiece
  }

  const handlePieceClick = (clickedIndex: number) => {
    const emptyIndex = pieces.findIndex((piece) => piece.isEmpty)
    const possibleMoves = getPossibleMoves(emptyIndex)

    if (possibleMoves.includes(clickedIndex)) {
      const newPieces = [...pieces]
      swapPieces(newPieces, emptyIndex, clickedIndex)
      setPieces(newPieces)
      setMoves(moves + 1)

      // Check if puzzle is solved
      const isSolved = newPieces.every((piece, index) => piece.correctPosition === index)

      if (isSolved) {
        setIsComplete(true)
        const difficultyRewards = rewardsByDifficulty[puzzleSize as keyof typeof rewardsByDifficulty]
        setCurrentReward(Math.floor(Math.random() * difficultyRewards.length))
        setTimeout(() => {
          setShowReward(true)
          onComplete()
        }, 1000)
      }
    }
  }

  // Manhattan distance heuristic
  const getManhattanDistance = (pieces: PuzzlePiece[]): number => {
    let distance = 0
    pieces.forEach((piece, currentIndex) => {
      if (!piece.isEmpty) {
        const targetIndex = piece.correctPosition
        const currentRow = Math.floor(currentIndex / puzzleSize)
        const currentCol = currentIndex % puzzleSize
        const targetRow = Math.floor(targetIndex / puzzleSize)
        const targetCol = targetIndex % puzzleSize
        distance += Math.abs(currentRow - targetRow) + Math.abs(currentCol - targetCol)
      }
    })
    return distance
  }

  const getHint = () => {
    const emptyIndex = pieces.findIndex((piece) => piece.isEmpty)
    const possibleMoves = getPossibleMoves(emptyIndex)

    if (possibleMoves.length === 0) return

    let bestMove = possibleMoves[0]
    let bestScore = Number.POSITIVE_INFINITY

    // Try each possible move and pick the one that reduces Manhattan distance the most
    possibleMoves.forEach((moveIndex) => {
      const testPieces = [...pieces]
      swapPieces(testPieces, emptyIndex, moveIndex)
      const score = getManhattanDistance(testPieces)

      if (score < bestScore) {
        bestScore = score
        bestMove = moveIndex
      }
    })

    // If all moves increase distance, pick a random one to avoid loops
    if (bestScore >= getManhattanDistance(pieces)) {
      bestMove = possibleMoves[Math.floor(Math.random() * possibleMoves.length)]
    }

    handlePieceClick(bestMove)
  }

  const getPieceStyle = (piece: PuzzlePiece, index: number) => {
    const selectedImage = puzzleImages[currentImage % puzzleImages.length]
    if (piece.isEmpty) return "bg-white/20 border-2 border-dashed border-white/40"

    const row = Math.floor(piece.correctPosition / puzzleSize)
    const col = piece.correctPosition % puzzleSize

    return `bg-gradient-to-br ${selectedImage.color} relative overflow-hidden`
  }

  const renderRewardContent = () => {
    const difficultyRewards = rewardsByDifficulty[puzzleSize as keyof typeof rewardsByDifficulty]
    const reward = difficultyRewards[currentReward]

    return (
      <div>
        <h3 className="text-3xl font-bold text-purple-900 mb-6 leading-tight">{reward.title}</h3>
        <p className="text-purple-800/90 leading-relaxed mb-8 text-lg">{reward.message}</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="bg-white/30 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl overflow-hidden">
        <CardHeader className="text-center bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-rose-500/10 backdrop-blur-sm">
          <CardTitle className="text-4xl font-bold text-purple-900 flex items-center justify-center gap-3 mb-6">
            <Puzzle className="text-purple-700 drop-shadow-sm" />
            Puzzle Portrait
          </CardTitle>
          <div className="flex justify-center gap-4">
            <Badge variant="outline" className="bg-white/20 backdrop-blur-sm px-4 py-2">
              Size: {puzzleSize}x{puzzleSize}
            </Badge>
            <Badge variant="outline" className="bg-white/20 backdrop-blur-sm px-4 py-2">
              Moves: {moves}
            </Badge>
            <Badge variant="outline" className="bg-white/20 backdrop-blur-sm px-4 py-2">
              Image: {puzzleImages[currentImage].name}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-10">
          <div className="flex justify-center gap-3 mb-8">
            {[3, 4, 5].map((size) => (
              <Button
                key={size}
                variant={puzzleSize === size ? "default" : "outline"}
                size="sm"
                onClick={() => setPuzzleSize(size)}
                disabled={isComplete}
                className={`px-6 py-2 rounded-xl ${
                  puzzleSize === size
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                    : "bg-white/20 backdrop-blur-sm border-white/30"
                }`}
              >
                {size}x{size}
              </Button>
            ))}
          </div>

          <div className="flex justify-center gap-3 mb-8">
            {puzzleImages.map((image, index) => (
              <Button
                key={index}
                variant={currentImage === index ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentImage(index)}
                disabled={isComplete}
                className={`px-4 py-2 rounded-xl ${
                  currentImage === index
                    ? `bg-gradient-to-r ${image.color} text-white`
                    : "bg-white/20 backdrop-blur-sm border-white/30"
                }`}
              >
                <image.icon size={16} className="mr-2" />
                {image.name}
              </Button>
            ))}
          </div>

          <div className="text-center mb-8">
            <p className="text-lg text-purple-900/80 mb-2">Slide the pieces to complete the beautiful portrait! 🎨</p>
            <p className="text-sm text-purple-800/70">{puzzleImages[currentImage].description}</p>
          </div>

          {/* Puzzle Board */}
          <div className="flex justify-center mb-8">
            <div
              className="grid gap-2 p-4 bg-white/20 backdrop-blur-sm rounded-2xl shadow-inner border border-white/30"
              style={{
                gridTemplateColumns: `repeat(${puzzleSize}, 1fr)`,
                width: "fit-content",
              }}
            >
              {pieces.map((piece, index) => {
                const IconComponent = puzzleImages[currentImage].icon
                return (
                  <motion.div
                    key={piece.id}
                    className={`
                      w-20 h-20 rounded-lg cursor-pointer border-2 border-white/30 flex items-center justify-center
                      ${getPieceStyle(piece, index)}
                      ${selectedPiece === index ? "ring-2 ring-purple-500" : ""}
                      hover:scale-105 transition-all duration-200
                    `}
                    onClick={() => handlePieceClick(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    layout
                  >
                    {!piece.isEmpty && (
                      <div className="flex items-center justify-center w-full h-full">
                        <IconComponent className="text-white drop-shadow-lg" size={24} />
                        <div className="absolute bottom-1 right-1 text-xs text-white/80 font-bold">
                          {piece.correctPosition + 1}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>

          <div className="flex justify-center gap-4 mb-8">
            <Button
              variant="outline"
              onClick={initializePuzzle}
              className="bg-white/20 backdrop-blur-sm border-white/30 text-purple-800 hover:bg-white/30 px-6 py-3 rounded-xl"
            >
              <RotateCcw size={16} className="mr-2" />
              New Puzzle
            </Button>
            <Button
              variant="outline"
              onClick={getHint}
              className="bg-white/20 backdrop-blur-sm border-white/30 text-purple-800 hover:bg-white/30 px-6 py-3 rounded-xl"
            >
              <Lightbulb size={16} className="mr-2" />
              Smart Move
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
                <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 rounded-3xl p-10 text-white shadow-2xl">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="inline-block mb-6"
                  >
                    <Trophy size={56} className="drop-shadow-lg" />
                  </motion.div>
                  <h3 className="text-3xl font-bold mb-4">Perfect Assembly! 🎨</h3>
                  <p className="text-xl font-light">Preparing your artistic reward...</p>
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
                    className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-r ${
                      rewardsByDifficulty[puzzleSize as keyof typeof rewardsByDifficulty][currentReward].color
                    } flex items-center justify-center mb-8 shadow-xl`}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    {(() => {
                      const difficultyRewards = rewardsByDifficulty[puzzleSize as keyof typeof rewardsByDifficulty]
                      const IconComponent = difficultyRewards[currentReward].icon
                      return <IconComponent className="text-white drop-shadow-lg" size={36} />
                    })()}
                  </motion.div>

                  {renderRewardContent()}

                  <div className="flex justify-center gap-4">
                    <Button
                      onClick={() => setShowReward(false)}
                      className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg"
                    >
                      So sweet! 🎨
                    </Button>
                    <Button
                      variant="outline"
                      onClick={initializePuzzle}
                      className="bg-white/20 backdrop-blur-sm border-white/30 text-purple-800 hover:bg-white/30 px-8 py-4 text-lg font-semibold rounded-2xl"
                    >
                      New Puzzle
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
