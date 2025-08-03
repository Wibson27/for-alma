"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Star, Calendar, MapPin, Smile } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import FloatingHearts from "@/components/floating-hearts"
import BeatingHeartsBackground from "@/components/beating-hearts-background"

export default function MemoriesPage() {
  const [selectedMemory, setSelectedMemory] = useState<number | null>(null)

  const memories = [
    {
      id: 1,
      title: "First Meeting",
      date: "The Beginning",
      location: "Where It All Started",
      description: "The moment that started this incredible journey of friendship and admiration.",
      fullStory:
        "Sometimes the most meaningful connections happen when you least expect them. That first conversation revealed the amazing person you are - intelligent, kind, and genuinely inspiring.",
      icon: Heart,
      color: "from-pink-400 via-rose-400 to-purple-500",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 2,
      title: "Academic Excellence",
      date: "Throughout The Years",
      location: "School & Beyond",
      description: "Witnessing your dedication to learning and achieving your goals.",
      fullStory:
        "Your commitment to excellence is truly inspiring. From late-night study sessions to celebrating your victories, every step of your academic journey showcases your determination and brilliance.",
      icon: Star,
      color: "from-purple-400 via-pink-400 to-indigo-500",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 3,
      title: "Moments of Joy",
      date: "Every Day",
      location: "Everywhere",
      description: "All the times your smile and laughter brightened the day.",
      fullStory:
        "Your joy is contagious. Whether it's a spontaneous laugh, a moment of triumph, or just your positive energy, you have this incredible ability to make everything better just by being yourself.",
      icon: Smile,
      color: "from-pink-400 via-purple-400 to-rose-500",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 4,
      title: "Overcoming Challenges",
      date: "Times of Growth",
      location: "Life's Journey",
      description: "Watching you face difficulties with grace and emerge stronger.",
      fullStory:
        "Your resilience is remarkable. Every challenge you've faced, you've met with courage and determination. You don't just overcome obstacles - you grow from them and inspire others to do the same.",
      icon: Star,
      color: "from-purple-400 via-pink-400 to-indigo-500",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 5,
      title: "Shared Interests",
      date: "Ongoing",
      location: "Common Ground",
      description: "Discovering all the things that connect us and make conversations flow.",
      fullStory:
        "Finding someone who shares your interests and passions is rare. Our conversations about technology, life, and dreams have been some of the most meaningful and enjoyable moments.",
      icon: Heart,
      color: "from-pink-500 via-purple-500 to-rose-500",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: 6,
      title: "Future Dreams",
      date: "Always",
      location: "The Horizon",
      description: "Believing in all the amazing things you'll accomplish.",
      fullStory:
        "Your dreams and ambitions are as inspiring as your achievements. Knowing someone with such clear vision and the determination to make it happen gives hope and motivation to everyone around you.",
      icon: Star,
      color: "from-purple-500 via-pink-500 to-indigo-500",
      image: "/placeholder.svg?height=300&width=400",
    },
  ]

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
                { href: "/games", label: "Games" },
                { href: "/gallery", label: "Gallery" },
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
                Memory Lane
              </span>
            </h1>
            <p className="text-xl text-purple-900/80 max-w-3xl mx-auto font-light">
              A journey through moments that showcase your incredible spirit and the joy you bring to the world
            </p>
          </motion.div>

          {/* Memory Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-pink-400 via-purple-400 to-indigo-400 h-full rounded-full shadow-lg" />

            {memories.map((memory, index) => (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className={`relative flex items-center mb-20 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                {/* Timeline Dot */}
                <motion.div
                  className={`absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-r ${memory.color} border-4 border-white shadow-xl z-10 backdrop-blur-sm`}
                  whileHover={{ scale: 1.3 }}
                />

                {/* Memory Card */}
                <div className={`w-5/12 ${index % 2 === 0 ? "pr-12" : "pl-12"}`}>
                  <motion.div
                    whileHover={{ scale: 1.03, y: -8 }}
                    onClick={() => setSelectedMemory(memory.id)}
                    className="cursor-pointer"
                  >
                    <Card className="bg-white/40 backdrop-blur-xl border border-white/30 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden rounded-3xl group">
                      <div className="relative h-56">
                        <Image
                          src={memory.image || "/placeholder.svg"}
                          alt={memory.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t ${memory.color} opacity-30`} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                        <motion.div
                          className={`absolute top-4 right-4 w-14 h-14 rounded-full bg-gradient-to-r ${memory.color} flex items-center justify-center shadow-xl backdrop-blur-sm`}
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.8 }}
                        >
                          <memory.icon className="text-white drop-shadow-lg" size={24} />
                        </motion.div>
                      </div>
                      <CardContent className="p-8">
                        <div className="flex items-center gap-2 text-sm text-purple-700/80 mb-3">
                          <Calendar size={14} />
                          <span>{memory.date}</span>
                          <MapPin size={14} className="ml-2" />
                          <span>{memory.location}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-purple-900 mb-4 leading-tight">{memory.title}</h3>
                        <p className="text-purple-800/80 leading-relaxed mb-6">{memory.description}</p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="bg-white/30 backdrop-blur-sm border-white/40 text-purple-900 hover:bg-white/40 px-4 py-2 rounded-xl"
                          onClick={() => setSelectedMemory(memory.id)}
                        >
                          Read More
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Memory Detail Modal */}
          <AnimatePresence>
            {selectedMemory && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={() => setSelectedMemory(null)}
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="bg-white/50 backdrop-blur-xl rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl border border-white/30"
                  onClick={(e) => e.stopPropagation()}
                >
                  {(() => {
                    const memory = memories.find((m) => m.id === selectedMemory)
                    if (!memory) return null

                    return (
                      <div>
                        <div className="relative h-72">
                          <Image
                            src={memory.image || "/placeholder.svg"}
                            alt={memory.title}
                            fill
                            className="object-cover rounded-t-3xl"
                          />
                          <div
                            className={`absolute inset-0 bg-gradient-to-t ${memory.color} opacity-40 rounded-t-3xl`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-t-3xl" />
                          <Button
                            variant="outline"
                            size="sm"
                            className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm border-white/50 hover:bg-white/90"
                            onClick={() => setSelectedMemory(null)}
                          >
                            ✕
                          </Button>
                        </div>
                        <div className="p-10">
                          <div className="flex items-center gap-2 text-sm text-purple-700/80 mb-6">
                            <Calendar size={14} />
                            <span>{memory.date}</span>
                            <MapPin size={14} className="ml-2" />
                            <span>{memory.location}</span>
                          </div>
                          <h2 className="text-4xl font-bold text-purple-900 mb-8 leading-tight">{memory.title}</h2>
                          <p className="text-purple-900/90 leading-relaxed text-lg mb-8">{memory.fullStory}</p>
                          <div className="flex justify-center">
                            <motion.div
                              className={`w-20 h-20 rounded-full bg-gradient-to-r ${memory.color} flex items-center justify-center shadow-xl`}
                              animate={{ rotate: 360 }}
                              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                            >
                              <memory.icon className="text-white drop-shadow-lg" size={28} />
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    )
                  })()}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Final Message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-center mt-24"
          >
            <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-rose-600 rounded-3xl p-16 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
              <div className="relative z-10">
                <Heart className="mx-auto mb-6 drop-shadow-lg" size={56} />
                <h3 className="text-4xl font-bold mb-6 drop-shadow-lg">Thank You for Being Amazing! 💜</h3>
                <p className="text-xl mb-10 opacity-95 font-light leading-relaxed max-w-2xl mx-auto">
                  Every memory, every moment, every achievement - they all tell the story of someone truly special.
                  <br />
                  Here's to many more incredible memories ahead!
                </p>
                <Link href="/">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/30 backdrop-blur-md text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/40"
                  >
                    Back to Home 🏠
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
