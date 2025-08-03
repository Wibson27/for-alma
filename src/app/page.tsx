"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Crown, Trophy, Star, ArrowDown, Gift, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import BeatingHeartsBackground from "@/components/beating-hearts-background"
import AnimatedHeart from "@/components/animated-heart" // Import AnimatedHeart component

// Static Floating Hearts Component for Landing Page - NO ANIMATIONS
function StaticFloatingHearts() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {[...Array(20)].map((_, i) => {
        // Better distribution across the screen
        const startX =
          (i % 5) * (typeof window !== "undefined" ? window.innerWidth / 5 : 200) +
          Math.random() * (typeof window !== "undefined" ? window.innerWidth / 5 : 200)

        // Most hearts right-side up, some can be rotated
        const initialRotation = i < 15 ? Math.random() * 60 - 30 : Math.random() * 360
        const finalRotation = i < 15 ? initialRotation + (Math.random() * 60 - 30) : Math.random() * 360

        // Fixed size - no random scaling
        const heartSize = 60

        return (
          <motion.div
            key={i}
            className="absolute text-pink-500/60"
            initial={{
              x: startX,
              y: (typeof window !== "undefined" ? window.innerHeight : 800) + 50,
              rotate: initialRotation,
            }}
            animate={{
              y: -100,
              x: startX + (Math.random() * 200 - 100),
              rotate: finalRotation,
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              delay: Math.random() * 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
            style={{
              // Force fixed size with CSS to prevent any scaling
              width: `${heartSize}px`,
              height: `${heartSize}px`,
              transform: "scale(1)", // Force scale to 1
            }}
          >
            <Heart size={heartSize} fill="currentColor" style={{ transform: "scale(1)" }} />
          </motion.div>
        )
      })}
    </div>
  )
}

export default function LandingPage() {
  const [showHearts, setShowHearts] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [currentQuote, setCurrentQuote] = useState(0)
  const [isGirlTextGrayed, setIsGirlTextGrayed] = useState(false)

  const inspirationalQuotes = [
    "Your brilliance lights up every room you enter ✨",
    "Independent, brave, and absolutely amazing 💜",
    "A true queen who inspires everyone around her 👑",
    "Your achievements are just the beginning of greatness 🌟",
    "Beautiful inside and out, with a heart of gold 💖",
  ]

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  useEffect(() => {
    setShowHearts(true)
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % inspirationalQuotes.length)
    }, 4000)

    // Set timer to gray out the "Girl" text after scratch line completes
    const grayTimer = setTimeout(() => {
      setIsGirlTextGrayed(true)
    }, 3200) // 2s delay + 1.2s scratch duration = 3.2s

    return () => {
      clearInterval(interval)
      clearTimeout(grayTimer)
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 via-rose-300 to-fuchsia-300 relative overflow-hidden">
      {/* Beating Hearts Background */}
      <BeatingHeartsBackground />

      {/* Static Floating Hearts Background */}
      <StaticFloatingHearts />

      {/* Interactive Cursor Effect */}
      <motion.div
        className="fixed w-8 h-8 bg-gradient-to-r from-pink-400/40 to-purple-400/40 rounded-full pointer-events-none z-50 mix-blend-multiply blur-sm"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-white/20 backdrop-blur-xl border-b border-white/30 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              className="text-2xl font-bold bg-gradient-to-r from-pink-700 via-purple-700 to-indigo-700 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              For Alma ✨
            </motion.div>
            <div className="flex space-x-8">
              {[
                { href: "/games", label: "Games" },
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

      {/* Hero Section */}
      <section className="flex items-center justify-center min-h-screen pt-20 relative">
        <div className="text-center max-w-4xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 relative">
              <span className="bg-gradient-to-r from-pink-800 via-purple-800 via-rose-700 to-indigo-800 bg-clip-text text-transparent drop-shadow-sm">
                Happy Late
              </span>
              <br />
              <span className="bg-gradient-to-r from-pink-800 via-purple-800 via-rose-700 to-indigo-800 bg-clip-text text-transparent drop-shadow-sm">
                National{" "}
              </span>
              <span className="relative inline-block">
                <motion.span className="relative inline-block" initial={{ opacity: 1 }} animate={{ opacity: 1 }}>
                  <span
                    className={`drop-shadow-sm relative z-10 transition-all duration-500 ${
                      isGirlTextGrayed
                        ? "text-gray-500"
                        : "bg-gradient-to-r from-pink-800 via-purple-800 via-rose-700 to-indigo-800 bg-clip-text text-transparent"
                    }`}
                  >
                    Girl
                  </span>
                  <motion.div
                    className="absolute inset-0 h-1 bg-gray-600 top-1/2 transform -translate-y-1/2 z-30"
                    initial={{ width: 0, left: "50%" }}
                    animate={{
                      width: "100%",
                      left: "0%",
                    }}
                    transition={{
                      duration: 1.2,
                      delay: 2,
                      ease: "easeInOut",
                    }}
                  />
                </motion.span>
                <span className="bg-gradient-to-r from-pink-800 via-purple-800 via-rose-700 to-indigo-800 bg-clip-text text-transparent drop-shadow-sm">
                  friend Day
                </span>
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-xl md:text-2xl text-purple-900/90 mb-12 leading-relaxed font-light"
          >
            A celebration of an incredible person who inspires everyone around her
            <br />
            <span className="text-pink-800 font-semibold bg-white/30 px-4 py-1 rounded-full backdrop-blur-sm">
              Independent • Brave • Amazing
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <Link href="/gallery">
              <Button
                size="lg"
                className="bg-gradient-to-r from-pink-600 via-rose-600 to-purple-700 hover:from-pink-700 hover:via-rose-700 hover:to-purple-800 text-white px-10 py-5 text-lg rounded-2xl shadow-2xl hover:shadow-pink-500/25 transition-all duration-500 border-0 backdrop-blur-sm"
              >
                <motion.span whileHover={{ scale: 1.05 }} className="flex items-center gap-3">
                  Discover Alma's Journey
                  <Crown size={22} />
                </motion.span>
              </Button>
            </Link>

            <Link href="/games">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-white/50 bg-white/30 backdrop-blur-md text-purple-900 hover:bg-white/40 px-10 py-5 text-lg rounded-2xl shadow-xl hover:shadow-purple-500/25 transition-all duration-500"
              >
                <motion.span whileHover={{ scale: 1.05 }} className="flex items-center gap-3">
                  Play Games
                  <Trophy size={22} />
                </motion.span>
              </Button>
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="flex flex-col items-center text-purple-800/70"
          >
            <span className="text-sm mb-2 font-light">Scroll to explore more</span>
            <ArrowDown size={20} />
          </motion.div>
        </div>
      </section>

      {/* Inspirational Quotes Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-white/50 via-pink-100/70 to-purple-100/50 backdrop-blur-sm"></div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-purple-800 via-pink-700 to-rose-700 bg-clip-text text-transparent">
                Words of Appreciation
              </span>
            </h2>

            <div className="max-w-4xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuote}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-2xl md:text-4xl text-purple-900/90 font-light italic bg-white/40 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/30"
                >
                  "{inspirationalQuotes[currentQuote]}"
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements Preview */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-200/70 via-pink-100/80 to-rose-200/70"></div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-pink-800 via-purple-700 to-indigo-800 bg-clip-text text-transparent">
                Celebrating Excellence
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Trophy,
                title: "Informatics Expo Winner",
                description: "Showcasing exceptional technical brilliance",
                color: "from-yellow-400 via-orange-400 to-red-500",
                hearts: ["yellow", "rose"],
              },
              {
                icon: Crown,
                title: "Natural Leader",
                description: "Inspiring others with grace and wisdom",
                color: "from-purple-400 via-pink-400 to-rose-500",
                hearts: ["purple", "pink"],
              },
              {
                icon: Star,
                title: "Advanced to Finals",
                description: "Outstanding performance and dedication",
                color: "from-pink-400 via-purple-400 to-indigo-500",
                hearts: ["pink", "purple"],
              },
            ].map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 * index }}
                whileHover={{ y: -15, scale: 1.03 }}
              >
                <Card className="h-full bg-white/50 backdrop-blur-xl border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 relative overflow-hidden rounded-3xl group">
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-purple-100/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Decorative hearts - these are the AnimatedHeart components that should animate */}
                  <div className="absolute top-4 right-4 opacity-60">
                    <AnimatedHeart size="sm" color={achievement.hearts[0] as any} delay={index * 0.5} />
                  </div>
                  <div className="absolute bottom-4 left-4 opacity-60">
                    <AnimatedHeart size="sm" color={achievement.hearts[1] as any} delay={index * 0.5 + 1} />
                  </div>

                  <CardContent className="p-10 text-center relative z-10">
                    <motion.div
                      className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-r ${achievement.color} flex items-center justify-center mb-8 shadow-xl`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.8 }}
                    >
                      <achievement.icon className="text-white drop-shadow-lg" size={36} />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-purple-900 mb-6 leading-tight">{achievement.title}</h3>
                    <p className="text-purple-800/80 text-lg leading-relaxed">{achievement.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Features Preview */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-200/80 via-purple-100/90 to-indigo-200/80"></div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-pink-800 via-purple-700 to-indigo-800 bg-clip-text text-transparent">
                Interactive Experiences
              </span>
            </h2>
            <p className="text-xl text-purple-900/80 max-w-3xl mx-auto font-light">
              Discover games, galleries, and memories crafted especially for you
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Crown,
                title: "Queens Challenge",
                description: "Master the advanced queens puzzle",
                color: "from-purple-500 via-pink-500 to-rose-500",
                href: "/games",
              },
              {
                icon: Palette,
                title: "Art Gallery",
                description: "Visual celebration of achievements",
                color: "from-pink-500 via-purple-500 to-indigo-500",
                href: "/gallery",
              },
              {
                icon: Heart,
                title: "Memory Lane",
                description: "Journey through special moments",
                color: "from-pink-500 via-rose-500 to-purple-500",
                href: "/memories",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.05, y: -8 }}
              >
                <Link href={feature.href}>
                  <Card className="h-full bg-white/40 backdrop-blur-xl border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer rounded-2xl group overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-purple-100/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <CardContent className="p-8 text-center relative z-10">
                      <motion.div
                        className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 shadow-lg`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <feature.icon className="text-white drop-shadow-md" size={28} />
                      </motion.div>
                      <h3 className="text-xl font-bold text-purple-900 mb-4">{feature.title}</h3>
                      <p className="text-purple-800/80 leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-300/70 via-pink-200/80 to-rose-300/70"></div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-rose-600 rounded-3xl p-16 text-white relative overflow-hidden shadow-2xl">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="inline-block mb-8"
              >
                <Gift size={56} className="drop-shadow-lg" />
              </motion.div>

              <h3 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">Ready to Begin This Journey?</h3>
              <p className="text-xl mb-12 opacity-95 max-w-2xl mx-auto leading-relaxed font-light">
                Explore interactive games, beautiful galleries, and heartfelt memories created just for you. Every click
                reveals something special! ✨
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link href="/gallery">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/30 backdrop-blur-md text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/40"
                  >
                    Start Exploring 🚀
                  </motion.button>
                </Link>

                <Link href="/games">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-transparent border-2 border-white/60 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all duration-500 backdrop-blur-sm"
                  >
                    Play Games 🎮
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Floating Achievement Badge */}
      <div className="fixed bottom-10 right-10 z-30">
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 rounded-full p-5 shadow-2xl backdrop-blur-sm"
        >
          <Trophy className="text-white drop-shadow-lg" size={28} />
        </motion.div>
      </div>
    </div>
  )
}
