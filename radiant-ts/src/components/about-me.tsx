'use client'

import { motion } from 'framer-motion'
import { Container } from './container'

export function AboutMe({ onScrollClick }: { onScrollClick?: () => void }) {
  const skills = {
    frontend: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'TypeScript', 'React JS', 'React Native', 'Django Template'],
    backend: ['Django', 'Node JS', 'Nginx', 'Apache', 'Firebase', 'AWS EC2', 'AWS ALB', 'AWS Lightsail'],
    databases: ['NoSQL', 'PostgreSQL', 'GraphQL', 'AWS S3'],
    infrastructure: ['AWS', 'Heroku', 'Firebase', 'Expo React Native', 'GitHub', 'WordPress']
  }

  return (
    <div className="relative h-full flex items-center">
      <Container className="relative w-full h-full">
        <div className="absolute inset-1 sm:inset-2 rounded-4xl ring-2 ring-white/20 border-2 border-white/20 pointer-events-none frosted-backdrop backdrop-blur-xl bg-white/10" />
        
        {/* Title - Top Left */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          className="absolute top-8 left-8 sm:top-12 sm:left-12 z-20"
        >
          <span className="text-sm font-medium text-white/60">About me</span>
        </motion.div>
        
        <div className="pt-8 pb-8 sm:pt-12 sm:pb-12 relative z-10 flex items-center min-h-[calc(100vh-8rem)]">
          <div className="rounded-4xl p-6 sm:p-8 md:p-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Personal About Section - Left Column */}
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <div className="mb-6">
                  <img
                    src="/dylan-avatar.png"
                    alt="Dylan Landman"
                    className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover object-top border-2 border-white/20 shadow-lg"
                  />
                </div>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-4">
                  A Bit About Me
                </h2>
                <div className="space-y-4 text-white/80 text-base sm:text-lg leading-relaxed">
                  <p>
                    Hi, I'm Dylan. I'm a software developer focused on building tools that solve real problems and make life easier. From apps that inspire personal growth to systems that streamline workflows, my goal is to make technology <span className="text-white font-medium">seamless, intuitive, and impactful</span>.
                  </p>
                  <p>
                    With a strong foundation in backend development and UX design, I combine logic and creativity to craft solutions that truly enhance the user experience. My approach is driven by curiosity and a belief that technology should empower, not complicate.
                  </p>
                </div>
              </motion.div>

              {/* Skills Section - Right Column */}
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
              >
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-4">
                  Technical Skills
                </h2>
              
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Frontend */}
                <div className="rounded-xl p-4 bg-white/5 border border-white/10 backdrop-blur-sm">
                  <h3 className="text-base font-semibold text-white mb-3">Frontend</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.frontend.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 rounded-full bg-white/10 text-white/80 text-xs border border-white/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Backend */}
                <div className="rounded-xl p-4 bg-white/5 border border-white/10 backdrop-blur-sm">
                  <h3 className="text-base font-semibold text-white mb-3">Backend</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.backend.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 rounded-full bg-white/10 text-white/80 text-xs border border-white/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Servers/Databases */}
                <div className="rounded-xl p-4 bg-white/5 border border-white/10 backdrop-blur-sm">
                  <h3 className="text-base font-semibold text-white mb-3">Servers/Databases</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.databases.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 rounded-full bg-white/10 text-white/80 text-xs border border-white/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Infrastructure */}
                <div className="rounded-xl p-4 bg-white/5 border border-white/10 backdrop-blur-sm">
                  <h3 className="text-base font-semibold text-white mb-3">Infrastructure</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.infrastructure.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 rounded-full bg-white/10 text-white/80 text-xs border border-white/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Portfolio Button */}
        <motion.button
          type="button"
          onClick={onScrollClick}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-row items-center gap-4 px-4 py-2 rounded-full backdrop-blur-xl bg-black/40 border border-white/20 cursor-pointer hover:bg-black/50 transition-colors z-20"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
          <span className="text-base font-medium text-white">View My Work</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </motion.button>
      </Container>
    </div>
  )
}

