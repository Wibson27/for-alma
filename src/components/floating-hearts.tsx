"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"

export default function FloatingHearts() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {[...Array(20)].map((_, i) => {
        // Better distribution across the screen
        const startX =
          (i % 5) * (typeof window !== "undefined" ? window.innerWidth / 5 : 200) +
          Math.random() * (typeof window !== "undefined" ? window.innerWidth / 5 : 200)

        // Most hearts right-side up, some can be rotated
        const initialRotation = i < 15 ? Math.random() * 60 - 30 : Math.random() * 360 // First 15 hearts mostly upright
        const finalRotation = i < 15 ? initialRotation + (Math.random() * 60 - 30) : Math.random() * 360

        return (
          <motion.div
            key={i}
            className="absolute text-pink-500/60"
            initial={{
              x: startX,
              y: (typeof window !== "undefined" ? window.innerHeight : 800) + 50,
              scale: Math.random() * 0.5 + 0.8, // Smaller range for more consistent sizes
              rotate: initialRotation,
            }}
            animate={{
              y: -100,
              x: startX + (Math.random() * 200 - 100), // Less horizontal drift
              rotate: finalRotation,
              // Remove scale animation to prevent beating effect
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              delay: Math.random() * 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            <Heart size={Math.random() * 25 + 30} fill="currentColor" />
          </motion.div>
        )
      })}
    </div>
  )
}
