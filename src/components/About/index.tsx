import { motion } from 'framer-motion'

const AboutSection = () => {
  return (
    <section id='about' className='py-12 lg:py-16 px-6'>
      <div className='max-w-5xl mx-auto'>
        <motion.div
          className='grid md:grid-cols-5 gap-12 items-start'
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px 15% 0px' }}
          transition={{ duration: 0.7 }}
        >
          <div className='md:col-span-2'>
            <h2 className='text-sm font-display font-semibold uppercase tracking-widest text-accent-text mb-2'>
              About
            </h2>
            <h3 className='text-3xl sm:text-4xl font-display font-bold leading-tight'>
              Where building
              <br />
              meets the why
            </h3>
          </div>

          <div className='md:col-span-3 space-y-5 text-muted-foreground font-body leading-relaxed text-base'>
            <p>
              I'm a people-first builder who thrives on strong relationships and
              collaborative problem-solving. Bringing people together is
              something I naturally gravitate toward, and it shapes how I
              approach both engineering and product thinking.
            </p>
            <p>
              My curiosity for the{' '}
              <span className=' font-bold italic'>why</span> behind products
              started in UK wealth management, where I worked closely with
              clients and the regulation around their money. I saw how much
              people value products that genuinely serve them, and how much
              trust is built when they feel understood and supported. That
              stayed with me.
            </p>
            <p>
              Today I work across both sides: building with modern frontend
              tools and helping shape what gets built and why. I like
              understanding the problem first, working closely with the people
              who use the product, and turning that into something clear,
              simple and useful.
            </p>
            <p>
              Outside of work, I'm a big sports person. I love playing and
              watching golf, I'm a lifelong Arsenal fan, and I still play most
              racquet sports. I also love nature, the outdoors and safaris.
            </p>
            <p>
              At my core, I'm someone who cares about people, loves solving
              problems, and enjoys building things that matter.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
