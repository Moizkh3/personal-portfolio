'use client'

import { motion } from 'framer-motion'
import { 
  SiHtml5, SiCss3, SiTailwindcss, SiJavascript, 
  SiNodedotjs, SiReact, SiPython, SiUnity,
  SiNextdotjs, SiMongodb, SiGit
} from 'react-icons/si'
import { Reveal, StaggerContainer } from '@/components/animations/reveal'
import { TiltCard } from '@/components/animations/tilt-card'

const skills = [
  { icon: SiHtml5, name: "HTML5", color: "text-orange-500" },
  { icon: SiCss3, name: "CSS3", color: "text-blue-500" },
  { icon: SiTailwindcss, name: "Tailwind CSS", color: "text-cyan-500" },
  { icon: SiJavascript, name: "JavaScript", color: "text-yellow-500" },
  { icon: SiReact, name: "React", color: "text-blue-400" },
  { icon: SiNextdotjs, name: "Next.js", color: "text-black dark:text-white" },
  { icon: SiNodedotjs, name: "Node.js", color: "text-green-500" },
  { icon: SiMongodb, name: "MongoDB", color: "text-green-600" },
  { icon: SiPython, name: "Python", color: "text-blue-600" },
  { icon: SiUnity, name: "Unity", color: "text-gray-800 dark:text-gray-200" },
  { icon: SiGit, name: "Git", color: "text-orange-600" }
]

const categories = [
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Backend Development", 
    skills: ["Node.js", "Python", "MongoDB", "API Development"],
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "Unity", "Data Analysis", "Pandas", "Matplotlib"],
    color: "from-purple-500 to-pink-500"
  }
]

export function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-purple-50/30 dark:from-blue-950/10 dark:via-transparent dark:to-purple-950/10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <Reveal direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              I'm a passionate full-stack developer currently pursuing my Bachelor's in Software Engineering 
              at SMI University, with a strong foundation in modern web technologies and a love for creating 
              innovative digital solutions.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Section */}
          <Reveal direction="left">
            <div className="space-y-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl" />
                <div className="relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold mb-4">Full Stack Developer</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    With expertise in both frontend and backend technologies, I create comprehensive 
                    web solutions that are not only visually appealing but also highly functional 
                    and performant. My journey in software development started with a curiosity for 
                    problem-solving and has evolved into a passion for building impactful applications.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Education</span>
                      <span className="text-muted-foreground">SMI University</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Degree</span>
                      <span className="text-muted-foreground">Software Engineering</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Location</span>
                      <span className="text-muted-foreground">Pakistan</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Status</span>
                      <span className="text-green-500 font-medium">Available for work</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Skills Section */}
          <Reveal direction="right">
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-center">Skills & Technologies</h3>
              
              {/* Skill Categories */}
              <div className="space-y-6">
                {categories.map((category, index) => (
                  <TiltCard key={index} className="group">
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-10 rounded-xl blur-sm group-hover:opacity-20 transition-opacity`} />
                      <div className="relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6">
                        <h4 className={`text-lg font-semibold mb-3 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                          {category.title}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {category.skills.map((skill) => (
                            <span 
                              key={skill}
                              className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>

              {/* Technology Icons */}
              <StaggerContainer className="grid grid-cols-4 md:grid-cols-6 gap-4">
                {skills.map((skill, index) => {
                  const Icon = skill.icon
                  return (
                    <Reveal key={index} direction="scale">
                      <TiltCard>
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className="group flex flex-col items-center p-4 bg-card/30 backdrop-blur-sm border border-border/30 rounded-lg hover:border-primary/50 transition-all duration-300"
                        >
                          <Icon className={`w-8 h-8 ${skill.color} mb-2 group-hover:scale-110 transition-transform`} />
                          <span className="text-xs text-center font-medium">{skill.name}</span>
                        </motion.div>
                      </TiltCard>
                    </Reveal>
                  )
                })}
              </StaggerContainer>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}