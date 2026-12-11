import { projects } from '@/lib/data'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const ProjectsSection = () => {
  return (
    <section id='projects' className='py-12 lg:py-16 px-6'>
      <div className='max-w-5xl mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px 15% 0px' }}
          transition={{ duration: 0.6 }}
          className='mb-16'
        >
          <h2 className='text-sm font-display font-semibold uppercase tracking-widest text-accent-text mb-2'>
            Projects
          </h2>
          <h3 className='text-3xl sm:text-4xl font-display font-bold'>
            Case studies & impact
          </h3>
        </motion.div>

        <div className='space-y-8'>
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              className='group relative p-8 rounded-2xl border border-border bg-background hover:border-accent/30 transition-all duration-300'
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px 15% 0px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className='flex flex-col md:flex-row md:items-start gap-6'>
                <div className='flex-1'>
                  <div className='mb-3 flex flex-wrap items-center gap-2'>
                    <span className='inline-block text-xs font-semibold uppercase tracking-wider text-accent-text'>
                      {project.tag}
                    </span>
                    {project.concept && (
                      <span className='px-3 py-1 text-xs font-medium rounded-full bg-card border border-border text-foreground'>
                        Concept
                      </span>
                    )}
                  </div>
                  <h4 className='text-xl sm:text-2xl font-display font-bold mb-3 group-hover:text-accent-text transition-colors'>
                    {project.title}
                  </h4>
                  <p
                    className={`text-muted-foreground font-body leading-relaxed ${
                      project.disclaimer ? 'mb-2' : 'mb-5'
                    }`}
                  >
                    {project.description}
                  </p>
                  {project.disclaimer && (
                    <p className='mb-5 text-sm font-body text-muted-foreground'>
                      {project.disclaimer}
                    </p>
                  )}
                  <div className='flex flex-wrap gap-3'>
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className='px-3 py-1.5 text-xs font-medium rounded-full bg-card border border-border text-foreground'
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
                <div className='shrink-0 self-start opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity'>
                  <a
                    href={project.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={project.linkLabel}
                    className='inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
                  >
                    <ExternalLink className='w-5 h-5 text-accent' aria-hidden='true' />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
