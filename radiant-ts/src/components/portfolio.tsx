'use client'

import { motion } from 'framer-motion'
import { Container } from './container'

const projects = [
  {
    title: 'Wiigit',
    description: 'A mobile productivity app to help people stay focused and see their progress over time, by showing insights on their habits and productivity.',
    category: 'Mobile App',
    link: '#',
    featured: true,
  },
  {
    title: 'Takeoff Esports',
    description: 'A professional esports organization and clothing company that aims to bring competitive gaming to the next level.',
    category: 'Website',
    link: '#',
  },
  {
    title: 'Playbook Raise',
    description: 'A fundraising platform designed to help kids raise money for their teams and win prizes. Generated over $2 million in funds.',
    category: 'Platform',
    link: '#',
  },
  {
    title: 'Playbook Sports',
    description: 'A sports SAAS that helps teams and organizations manage their sports programs.',
    category: 'SAAS',
    link: '#',
  },
  {
    title: 'Digital Portfolio',
    description: 'A digital portfolio with a pokemon-style pixel theme where you can travel around a map and explore skills and work. Awwwards Honorable Mention.',
    category: 'Website',
    link: '#',
  },
  {
    title: 'Random Sites On The Web!',
    description: 'A portfolio of random websites I build. Some are useful and some are just fun to play with.',
    category: 'Collection',
    link: '#',
  },
]

export function Portfolio() {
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
          <span className="text-sm font-medium text-white/60">Portfolio</span>
        </motion.div>
        
        <div className="pt-8 pb-8 sm:pt-12 sm:pb-12 relative z-10 flex items-center min-h-[calc(100vh-8rem)]">
          <div className="rounded-4xl p-6 sm:p-8 md:p-10 w-full">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-6">
                Featured Work
              </h2>
              <p className="text-white/70 text-base sm:text-lg mb-8 max-w-2xl">
                A selection of projects I've worked on, from esports platforms to productivity apps.
              </p>
            </motion.div>

            {/* Featured Project */}
            {projects.filter(p => p.featured).map((project, index) => (
              <motion.div
                key={`featured-${index}`}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
                className="group mb-8"
              >
                <a
                  href={project.link}
                  className="block rounded-xl p-8 sm:p-10 md:p-12 bg-white/10 border-2 border-white/20 backdrop-blur-sm hover:bg-white/15 hover:border-white/30 transition-all duration-300 h-full flex flex-col"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-sm border border-white/30">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-medium border border-white/30">
                      Featured
                    </span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-4 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-white/70 text-base sm:text-lg leading-relaxed flex-grow mb-6">
                    {project.description}
                  </p>
                  <div className="flex items-center text-white text-base group-hover:text-white transition-colors">
                    <span>View Project</span>
                    <svg 
                      className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </a>
              </motion.div>
            ))}

            {/* Other Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {projects.filter(p => !p.featured).map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 + 0.1 * index }}
                  className="group"
                >
                  <a
                    href={project.link}
                    className="block rounded-xl p-6 bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300 h-full flex flex-col"
                  >
                    <div className="mb-3">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-white/10 text-white/60 text-xs border border-white/20 mb-2">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed flex-grow">
                      {project.description}
                    </p>
                    <div className="mt-4 flex items-center text-white/60 text-sm group-hover:text-white transition-colors">
                      <span>View Project</span>
                      <svg 
                        className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>

            {/* View All Button */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.8 }}
              className="mt-8 flex justify-center"
            >
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-xl text-base font-medium text-white"
              >
                View All Projects
                <svg 
                  className="ml-2 w-4 h-4" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </motion.div>
          </div>
        </div>
      </Container>
    </div>
  )
}

