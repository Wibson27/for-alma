"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, RotateCcw, Lightbulb, Trophy, Heart, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface WordsAppreciationProps {
  onComplete: () => void
}

interface GridCell {
  letter: string
  isFound: boolean
  isHighlighted: boolean
  wordId?: number
}

interface Word {
  id: number
  word: string
  found: boolean
  direction: "horizontal" | "vertical" | "diagonal"
  startRow: number
  startCol: number
}

const appreciationWords = [
  "BRILLIANT",
  "AMAZING",
  "BEAUTIFUL",
  "STRONG",
  "KIND",
  "SMART",
  "BRAVE",
  "WONDERFUL",
  "TALENTED",
  "INSPIRING",
  "CREATIVE",
  "CARING",
  "UNIQUE",
  "SPECIAL",
  "LOVELY",
  "GRACEFUL",
  "WISE",
  "GENTLE",
  "RADIANT",
  "PERFECT",
]

const rewards = [
  {
    title: "✨ Word Wizard!",
    message:
      "Your ability to find beauty in words mirrors how you find beauty in life! You see the positive in everything.",
    icon: Sparkles,
    color: "from-pink-400 via-purple-400 to-indigo-500",
  },
  {
    title: "💖 Heart Reader!",
    message:
      "You found all these beautiful words because they already live in your heart! You embody every single one.",
    icon: Heart,
    color: "from-pink-500 via-rose-500 to-purple-500",
  },
  {
    title: "👑 Queen of Words!",
    message: "Like a true queen, you recognize your own worth and the beautiful qualities that make you special!",
    icon: Crown,
    color: "from-purple-400 via-pink-400 to-rose-500",
  },
]

export default function WordsAppreciation({ onComplete }: WordsAppreciationProps) {
  const [gridSize] = useState(15)
  const [grid, setGrid] = useState<GridCell[][]>([])
  const [words, setWords] = useState<Word[]>([])
  const [foundWords, setFoundWords] = useState<string[]>([])
  const [isSelecting, setIsSelecting] = useState(false)
  const [selectionStart, setSelectionStart] = useState<{ row: number; col: number } | null>(null)
  const [selectionEnd, setSelectionEnd] = useState<{ row: number; col: number } | null>(null)
  const [isComplete, setIsComplete] = useState(false)
  const [showReward, setShowReward] = useState(false)
  const [currentReward, setCurrentReward] = useState(0)
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium")

  const getWordsForDifficulty = () => {
    switch (difficulty) {
      case "easy":
        return appreciationWords.slice(0, 8)
      case "medium":
        return appreciationWords.slice(0, 12)
      case "hard":
        return appreciationWords.slice(0, 16)
      default:
        return appreciationWords.slice(0, 12)
    }
  }

  const generateGrid = () => {
    // Initialize empty grid
    const newGrid: GridCell[][] = Array(gridSize)
      .fill(null)
      .map(() =>
        Array(gridSize)
          .fill(null)
          .map(() => ({
            letter: "",
            isFound: false,
            isHighlighted: false,
          })),
      )

    const wordsToPlace = getWordsForDifficulty()
    const placedWords: Word[] = []

    // Place words in grid
    wordsToPlace.forEach((word, index) => {
      let placed = false
      let attempts = 0

      while (!placed && attempts < 100) {
        const direction = ["horizontal", "vertical", "diagonal"][Math.floor(Math.random() * 3)] as
          | "horizontal"
          | "vertical"
          | "diagonal"
        const startRow = Math.floor(Math.random() * gridSize)
        const startCol = Math.floor(Math.random() * gridSize)

        if (canPlaceWord(newGrid, word, startRow, startCol, direction)) {
          placeWord(newGrid, word, startRow, startCol, direction, index)
          placedWords.push({
            id: index,
            word,
            found: false,
            direction,
            startRow,
            startCol,
          })
          placed = true
        }
        attempts++
      }
    })

    // Fill empty cells with random letters
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        if (newGrid[row][col].letter === "") {
          newGrid[row][col].letter = String.fromCharCode(65 + Math.floor(Math.random() * 26))
        }
      }
    }

    setGrid(newGrid)
    setWords(placedWords)
    setFoundWords([])
    setIsComplete(false)
    setShowReward(false)
  }

  const canPlaceWord = (grid: GridCell[][], word: string, startRow: number, startCol: number, direction: string) => {
    const rowDelta = direction === "vertical" ? 1 : direction === "diagonal" ? 1 : 0
    const colDelta = direction === "horizontal" ? 1 : direction === "diagonal" ? 1 : 0

    for (let i = 0; i < word.length; i++) {
      const row = startRow + i * rowDelta
      const col = startCol + i * colDelta

      if (row >= gridSize || col >= gridSize || row < 0 || col < 0) {
        return false
      }

      if (grid[row][col].letter !== "" && grid[row][col].letter !== word[i]) {
        return false
      }
    }

    return true
  }

  const placeWord = (
    grid: GridCell[][],
    word: string,
    startRow: number,
    startCol: number,
    direction: string,
    wordId: number,
  ) => {
    const rowDelta = direction === "vertical" ? 1 : direction === "diagonal" ? 1 : 0
    const colDelta = direction === "horizontal" ? 1 : direction === "diagonal" ? 1 : 0

    for (let i = 0; i < word.length; i++) {
      const row = startRow + i * rowDelta
      const col = startCol + i * colDelta
      grid[row][col].letter = word[i]
      grid[row][col].wordId = wordId
    }
  }

  useEffect(() => {
    generateGrid()
  }, [difficulty])

  const handleMouseDown = (row: number, col: number) => {
    setIsSelecting(true)
    setSelectionStart({ row, col })
    setSelectionEnd({ row, col })
  }

  const handleMouseEnter = (row: number, col: number) => {
    if (isSelecting) {
      setSelectionEnd({ row, col })
    }
  }

  const handleMouseUp = () => {
    if (selectionStart && selectionEnd) {
      checkForWord()
    }
    setIsSelecting(false)
    setSelectionStart(null)
    setSelectionEnd(null)
  }

  const checkForWord = () => {
    if (!selectionStart || !selectionEnd) return

    const selectedCells = getSelectedCells()
    const selectedWord = selectedCells.map((cell) => grid[cell.row][cell.col].letter).join("")
    const reverseWord = selectedWord.split("").reverse().join("")

    const foundWord = words.find((word) => (word.word === selectedWord || word.word === reverseWord) && !word.found)

    if (foundWord) {
      // Mark word as found
      const newWords = words.map((word) => (word.id === foundWord.id ? { ...word, found: true } : word))
      setWords(newWords)
      setFoundWords([...foundWords, foundWord.word])

      // Mark cells as found
      const newGrid = [...grid]
      selectedCells.forEach((cell) => {
        newGrid[cell.row][cell.col].isFound = true
      })
      setGrid(newGrid)

      // Check if all words found
      if (newWords.every((word) => word.found)) {
        setIsComplete(true)
        setCurrentReward(Math.floor(Math.random() * rewards.length))
        setTimeout(() => {
          setShowReward(true)
          onComplete()
        }, 1000)
      }
    }
  }

  const getSelectedCells = () => {
    if (!selectionStart || !selectionEnd) return []

    const cells = []
    const rowDiff = selectionEnd.row - selectionStart.row
    const colDiff = selectionEnd.col - selectionStart.col
    const steps = Math.max(Math.abs(rowDiff), Math.abs(colDiff))

    if (steps === 0) {
      return [selectionStart]
    }

    const rowStep = rowDiff === 0 ? 0 : rowDiff / steps
    const colStep = colDiff === 0 ? 0 : colDiff / steps

    for (let i = 0; i <= steps; i++) {
      cells.push({
        row: Math.round(selectionStart.row + i * rowStep),
        col: Math.round(selectionStart.col + i * colStep),
      })
    }

    return cells
  }

  const isSelected = (row: number, col: number) => {
    if (!selectionStart || !selectionEnd) return false
    const selectedCells = getSelectedCells()
    return selectedCells.some((cell) => cell.row === row && cell.col === col)
  }

  const getHint = () => {
    // Find the first unmatched word
    const unFoundWord = words.find((word) => !word.found)
    if (!unFoundWord) return // All words found

    // Calculate the cells that make up this word
    const wordCells = []
    const rowDelta = unFoundWord.direction === "vertical" ? 1 : unFoundWord.direction === "diagonal" ? 1 : 0
    const colDelta = unFoundWord.direction === "horizontal" ? 1 : unFoundWord.direction === "diagonal" ? 1 : 0

    for (let i = 0; i < unFoundWord.word.length; i++) {
      const row = unFoundWord.startRow + i * rowDelta
      const col = unFoundWord.startCol + i * colDelta
      wordCells.push({ row, col })
    }

    // Highlight the word briefly
    const newGrid = [...grid]
    wordCells.forEach(({ row, col }) => {
      if (row >= 0 && row < gridSize && col >= 0 && col < gridSize) {
        newGrid[row][col].isHighlighted = true
      }
    })
    setGrid(newGrid)

    // Auto-select the word after highlighting
    setTimeout(() => {
      // Simulate the selection by setting selection start and end
      setSelectionStart(wordCells[0])
      setSelectionEnd(wordCells[wordCells.length - 1])

      // Mark the word as found
      const newWords = words.map((word) => (word.id === unFoundWord.id ? { ...word, found: true } : word))
      setWords(newWords)
      setFoundWords((prev) => [...prev, unFoundWord.word])

      // Mark cells as found in the grid
      const solvedGrid = [...newGrid]
      wordCells.forEach(({ row, col }) => {
        if (row >= 0 && row < gridSize && col >= 0 && col < gridSize) {
          solvedGrid[row][col].isFound = true
          solvedGrid[row][col].isHighlighted = false // Remove highlight
        }
      })
      setGrid(solvedGrid)

      // Reset selection
      setSelectionStart(null)
      setSelectionEnd(null)

      // Check if all words found
      if (newWords.every((word) => word.found)) {
        setIsComplete(true)
        setCurrentReward(Math.floor(Math.random() * rewards.length))
        setTimeout(() => {
          setShowReward(true)
          onComplete()
        }, 1000)
      }
    }, 1500) // Wait for highlight to show, then auto-solve
  }

  const solveAll = () => {
    const unfoundWords = words.filter((word) => !word.found)

    if (unfoundWords.length === 0) return

    let currentIndex = 0

    const solveNextWord = () => {
      // Get current state of words to find the next unfound word
      setWords((currentWords) => {
        const stillUnfound = currentWords.filter((word) => !word.found)

        if (stillUnfound.length === 0 || currentIndex >= unfoundWords.length) {
          return currentWords
        }

        const wordToSolve = stillUnfound[0] // Always take the first unfound word

        // Calculate the cells that make up this word
        const wordCells = []
        const rowDelta = wordToSolve.direction === "vertical" ? 1 : wordToSolve.direction === "diagonal" ? 1 : 0
        const colDelta = wordToSolve.direction === "horizontal" ? 1 : wordToSolve.direction === "diagonal" ? 1 : 0

        for (let i = 0; i < wordToSolve.word.length; i++) {
          const row = wordToSolve.startRow + i * rowDelta
          const col = wordToSolve.startCol + i * colDelta
          wordCells.push({ row, col })
        }

        // Highlight the word briefly
        setGrid((currentGrid) => {
          const newGrid = [...currentGrid]
          wordCells.forEach(({ row, col }) => {
            if (row >= 0 && row < gridSize && col >= 0 && col < gridSize) {
              newGrid[row][col].isHighlighted = true
            }
          })
          return newGrid
        })

        // Auto-solve after highlighting
        setTimeout(() => {
          // Mark the word as found
          const updatedWords = currentWords.map((word) =>
            word.id === wordToSolve.id ? { ...word, found: true } : word,
          )
          setWords(updatedWords)
          setFoundWords((prev) => [...prev, wordToSolve.word])

          // Mark cells as found in the grid
          setGrid((currentGrid) => {
            const solvedGrid = [...currentGrid]
            wordCells.forEach(({ row, col }) => {
              if (row >= 0 && row < gridSize && col >= 0 && col < gridSize) {
                solvedGrid[row][col].isFound = true
                solvedGrid[row][col].isHighlighted = false
              }
            })
            return solvedGrid
          })

          // Check if all words found
          if (updatedWords.every((word) => word.found)) {
            setIsComplete(true)
            setCurrentReward(Math.floor(Math.random() * rewards.length))
            setTimeout(() => {
              setShowReward(true)
              onComplete()
            }, 1000)
          } else {
            // Continue with next word
            currentIndex++
            setTimeout(solveNextWord, 500) // Shorter delay between words
          }
        }, 1000) // Shorter highlight time

        return currentWords
      })
    }

    // Start solving
    solveNextWord()
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Card className="bg-white/30 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl overflow-hidden">
        <CardHeader className="text-center bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-rose-500/10 backdrop-blur-sm">
          <CardTitle className="text-4xl font-bold text-purple-900 flex items-center justify-center gap-3 mb-6">
            <Sparkles className="text-purple-700 drop-shadow-sm" />
            Words of Appreciation
          </CardTitle>
          <div className="flex justify-center gap-4">
            <Badge variant="outline" className="bg-white/20 backdrop-blur-sm px-4 py-2">
              Difficulty: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </Badge>
            <Badge variant="outline" className="bg-white/20 backdrop-blur-sm px-4 py-2">
              Found: {foundWords.length}/{getWordsForDifficulty().length}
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
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                    : "bg-white/20 backdrop-blur-sm border-white/30"
                }`}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)} (
                {level === "easy" ? "8" : level === "medium" ? "12" : "16"} words)
              </Button>
            ))}
          </div>

          <div className="text-center mb-8">
            <p className="text-lg text-purple-900/80 mb-4">Find all the beautiful words that describe you! ✨</p>
            <p className="text-sm text-purple-800/70">
              Click and drag to select words horizontally, vertically, or diagonally
            </p>
          </div>

          <div className="flex gap-8 justify-center">
            {/* Word Grid */}
            <div className="flex-1 max-w-md">
              <div
                className="grid gap-1 p-4 bg-white/20 backdrop-blur-sm rounded-2xl shadow-inner border border-white/30 select-none"
                style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
                onMouseLeave={() => {
                  setIsSelecting(false)
                  setSelectionStart(null)
                  setSelectionEnd(null)
                }}
              >
                {grid.map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <motion.div
                      key={`${rowIndex}-${colIndex}`}
                      className={`
                        w-6 h-6 flex items-center justify-center text-xs font-bold rounded cursor-pointer
                        ${
                          cell.isFound
                            ? "bg-gradient-to-br from-green-400 to-emerald-500 text-white"
                            : cell.isHighlighted
                              ? "bg-gradient-to-br from-yellow-400 to-orange-500 text-white"
                              : isSelected(rowIndex, colIndex)
                                ? "bg-gradient-to-br from-pink-400 to-purple-500 text-white"
                                : "bg-white/40 text-purple-900 hover:bg-white/60"
                        }
                        transition-all duration-200
                      `}
                      onMouseDown={() => handleMouseDown(rowIndex, colIndex)}
                      onMouseEnter={() => handleMouseEnter(rowIndex, colIndex)}
                      onMouseUp={handleMouseUp}
                      whileHover={{ scale: 1.1 }}
                    >
                      {cell.letter}
                    </motion.div>
                  )),
                )}
              </div>
            </div>

            {/* Words List */}
            <div className="flex-1 max-w-xs">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                <h3 className="text-lg font-bold text-purple-900 mb-4 text-center">Find These Words:</h3>
                <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto">
                  {getWordsForDifficulty().map((word, index) => (
                    <motion.div
                      key={word}
                      className={`
                        px-3 py-2 rounded-lg text-sm font-medium text-center
                        ${
                          foundWords.includes(word)
                            ? "bg-gradient-to-r from-green-400 to-emerald-500 text-white line-through"
                            : "bg-white/30 text-purple-900"
                        }
                      `}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {word}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-8 mb-8">
            <Button
              variant="outline"
              onClick={generateGrid}
              className="bg-white/20 backdrop-blur-sm border-white/30 text-purple-800 hover:bg-white/30 px-6 py-3 rounded-xl"
            >
              <RotateCcw size={16} className="mr-2" />
              New Grid
            </Button>
            <Button
              variant="outline"
              onClick={getHint}
              className="bg-white/20 backdrop-blur-sm border-white/30 text-purple-800 hover:bg-white/30 px-6 py-3 rounded-xl"
            >
              <Lightbulb size={16} className="mr-2" />
              Next Word
            </Button>
            <Button
              variant="outline"
              onClick={solveAll}
              disabled={foundWords.length === getWordsForDifficulty().length}
              className="bg-white/20 backdrop-blur-sm border-white/30 text-purple-800 hover:bg-white/30 px-6 py-3 rounded-xl"
            >
              <Trophy size={16} className="mr-2" />
              Solve All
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
                <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 rounded-3xl p-10 text-white shadow-2xl">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="inline-block mb-6"
                  >
                    <Trophy size={56} className="drop-shadow-lg" />
                  </motion.div>
                  <h3 className="text-3xl font-bold mb-4">All Words Found! ✨</h3>
                  <p className="text-xl font-light">Preparing your heartfelt reward...</p>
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
                      className="bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg"
                    >
                      You're so kind! 💖
                    </Button>
                    <Button
                      variant="outline"
                      onClick={generateGrid}
                      className="bg-white/20 backdrop-blur-sm border-white/30 text-purple-800 hover:bg-white/30 px-8 py-4 text-lg font-semibold rounded-2xl"
                    >
                      New Words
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
