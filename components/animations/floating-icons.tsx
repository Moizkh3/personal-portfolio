'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { 
  Code2, 
  Braces, 
  Terminal, 
  FileCode, 
  Cpu, 
  Zap,
  GitBranch,
  Database
} from 'lucide-react'

const floatingIcons = [
  { Icon: Code2, delay: 0, duration: 6 },
  { Icon: Braces, delay: 1, duration: 8 },
  { Icon: Terminal, delay: 0.5, duration: 7 },
  { Icon: FileCode, delay: 1.5, duration: 9 },
  { Icon: Cpu, delay: 2, duration: 6.5 },
  { Icon: Zap, delay: 0.8, duration: 7.5 },
  { Icon: GitBranch, delay: 1.2, duration: 8.5 },
  { Icon: Database, delay: 1.8, duration: 6.8 }
]

export function FloatingIcons() {
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
      
      const handleResize = () => {
        setWindowSize({ width: window.innerWidth, height: window.innerHeight })
      }
      
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {floatingIcons.map(({ Icon, delay, duration }, index) => (
        <motion.div
          key={index}
          className="absolute text-primary/20"
          initial={{
            x: Math.random() * windowSize.width,
            y: Math.random() * windowSize.height,
            rotate: 0,
            scale: 0.5
          }}
          animate={{
            x: Math.random() * windowSize.width,
            y: Math.random() * windowSize.height,
            rotate: 360,
            scale: [0.5, 1, 0.5]
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <Icon size={24} />
        </motion.div>
      ))}
    </div>
  )
}