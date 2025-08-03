"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"

export default function BeatingHeartsBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Top Right Heart */}
      <motion.div
        className="absolute -top-20 -right-20 text-pink-400/30"
        animate={{
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <Heart size={120} fill="currentColor" />
      </motion.div>

      {/* Bottom Left Heart */}
      <motion.div
        className="absolute -bottom-20 -left-20 text-purple-400/30"
        animate={{
          rotate: [0, -15, 15, 0],
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        <Heart size={140} fill="currentColor" />
      </motion.div>

      {/* Center Heart */}
      <motion.div
        className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 text-rose-400/25"
        animate={{
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 4,
        }}
      >
        <Heart size={100} fill="currentColor" />
      </motion.div>

      {/* Top Left Heart */}
      <motion.div
        className="absolute top-1/4 left-1/4 text-fuchsia-400/25"
        animate={{
          rotate: [0, 8, -8, 0],
        }}
        transition={{
          duration: 9,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <Heart size={80} fill="currentColor" />
      </motion.div>

      {/* Bottom Right Heart */}
      <motion.div
        className="absolute bottom-1/4 right-1/4 text-violet-400/30"
        animate={{
          rotate: [0, -12, 12, 0],
        }}
        transition={{
          duration: 11,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 3,
        }}
      >
        <Heart size={110} fill="currentColor" />
      </motion.div>
    </div>
  )
}
