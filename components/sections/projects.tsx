'use client'

import { motion } from 'framer-motion'
import { Github, ExternalLink, Code, Zap } from 'lucide-react'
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
    image: "https://images.unsplash.com/photo-1653549893012-b8b4fbe97630?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHx0ZWNoJTIwYWJzdHJhY3R8ZW58MHx8fGJsdWV8MTc1NzEwNTA1MHww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://moizkhatri-react-project.netlify.app/",
    githubLink: "https://github.com/Moizkh3/expense-tracker",
    tags: ["React", "Finance", "Tracking"],
    featured: false
  },
  {
    title: "Modern Calculator",
    description: "Modern Calculator with perfect UI",
    image: "https://images.unsplash.com/photo-1593720219128-218edc93bdc0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MHx8fGJsdWV8MTc1NzEwNTA1N3ww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://calculator-by-moizkh3.netlify.app/",
    githubLink: "https://github.com/Moizkh3/Calculator", 
    tags: ["JavaScript", "CSS", "UI Design"],
    featured: false
  },
  {
    title: "Weather App",
    description: "Real-time weather information app",
    image: "https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxjb2RpbmclMjBkZXZlbG9wZXJ8ZW58MHx8fGJsdWV8MTc1NzEwNTA1N3ww&ixlib=rb-4.1.0&q=85",
    liveLink: "https://weather-app-by-moizkh3.netlify.app/",
    githubLink: "https://github.com/Moizkh3/weather-app",
    tags: ["React", "API Integration", "Weather"],
    featured: false
  }
]

export function Projects() {
  const featuredProjects = projects.filter(p => p.featured)
  const otherProjects = projects.filter(p => !p.featured)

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
              Here are some of my recent projects that showcase my skills in web development, 
              from interactive applications to comprehensive management systems.
            </p>
          </div>
        </Reveal>

        {/* Featured Projects */}
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <Reveal key={index} direction="up">
              <ProjectCard project={project} featured={true} />
            </Reveal>
          ))}
        </StaggerContainer>

        {/* Other Projects */}
        <Reveal direction="up">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold mb-4">Other Projects</h3>
            <p className="text-muted-foreground">More examples of my work and experimentation</p>
          </div>
        </Reveal>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <Reveal key={index} direction="up">
              <ProjectCard project={project} featured={false} />
            </Reveal>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <Reveal direction="up" delay={0.4}>
          <div className="text-center mt-16">
            <MagneticButton>
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                asChild
              >
                <a 
                  href="https://github.com/Moizkh3" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  <Github className="mr-2 h-5 w-5" />
                  View All Projects on GitHub
                </a>
              </Button>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

interface ProjectCardProps {
  project: typeof projects[0]
  featured: boolean
}

function ProjectCard({ project, featured }: ProjectCardProps) {
  return (
    <TiltCard className="h-full">
      <motion.div
        whileHover={{ y: -5 }}
        className="group h-full bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300"
      >
        {/* Project Image */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Overlay with links */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4 z-20">
            <MagneticButton>
              <Button size="sm" variant="secondary" asChild>
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Live
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button size="sm" variant="secondary" asChild>
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-1" />
                  Code
                </a>
              </Button>
            </MagneticButton>
          </div>
        </div>

        {/* Project Details */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            {featured && (
              <div className="flex items-center">
                <Zap className="w-4 h-4 text-yellow-500" />
              </div>
            )}
          </div>
          
          <p className="text-muted-foreground mb-4 line-clamp-2">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span 
                key={tag}
                className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium"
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
                Live Demo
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