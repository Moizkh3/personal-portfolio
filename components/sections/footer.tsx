'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Heart, Code, Coffee } from 'lucide-react'
import { MagneticButton } from '@/components/animations/magnetic-button'

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/Moizkh3",
    label: "GitHub",
    color: "hover:text-gray-600"
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/moiz-habibullah-52334b276/",
    label: "LinkedIn", 
    color: "hover:text-blue-600"
  },
  {
    icon: Mail,
    href: "mailto:khatrimoiz86@gmail.com",
    label: "Email",
    color: "hover:text-red-500"
  }
]

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
]

export function Footer() {
  const scrollToSection = (href: string) => {
    const id = href.replace('#', '')
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-background via-card/50 to-background">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 py-16">
          
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent mb-2">
                Moiz Khatri
              </h3>
              <p className="text-muted-foreground text-lg">Full Stack Developer</p>
            </div>
            
            <p className="text-muted-foreground leading-relaxed">
              Passionate about creating beautiful, functional web experiences with modern technologies. 
              Always learning, always building.
            </p>
            
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <MagneticButton key={index}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 rounded-full bg-card/50 backdrop-blur-sm border border-border/50 flex items-center justify-center text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 ${social.color}`}
                      aria-label={social.label}
                    >
                      <Icon size={18} />
                    </a>
                  </MagneticButton>
                )
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <nav className="space-y-3">
              {quickLinks.map((link, index) => (
                <MagneticButton key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="block text-muted-foreground hover:text-primary transition-colors duration-200 text-left"
                  >
                    {link.label}
                  </button>
                </MagneticButton>
              ))}
            </nav>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="text-lg font-semibold">Tech Stack</h4>
            <div className="space-y-3">
              <div className="flex items-center text-muted-foreground">
                <Code className="w-4 h-4 mr-2 text-primary" />
                React, Next.js, TypeScript
              </div>
              <div className="flex items-center text-muted-foreground">
                <Code className="w-4 h-4 mr-2 text-primary" />
                Node.js, Python, MongoDB
              </div>
              <div className="flex items-center text-muted-foreground">
                <Code className="w-4 h-4 mr-2 text-primary" />
                Tailwind CSS, Framer Motion
              </div>
            </div>
            
            {/* Status */}
            <div className="space-y-2">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                <span className="text-green-500 font-medium">Available for work</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Coffee className="w-4 h-4 mr-2" />
                <span>Fueled by coffee and curiosity</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="border-t border-border/50 py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center text-muted-foreground">
              <span>© {new Date().getFullYear()} Moiz Khatri. Made with</span>
              <Heart className="w-4 h-4 text-red-500 mx-1 animate-pulse" />
              <span>and lots of</span>
              <Coffee className="w-4 h-4 text-orange-500 ml-1" />
            </div>
            
            <div className="text-muted-foreground text-sm">
              Built with Next.js, Tailwind CSS & Framer Motion
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </footer>
  )
}