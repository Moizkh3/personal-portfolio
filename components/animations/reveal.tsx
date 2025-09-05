'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { animationConstants } from '@/lib/utils'

interface RevealProps {
  children: ReactNode
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale'
  delay?: number
  duration?: number
  className?: string
}

export function Reveal({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = animationConstants.duration.normal,
  className 
}: RevealProps) {
  const variants = {
    up: animationConstants.fadeUp,
    down: { 
      initial: { opacity: 0, y: -30 }, 
      animate: { opacity: 1, y: 0 } 
    },
    left: animationConstants.slideInLeft,
    right: animationConstants.slideInRight,
    scale: animationConstants.scaleIn
  }

  return (
    <motion.div
      className={className}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-100px" }}
      variants={variants[direction]}
      transition={{
        duration,
        delay,
        ease: animationConstants.ease.easeOut
      }}
    >
      {children}
    </motion.div>
  )
}

interface StaggerContainerProps {
  children: ReactNode
  staggerDelay?: number
  className?: string
}

export function StaggerContainer({ 
  children, 
  staggerDelay = animationConstants.stagger.children,
  className 
}: StaggerContainerProps) {
  return (
    <motion.div
      className={className}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        initial: {},
        animate: {
          transition: {
            staggerChildren: staggerDelay
          }
        }
      }}
    >
      {children}
    </motion.div>
  )
}