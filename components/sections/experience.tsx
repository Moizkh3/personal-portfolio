'use client'

import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, Award, Calendar } from 'lucide-react'
import { Reveal, StaggerContainer } from '@/components/animations/reveal'
import { TiltCard } from '@/components/animations/tilt-card'

const education = [
  {
    school: "SMI University",
    degree: "Bachelor's Software Engineering",
    gpa: "GPA 3.1",
    period: "Feb 2022 - Present",
    icon: GraduationCap,
    color: "from-blue-500 to-cyan-500"
  },
  {
    school: "Saylani Mass IT Training",
    degree: "Modern Web & App Development",
    period: "Jan 2025 - Present",
    icon: BookOpen,
    color: "from-green-500 to-emerald-500"
  },
  {
    school: "Techma Zone Services Institute",
    degree: "Certificate Data Analyst",
    period: "Dec 2022 - May 2023",
    icon: Award,
    color: "from-purple-500 to-pink-500"
  },
  {
    school: "Government Islamia Science College",
    degree: "Intermediate Degree Pre Engineering", 
    gpa: "Score: 65.09%",
    period: "Jan 2021 - Jan 2022",
    icon: GraduationCap,
    color: "from-orange-500 to-red-500"
  },
  {
    school: "Amma Foundation School",
    degree: "Matriculation in Science",
    gpa: "Score: 69%",
    period: "Apr 2017 - Aug 2018",
    icon: GraduationCap,
    color: "from-indigo-500 to-purple-500"
  }
]

const timeline = [
  {
    year: "2025",
    title: "Modern Web Development",
    company: "Saylani Mass IT Training",
    description: "Currently enhancing my skills in modern web and app development technologies including advanced React, Node.js, and mobile development frameworks.",
    type: "education"
  },
  {
    year: "2022-Present", 
    title: "Software Engineering Student",
    company: "SMI University",
    description: "Pursuing Bachelor's degree in Software Engineering with focus on full-stack development, data structures, algorithms, and software design patterns.",
    type: "education"
  },
  {
    year: "2023",
    title: "Data Analysis Certification",
    company: "Techma Zone Services Institute", 
    description: "Completed comprehensive training in data analysis using Python, Pandas, Matplotlib, and statistical analysis techniques.",
    type: "certification"
  },
  {
    year: "2022",
    title: "Started Development Journey",
    company: "Self-Learning",
    description: "Began learning web development technologies, starting with HTML, CSS, JavaScript, and gradually progressing to modern frameworks like React and Node.js.",
    type: "milestone"
  }
]

export function Experience() {
  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/30 via-transparent to-blue-50/30 dark:from-green-950/10 dark:via-transparent dark:to-blue-950/10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <Reveal direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Education & <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Experience</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              My journey in software development, from foundational education to specialized training and continuous learning.
            </p>
          </div>
        </Reveal>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <StaggerContainer className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 transform md:-translate-x-1/2" />
            
            {timeline.map((item, index) => (
              <Reveal key={index} direction="up" delay={index * 0.1}>
                <div className={`flex items-center mb-12 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background transform md:-translate-x-1/2 shadow-lg" />
                  
                  {/* Content */}
                  <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                    index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  }`}>
                    <TiltCard>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                            {item.year}
                          </span>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            item.type === 'education' ? 'bg-blue-500/20 text-blue-500' :
                            item.type === 'certification' ? 'bg-green-500/20 text-green-500' :
                            'bg-purple-500/20 text-purple-500'
                          }`}>
                            {item.type === 'education' ? <GraduationCap className="w-4 h-4" /> :
                             item.type === 'certification' ? <Award className="w-4 h-4" /> :
                             <Calendar className="w-4 h-4" />}
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-primary font-medium mb-3">{item.company}</p>
                        <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                      </motion.div>
                    </TiltCard>
                  </div>
                </div>
              </Reveal>
            ))}
          </StaggerContainer>
        </div>

        {/* Education Cards */}
        <Reveal direction="up" delay={0.6}>
          <div className="mt-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Educational Background</h3>
              <p className="text-muted-foreground">Detailed overview of my academic journey</p>
            </div>
            
            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {education.map((edu, index) => {
                const Icon = edu.icon
                return (
                  <Reveal key={index} direction="up">
                    <TiltCard>
                      <motion.div
                        whileHover={{ y: -5 }}
                        className="group h-full bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all duration-300"
                      >
                        <div className="flex items-center mb-4">
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${edu.color} flex items-center justify-center mr-4`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-sm text-muted-foreground">{edu.period}</h4>
                          </div>
                        </div>
                        
                        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                          {edu.school}
                        </h3>
                        <p className="text-muted-foreground mb-2">{edu.degree}</p>
                        {edu.gpa && (
                          <p className="text-primary font-medium text-sm">{edu.gpa}</p>
                        )}
                      </motion.div>
                    </TiltCard>
                  </Reveal>
                )
              })}
            </StaggerContainer>
          </div>
        </Reveal>
      </div>
    </section>
  )
}