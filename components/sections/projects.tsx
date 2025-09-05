'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Github, ExternalLink, Code, Zap, X, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal, StaggerContainer } from '@/components/animations/reveal'
import { TiltCard } from '@/components/animations/tilt-card'
import { MagneticButton } from '@/components/animations/magnetic-button'

const projects = [
  {
    title: "Food Delivery App - Tomato",
    description: "A fully functional and responsive front-end Food Delivery App",
    fullDescription: "A modern, responsive food delivery web application built with React and Vite. This project provides a seamless user experience for ordering food online, featuring a clean and intuitive interface.",
    image: "https://images.unsplash.com/photo-1653549893012-b8b4fbe97630?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHx0ZWNoJTIwYWJzdHJhY3R8ZW58MHx8fGJsdWV8MTc1NzEwNTA1MHww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://tomato-by-moizkh3.netlify.app/",
    githubLink: "https://github.com/Moizkh3/Food-Delivery-App",
    tags: ["React", "Vite", "CSS", "Responsive Design"],
    featured: true
  },
  {
    title: "Spotify Clone",
    description: "A modern recreation of the Spotify interface",
    fullDescription: "A sophisticated Spotify clone built with React, featuring a modern user interface that mirrors the popular music streaming platform. The application showcases advanced front-end development skills and attention to detail in UI/UX design.",
    image: "https://images.unsplash.com/photo-1593720219128-218edc93bdc0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MHx8fGJsdWV8MTc1NzEwNTA1N3ww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://moizzkhatrispotifyclone.netlify.app/",
    githubLink: "https://github.com/Moizkh3/Spotify-Clone-with-React-JS",
    tags: ["React", "JavaScript", "Music Player", "UI/UX"],
    featured: true
  },
  {
    title: "Cricket Team Management",
    description: "A comprehensive cricket team management system",
    fullDescription: "A full-featured cricket team management application that helps teams organize players, matches, and statistics. Built with modern web technologies and featuring a responsive design.",
    image: "https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MHx8fGJsdWV8MTc1NzEwNTA1N3ww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://cricket-team-app.netlify.app/",
    githubLink: "https://github.com/Moizkh3/Cricket-App",
    tags: ["JavaScript", "Team Management", "Sports", "Web App"],
    featured: true
  },
  {
    title: "Expense Tracker",
    description: "Personal finance management application",
    fullDescription: "A comprehensive expense tracking application that helps users manage their personal finances. Features include expense categorization, budget planning, and financial reports.",
    image: "https://images.unsplash.com/photo-1653549893012-b8b4fbe97630?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHx0ZWNoJTIwYWJzdHJhY3R8ZW58MHx8fGJsdWV8MTc1NzEwNTA1MHww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://moizkhatri-react-project.netlify.app/",
    githubLink: "https://github.com/Moizkh3/expense-tracker",
    tags: ["React", "Finance", "Tracking"],
    featured: false
  },
  {
    title: "Modern Calculator",
    description: "Modern Calculator with perfect UI",
    fullDescription: "Modern Calculator 🧮 A sleek and responsive calculator with a modern UI, light & dark mode toggle, smooth animations, and emoji-based theme icons. Built with HTML, CSS, and JavaScript",
    image: "https://images.unsplash.com/photo-1593720219128-218edc93bdc0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MHx8fGJsdWV8MTc1NzEwNTA1N3ww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://calculator-by-moizkh3.netlify.app/",
    githubLink: "https://github.com/Moizkh3/Calculator", 
    tags: ["JavaScript", "CSS", "UI Design"],
    featured: false
  },
  {
    title: "Weather App",
    description: "Real-time weather information app",
    fullDescription: "A weather application built with React that provides real-time weather information for any location. Features include current weather conditions, forecasts, and location search.",
    image: "https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MHx8fGJsdWV8MTR1NzEwNTA1N3ww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://weather-app-by-moizkh3.netlify.app/",
    githubLink: "https://github.com/Moizkh3/weather-app",
    tags: ["React", "API Integration", "Weather"],
    featured: false
  },
  {
    title: "Age Calculator",
    description: "Calculate exact age from date of birth",
    fullDescription: "This age calculator app has one data input box, where it display the calendar to pick date of birth. after selecting date of birth click on calculate button then it will display the exact age till today. This age calculator app will display the exact age in years, months and days.",
    image: "https://images.unsplash.com/photo-1653549893012-b8b4fbe97630?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHx0ZWNoJTIwYWJzdHJhY3R8ZW58MHx8fGJsdWV8MTc1NzEwNTA1MHww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://age-calculator-by-moizkh3.netlify.app/",
    githubLink: "https://github.com/Moizkh3/Age-Calculator",
    tags: ["JavaScript", "Date Calculation", "Utility"],
    featured: false
  },
  {
    title: "Name Shuffler App",
    description: "Name Shuffler App with perfect UI",
    fullDescription: "Name Shuffler App – A sleek and responsive web app that randomly shuffles names entered by the user. Featuring a **modern dark UI**, **smooth animations**, and a **glowing shuffle button**, this app ensures a fair and visually appealing experience. Built with **HTML, CSS, and JavaScript**, it's lightweight, fast, and fully responsive! 🎲✨",
    image: "https://images.unsplash.com/photo-1593720219128-218edc93bdc0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MHx8fGJsdWV8MTc1NzEwNTA1N3ww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://shufflerr.netlify.app/",
    githubLink: "https://github.com/Moizkh3/Name-Shuffler",
    tags: ["JavaScript", "CSS", "Animation"],
    featured: false
  },
  {
    title: "Quiz App",
    description: "Interactive quiz application",
    fullDescription: "A javascript quiz app in which we can check our score and update questions as we need.",
    image: "https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MHx8fGJsdWV8MTc1NzEwNTA1N3ww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://quiz-app-by-moizkh3.netlify.app/",
    githubLink: "https://github.com/Moizkh3/Quiz-App",
    tags: ["JavaScript", "Interactive", "Quiz"],
    featured: false
  },
  {
    title: "Random Password Generator",
    description: "Password generation tool",
    fullDescription: "A simple password generator application that creates random, unique passwords based on user input",
    image: "https://images.unsplash.com/photo-1653549893012-b8b4fbe97630?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NGQ2Mzl8MHwxfHNlYXJjaHwyfHx0ZWNoJTIwYWJzdHJhY3R8ZW58MHx8fGJsdWV8MTc1NzEwNTA1MHww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://random-password-generator-by-moizkh3.netlify.app",
    githubLink: "https://github.com/Moizkh3/Random-Password-Generator",
    tags: ["JavaScript", "Security", "Utility"],
    featured: false
  },
  {
    title: "Daily Quote Generator",
    description: "Generate and share inspirational quotes",
    fullDescription: "In this quote generator website I added a button that will generator new quote when clicked on it. and there will be one more button to share this quote on the Twitter.",
    image: "https://images.unsplash.com/photo-1593720219128-218edc93bdc0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MHx8fGJsdWV8MTc1NzEwNTA1N3ww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://qoute-generator-by-moizkh3.netlify.app/",
    githubLink: "https://github.com/Moizkh3/Daily-Quote-Generator",
    tags: ["JavaScript", "API", "Social"],
    featured: false
  },
  {
    title: "Notes App",
    description: "Browser-based note-taking application",
    fullDescription: "In this notes app, I have used Local Storage that will store the notes in your web browser, So that if you close and restart the browser then also it will display your saved notes.",
    image: "https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MHx8fGJsdWV8MTc1NzEwNTA1N3ww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://notes-app-by-moizkh3.netlify.app",
    githubLink: "https://github.com/Moizkh3/Notes-App",
    tags: ["JavaScript", "Local Storage", "Productivity"],
    featured: false
  }
]

export function Projects() {
  const [showAllProjects, setShowAllProjects] = useState(false)
  const featuredProjects = projects.slice(0, 3) // Show only first 3 projects

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50/30 via-transparent to-blue-50/30 dark:from-purple-950/10 dark:via-transparent dark:to-blue-950/10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <Reveal direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Here are some of my best projects that showcase my skills in web development, 
              from interactive applications to comprehensive management systems.
            </p>
          </div>
        </Reveal>

        {/* Featured Projects - Only 3 */}
        <StaggerContainer className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <Reveal key={index} direction="up" delay={index * 0.1}>
              <ProjectCard project={project} featured={true} />
            </Reveal>
          ))}
        </StaggerContainer>

        {/* View All Projects Button */}
        <Reveal direction="up" delay={0.4}>
          <div className="text-center">
            <MagneticButton>
              <Button
                size="lg"
                onClick={() => setShowAllProjects(true)}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-6 text-lg font-semibold group"
              >
                <span className="flex items-center">
                  View All Projects ({projects.length})
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </MagneticButton>
          </div>
        </Reveal>
      </div>

      {/* All Projects Modal */}
      <ProjectsModal 
        isOpen={showAllProjects} 
        onClose={() => setShowAllProjects(false)} 
        projects={projects}
      />
    </section>
  )
}

// Projects Modal Component
interface ProjectsModalProps {
  isOpen: boolean
  onClose: () => void
  projects: typeof projects
}

function ProjectsModal({ isOpen, onClose, projects }: ProjectsModalProps) {
  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-background/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="sticky top-0 bg-background/90 backdrop-blur-xl border-b border-border/50 p-6 flex items-center justify-between z-10">
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                All Projects
              </h2>
              <p className="text-muted-foreground mt-1">
                Complete collection of my work and experiments
              </p>
            </div>
            <MagneticButton>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="h-12 w-12 rounded-full hover:bg-destructive/10 hover:text-destructive transition-colors"
              >
                <X className="h-6 w-6" />
              </Button>
            </MagneticButton>
          </div>

          {/* Modal Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.05,
                    delayChildren: 0.1
                  }
                }
              }}
              initial="hidden"
              animate="show"
            >
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 }
                  }}
                  transition={{
                    type: "spring",
                    damping: 20,
                    stiffness: 300
                  }}
                >
                  <ProjectCard project={project} featured={project.featured} compact />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

interface ProjectCardProps {
  project: typeof projects[0]
  featured: boolean
  compact?: boolean
}

function ProjectCard({ project, featured, compact = false }: ProjectCardProps) {
  return (
    <TiltCard className="h-full">
      <motion.div
        whileHover={{ y: -5 }}
        className="group h-full bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
      >
        {/* Project Image */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
          <img
            src={project.image}
            alt={project.title}
            className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
              compact ? 'h-40' : 'h-48'
            }`}
          />
          
          {/* Overlay with links */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4 z-20">
            <MagneticButton>
              <Button size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30" asChild>
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Live
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button size="sm" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/30" asChild>
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-1" />
                  Code
                </a>
              </Button>
            </MagneticButton>
          </div>
        </div>

        {/* Project Details */}
        <div className={`p-6 ${compact ? 'p-4' : ''}`}>
          <div className="flex items-start justify-between mb-3">
            <h3 className={`font-bold group-hover:text-primary transition-colors ${
              compact ? 'text-lg' : 'text-xl'
            }`}>
              {project.title}
            </h3>
            {featured && (
              <div className="flex items-center">
                <Zap className="w-4 h-4 text-yellow-500" />
              </div>
            )}
          </div>
          
          <p className={`text-muted-foreground mb-4 ${compact ? 'text-sm line-clamp-2' : 'line-clamp-2'}`}>
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span 
                key={tag}
                className={`px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium ${
                  compact ? 'text-xs' : ''
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex space-x-3">
            <Button size="sm" variant="outline" className="flex-1" asChild>
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-1" />
                {compact ? 'Live' : 'Live Demo'}
              </a>
            </Button>
            <Button size="sm" variant="outline" asChild>
              <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                <Code className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </motion.div>
    </TiltCard>
  )
}