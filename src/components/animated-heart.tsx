"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"

interface AnimatedHeartProps {
  size?: "sm" | "md" | "lg"
  color?: "pink" | "purple" | "blue" | "yellow" | "rose"
  delay?: number
}

export default function AnimatedHeart({ size = "md", color = "pink", delay = 0 }: AnimatedHeartProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  }

  const colorClasses = {
    pink: "text-pink-400",
    purple: "text-purple-400",
    blue: "text-blue-400",
    yellow: "text-yellow-400",
    rose: "text-rose-400",
  }

  return (
    <motion.div
      className={`${sizeClasses[size]} ${colorClasses[color]} relative`}
      initial={{ scale: 0, rotate: 0 }}
      animate={{
        scale: [0, 1.2, 1],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        repeatDelay: 2,
        ease: "easeInOut",
      }}
    >
      <Heart className="w-full h-full" fill="currentColor" />
    </motion.div>
  )
}
