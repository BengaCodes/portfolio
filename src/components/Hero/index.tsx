import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

const HeroSection = () => {
  return (
    <section className='relative min-h-screen flex items-center justify-center overflow-hidden px-6'>
      <div className='absolute top-20 right-[15%] w-72 h-72 rounded-full bg-accent/10 blur-3xl' />
      <div className='absolute bottom-32 left-[10%] w-96 h-96 rounded-full bg-primary/5 blur-3xl' />

      <div className='max-w-4xl mx-auto text-center relative z-10'>
        <motion.div
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className='inline-block px-4 py-1.5 rounded-full border border-border text-sm font-body text-muted-foreground mb-8 tracking-wide'>
            Product & Technology
          </span>
        </motion.div>

        <motion.h1
          className='text-5xl sm:text-7xl lg:text-8xl font-display font-bold tracking-tight leading-[0.95] mb-6 text-balance'
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.4 }}
        >
          I build it, and{' '}
          <br className='hidden sm:block' />I{' '}
          <span className='text-gradient'>ask why first.</span>
        </motion.h1>

        <motion.p
          className='text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-body leading-relaxed'
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.4 }}
        >
          I'm a software engineer who cares as much about what we build as how
          we build it. I work closely with the people who use the product, and
          I'm happiest when a messy problem turns into something clear and
          simple.
        </motion.p>

        <motion.a
          href='#about'
          className='inline-flex items-center gap-2 text-sm font-medium text-accent-text hover:text-accent-text/80 transition-colors'
        >
          Scroll to explore
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown className='w-4 h-4' />
          </motion.span>
        </motion.a>
      </div>
    </section>
  )
}

export default HeroSection
