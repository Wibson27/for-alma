"use client"

import { motion } from "framer-motion"
import { Trophy, Crown, Star, Award, Zap, Heart } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function AboutPage() {
  const achievements = [
    {
      title: "Informatics Expo Winner",
      description: "Showcased exceptional technical skills and innovation",
      icon: Trophy,
      color: "from-yellow-400 to-orange-500",
      year: "2024",
    },
    {
      title: "Advanced to Finals",
      description: "Demonstrated outstanding performance and dedication",
      icon: Award,
      color: "from-purple-400 to-pink-500",
      year: "2024",
    },
    {
      title: "Natural Leader",
      description: "Inspires and guides others with grace and wisdom",
      icon: Crown,
      color: "from-blue-400 to-indigo-500",
      year: "Always",
    },
  ]

  const traits = [
    {
      trait: "Independent",
      description: "Charts her own path with confidence and determination",
      icon: Zap,
      color: "bg-gradient-to-r from-green-400 to-blue-500",
    },
    {
      trait: "Brave",
      description: "Faces challenges head-on with courage and resilience",
      icon: Star,
      color: "bg-gradient-to-r from-red-400 to-pink-500",
    },
    {
      trait: "Amazing",
      description: "Brings joy and inspiration to everyone around her",
      icon: Heart,
      color: "bg-gradient-to-r from-purple-400 to-pink-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/">
              <motion.div
                className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                For Alma ✨
              </motion.div>
            </Link>
            <div className="flex space-x-6">
              {[
                { href: "/", label: "Home" },
                { href: "/games", label: "Games" },
                { href: "/gallery", label: "Gallery" },
                { href: "/memories", label: "Memories" },
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <motion.span
                    className="text-gray-700 hover:text-pink-600 transition-colors cursor-pointer"
                    whileHover={{ y: -2 }}
                  >
                    {link.label}
                  </motion.span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                About Alma
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A remarkable individual whose achievements and character inspire everyone around her
            </p>
          </motion.div>

          {/* Achievement Timeline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Achievement Showcase</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <Card className="h-full bg-white/70 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <CardHeader className="text-center pb-4">
                      <motion.div
                        className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${achievement.color} flex items-center justify-center mb-4`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <achievement.icon className="text-white" size={28} />
                      </motion.div>
                      <CardTitle className="text-xl font-bold text-gray-800">{achievement.title}</CardTitle>
                      <Badge variant="secondary" className="w-fit mx-auto">
                        {achievement.year}
                      </Badge>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-gray-600">{achievement.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Personality Traits Carousel */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Amazing Qualities</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {traits.map((trait, index) => (
                <motion.div
                  key={trait.trait}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 * index }}
                  whileHover={{ scale: 1.05 }}
                  className="group"
                >
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                    <motion.div
                      className={`w-20 h-20 mx-auto rounded-full ${trait.color} flex items-center justify-center mb-6`}
                      whileHover={{ scale: 1.1, rotate: 10 }}
                    >
                      <trait.icon className="text-white" size={32} />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{trait.trait}</h3>
                    <p className="text-gray-600 leading-relaxed">{trait.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-12 text-white">
              <h3 className="text-3xl font-bold mb-4">Ready for Some Fun?</h3>
              <p className="text-xl mb-8 opacity-90">Test your skills with challenging games designed just for you!</p>
              <Link href="/games">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Play Games 🎮
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
