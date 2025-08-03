"use client"

import { motion } from "framer-motion"

interface AnimatedFlowerProps {
  size?: "sm" | "md" | "lg"
  color?: "pink" | "purple" | "blue" | "yellow" | "rose"
  delay?: number
}

export default function AnimatedFlower({ size = "md", color = "pink", delay = 0 }: AnimatedFlowerProps) {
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
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Flower petals */}
        <motion.ellipse
          cx="50"
          cy="30"
          rx="8"
          ry="20"
          fill="currentColor"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8] }}
          transition={{ duration: 2, delay: delay + 0.5 }}
        />
        <motion.ellipse
          cx="70"
          cy="40"
          rx="8"
          ry="20"
          fill="currentColor"
          transform="rotate(45 50 50)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8] }}
          transition={{ duration: 2, delay: delay + 0.7 }}
        />
        <motion.ellipse
          cx="70"
          cy="60"
          rx="8"
          ry="20"
          fill="currentColor"
          transform="rotate(90 50 50)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8] }}
          transition={{ duration: 2, delay: delay + 0.9 }}
        />
        <motion.ellipse
          cx="70"
          cy="40"
          rx="8"
          ry="20"
          fill="currentColor"
          transform="rotate(135 50 50)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8] }}
          transition={{ duration: 2, delay: delay + 1.1 }}
        />
        <motion.ellipse
          cx="50"
          cy="70"
          rx="8"
          ry="20"
          fill="currentColor"
          transform="rotate(180 50 50)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8] }}
          transition={{ duration: 2, delay: delay + 1.3 }}
        />
        <motion.ellipse
          cx="30"
          cy="60"
          rx="8"
          ry="20"
          fill="currentColor"
          transform="rotate(225 50 50)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8] }}
          transition={{ duration: 2, delay: delay + 1.5 }}
        />
        <motion.ellipse
          cx="30"
          cy="40"
          rx="8"
          ry="20"
          fill="currentColor"
          transform="rotate(270 50 50)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8] }}
          transition={{ duration: 2, delay: delay + 1.7 }}
        />
        <motion.ellipse
          cx="30"
          cy="40"
          rx="8"
          ry="20"
          fill="currentColor"
          transform="rotate(315 50 50)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8] }}
          transition={{ duration: 2, delay: delay + 1.9 }}
        />

        {/* Flower center */}
        <motion.circle
          cx="50"
          cy="50"
          r="6"
          fill="currentColor"
          className="opacity-90"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.3, 1] }}
          transition={{ duration: 1, delay: delay + 2 }}
        />
      </svg>
    </motion.div>
  )
}
