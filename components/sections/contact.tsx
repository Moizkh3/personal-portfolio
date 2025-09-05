'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MessageSquare, Send, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/animations/reveal'
import { MagneticButton } from '@/components/animations/magnetic-button'
import { GradientOrbs } from '@/components/animations/gradient-orbs'

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "khatrimoiz86@gmail.com",
    href: "mailto:khatrimoiz86@gmail.com",
    color: "from-red-500 to-pink-500"
  },
  {
    icon: Github,
    label: "GitHub", 
    value: "@Moizkh3",
    href: "https://github.com/Moizkh3",
    color: "from-gray-700 to-gray-900"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Moiz Habibullah", 
    href: "https://www.linkedin.com/in/moiz-habibullah-52334b276/",
    color: "from-blue-600 to-blue-800"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pakistan",
    href: "#",
    color: "from-green-500 to-emerald-600"
  }
]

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

export function Contact() {
  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <GradientOrbs />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-purple-950/10 to-cyan-950/20" />
      
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.3, 1, 0.3],
              scale: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <Reveal direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Let's <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">Connect</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to bring your ideas to life? I'm always excited to work on new projects and collaborate with amazing people. 
              Let's create something incredible together!
            </p>
          </div>
        </Reveal>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Contact Information */}
            <Reveal direction="left">
              <div className="space-y-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl blur-xl" />
                  <div className="relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <MessageSquare className="w-6 h-6 mr-3 text-primary" />
                      Get In Touch
                    </h3>
                    
                    <div className="space-y-6">
                      {contactInfo.map((contact, index) => {
                        const Icon = contact.icon
                        return (
                          <motion.div
                            key={index}
                            whileHover={{ x: 5 }}
                            className="flex items-center group"
                          >
                            <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${contact.color} flex items-center justify-center mr-4 group-hover:scale-110 transition-transform`}>
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <p className="font-medium">{contact.label}</p>
                              <a 
                                href={contact.href}
                                target={contact.href.startsWith('http') ? '_blank' : undefined}
                                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="text-muted-foreground hover:text-primary transition-colors"
                              >
                                {contact.value}
                              </a>
                            </div>
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="text-center lg:text-left">
                  <h4 className="text-lg font-semibold mb-4">Follow Me</h4>
                  <div className="flex justify-center lg:justify-start space-x-6">
                    {socialLinks.map((social, index) => {
                      const Icon = social.icon
                      return (
                        <MagneticButton key={index}>
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-muted-foreground transition-colors duration-300 ${social.color}`}
                            aria-label={social.label}
                          >
                            <Icon size={28} />
                          </a>
                        </MagneticButton>
                      )
                    })}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* CTA Section */}
            <Reveal direction="right">
              <div className="text-center lg:text-left space-y-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-cyan-600/10 rounded-2xl blur-xl" />
                  <div className="relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8">
                    <h3 className="text-3xl font-bold mb-6">
                      Ready to Start a Project?
                    </h3>
                    <p className="text-muted-foreground mb-8 leading-relaxed">
                      I'm currently available for freelance work and full-time opportunities. 
                      Whether you have a project in mind or just want to chat about technology, 
                      I'd love to hear from you!
                    </p>
                    
                    <div className="space-y-4">
                      <MagneticButton>
                        <Button
                          size="lg"
                          className="w-full lg:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-6 text-lg font-semibold"
                          asChild
                        >
                          <a href="mailto:khatrimoiz86@gmail.com" className="flex items-center justify-center">
                            <Send className="mr-2 h-5 w-5" />
                            Send Email
                          </a>
                        </Button>
                      </MagneticButton>
                      
                      <MagneticButton>
                        <Button
                          size="lg"
                          variant="outline"
                          className="w-full lg:w-auto border-2 border-primary/20 hover:border-primary hover:bg-primary/10 backdrop-blur-sm px-8 py-6 text-lg font-semibold"
                          asChild
                        >
                          <a 
                            href="https://www.linkedin.com/in/moiz-habibullah-52334b276/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-center"
                          >
                            <Linkedin className="mr-2 h-5 w-5" />
                            Connect on LinkedIn
                          </a>
                        </Button>
                      </MagneticButton>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-card/30 backdrop-blur-sm border border-border/30 rounded-lg">
                    <div className="text-2xl font-bold text-primary">12+</div>
                    <div className="text-sm text-muted-foreground">Projects Completed</div>
                  </div>
                  <div className="text-center p-4 bg-card/30 backdrop-blur-sm border border-border/30 rounded-lg">
                    <div className="text-2xl font-bold text-primary">3+</div>
                    <div className="text-sm text-muted-foreground">Years Learning</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}