'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Github, Linkedin, Mail, Download } from 'lucide-react'
import { FloatingIcons } from '@/components/animations/floating-icons'
import { GradientOrbs } from '@/components/animations/gradient-orbs'
import { MagneticButton } from '@/components/animations/magnetic-button'
import { Reveal } from '@/components/animations/reveal'

export function Hero() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springX = useSpring(mouseX, { stiffness: 300, damping: 50 })
  const springY = useSpring(mouseY, { stiffness: 300, damping: 50 })
  
  const rotateX = useTransform(springY, [-300, 300], [5, -5])
  const rotateY = useTransform(springX, [-300, 300], [-5, 5])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      
      mouseX.set((clientX - innerWidth / 2) * 0.1)
      mouseY.set((clientY - innerHeight / 2) * 0.1)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const socialLinks = [
    { 
      Icon: Github, 
      href: 'https://github.com/Moizkh3', 
      label: 'GitHub',
      color: 'hover:text-gray-600'
    },
    { 
      Icon: Linkedin, 
      href: 'https://www.linkedin.com/in/moiz-habibullah-52334b276/', 
      label: 'LinkedIn',
      color: 'hover:text-blue-600'
    },
    { 
      Icon: Mail, 
      href: 'mailto:khatrimoiz86@gmail.com', 
      label: 'Email',
      color: 'hover:text-green-600'
    }
  ]

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background Effects */}
      <GradientOrbs />
      <FloatingIcons />
      
      {/* Glass morphism background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-purple-50/50 dark:from-blue-950/20 dark:via-transparent dark:to-purple-950/20" />
      
      <div className="container mx-auto px-4 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            style={{ rotateX, rotateY }}
            className="text-center lg:text-left space-y-8"
          >
            <Reveal direction="up" delay={0.2}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block mb-2">Hi, I'm</span>
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                  Moiz Khatri
                </span>
              </h1>
            </Reveal>
            
            <Reveal direction="up" delay={0.4}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
                A passionate <span className="text-primary font-semibold">full-stack developer</span> crafting 
                beautiful and functional web experiences with modern technologies.
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.6}>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <MagneticButton>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-6 text-lg font-semibold"
                    asChild
                  >
                    <a 
                      href="https://customer-assets.emergentagent.com/job_portfolix/artifacts/59hxlok4_Moiz%20khatri%20CV%20%28ATS%29.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center"
                    >
                      <Download className="mr-2 h-5 w-5" />
                      Download CV
                    </a>
                  </Button>
                </MagneticButton>
                
                <MagneticButton>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-primary/20 hover:border-primary hover:bg-primary/10 backdrop-blur-sm px-8 py-6 text-lg font-semibold"
                    onClick={() => {
                      const element = document.getElementById('contact')
                      element?.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    Let's Talk
                  </Button>
                </MagneticButton>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.8}>
              <div className="flex justify-center lg:justify-start space-x-6">
                {socialLinks.map(({ Icon, href, label, color }) => (
                  <MagneticButton key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-muted-foreground transition-colors duration-300 ${color}`}
                      aria-label={label}
                    >
                      <Icon size={28} />
                    </a>
                  </MagneticButton>
                ))}
              </div>
            </Reveal>
          </motion.div>

          {/* Profile Image */}
          <Reveal direction="scale" delay={0.4}>
            <motion.div
              className="relative mx-auto w-80 h-80 lg:w-96 lg:h-96"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {/* Glow effects */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 opacity-20 blur-2xl animate-pulse" />
              <div className="absolute inset-2 rounded-full bg-gradient-to-r from-cyan-500 via-purple-600 to-blue-600 opacity-30 blur-xl animate-pulse" style={{ animationDelay: '1s' }} />
              
              {/* Image container */}
              <div className="relative z-10 w-full h-full rounded-full p-1 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 shadow-2xl">
                <div className="w-full h-full rounded-full p-2 bg-background">
                  <img
                    src="https://images.unsplash.com/photo-1593720219128-218edc93bdc0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MHx8fGJsdWV8MTc1NzEwNTA1N3ww&ixlib=rb-4.1.0&q=85"
                    alt="Moiz Khatri - Full Stack Developer"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                animate={{ 
                  y: [-10, 10, -10],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                animate={{ 
                  y: [10, -10, 10],
                  rotate: [360, 180, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}