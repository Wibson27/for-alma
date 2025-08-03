"use client"

import { motion } from "framer-motion"
import { Heart, Star, Trophy, Crown, Sparkles, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import FloatingHearts from "@/components/floating-hearts"
import BeatingHeartsBackground from "@/components/beating-hearts-background"

export default function GalleryPage() {
  const galleryItems = [
    {
      type: "achievement",
      title: "Informatics Expo Winner",
      description: "Celebrating your incredible technical achievement",
      icon: Trophy,
      color: "from-yellow-400 via-orange-400 to-red-500",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      type: "personality",
      title: "Independent Spirit",
      description: "Your strength and self-reliance inspire everyone",
      icon: Crown,
      color: "from-purple-400 via-pink-400 to-rose-500",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      type: "achievement",
      title: "Finals Advancement",
      description: "Your dedication and hard work paying off",
      icon: Award,
      color: "from-pink-400 via-purple-400 to-indigo-500",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      type: "personality",
      title: "Brave Heart",
      description: "Facing challenges with courage and grace",
      icon: Heart,
      color: "from-pink-500 via-rose-500 to-purple-500",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      type: "personality",
      title: "Amazing Soul",
      description: "Bringing joy and light to everyone around you",
      icon: Sparkles,
      color: "from-pink-400 via-purple-400 to-indigo-500",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      type: "achievement",
      title: "Natural Leader",
      description: "Inspiring and guiding others with wisdom",
      icon: Star,
      color: "from-purple-400 via-pink-400 to-rose-500",
      image: "/placeholder.svg?height=300&width=400",
    },
  ]

  const quotes = [
    "Your achievements are a testament to your incredible dedication and talent.",
    "Independence is not about being alone, it's about being strong enough to stand on your own.",
    "Bravery isn't the absence of fear, it's moving forward despite it.",
    "Amazing people like you make the world a brighter place.",
    "True leaders inspire others to discover their own greatness.",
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
              <span className="bg-gradient-to-r from-pink-800 via-purple-700 to-rose-700 bg-clip-text text-transparent drop-shadow-sm">
                Appreciation Gallery
              </span>
            </h1>
            <p className="text-xl text-purple-900/80 max-w-3xl mx-auto font-light">
              A visual celebration of your incredible achievements and amazing qualities
            </p>
          </motion.div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
            {galleryItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ y: -15, scale: 1.03 }}
              >
                <Card className="h-full bg-white/40 backdrop-blur-xl border border-white/30 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden rounded-3xl group">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${item.color} opacity-30`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                    <motion.div
                      className={`absolute top-4 right-4 w-14 h-14 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center shadow-xl backdrop-blur-sm`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.8 }}
                    >
                      <item.icon className="text-white drop-shadow-lg" size={24} />
                    </motion.div>
                  </div>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold text-purple-900 mb-4 leading-tight">{item.title}</h3>
                    <p className="text-purple-800/80 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Inspirational Quotes Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-center mb-16 text-purple-900">Words of Appreciation</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {quotes.map((quote, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/40 backdrop-blur-xl rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/30 group"
                >
                  <div className="text-5xl text-pink-600 mb-6 opacity-60">"</div>
                  <p className="text-purple-900/90 italic leading-relaxed text-lg mb-6">{quote}</p>
                  <div className="flex justify-end">
                    <Heart
                      className="text-pink-600 drop-shadow-sm group-hover:scale-110 transition-transform duration-300"
                      size={24}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-pink-700 via-purple-600 to-indigo-700 rounded-3xl p-16 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
              <div className="relative z-10">
                <Sparkles className="mx-auto mb-6 drop-shadow-lg" size={56} />
                <h3 className="text-4xl font-bold mb-6 drop-shadow-lg">You're Absolutely Amazing! ✨</h3>
                <p className="text-xl mb-10 opacity-95 font-light leading-relaxed max-w-2xl mx-auto">
                  Every achievement, every quality, every moment - they all showcase the incredible person you are.
                </p>
                <Link href="/memories">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/30 backdrop-blur-md text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/40"
                  >
                    Explore Memories 💫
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
