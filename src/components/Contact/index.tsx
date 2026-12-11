import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { links } from '@/lib/data'

const ContactSection = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const emailHref = links.find((l) => l.label === 'Email')?.href

  // Progressive enhancement: with JavaScript the form posts in the background and the
  // visitor stays on the page. Without it, the form's action/method perform a normal submit.
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    // `required` accepts spaces-only input, so reject that here and point at the field.
    const blank = ['Name', 'Email', 'Message'].find((n) => !String(data.get(n) ?? '').trim())
    if (blank) {
      const field = form.elements.namedItem(blank) as HTMLInputElement | HTMLTextAreaElement
      field.setCustomValidity('Please enter some text.')
      field.reportValidity()
      field.addEventListener('input', () => field.setCustomValidity(''), { once: true })
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      })
      if (!res.ok) throw new Error(String(res.status))
      setName('')
      setEmail('')
      setMessage('')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id='contact' className='py-12 lg:py-16 px-6 bg-card/50'>
      <div className='max-w-3xl mx-auto text-center'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px 15% 0px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className='text-sm font-display font-semibold uppercase tracking-widest text-accent-text mb-2'>
            Get in touch
          </h2>
          <h3 className='text-3xl sm:text-4xl font-display font-bold mb-4'>
            Let's build something great
          </h3>
          <p className='text-muted-foreground font-body text-lg mb-10 max-w-xl mx-auto leading-relaxed'>
            I'm open to Technical Product Manager, Product Owner and Product
            Engineer roles in fintech and financial services where technical
            depth is valued. Let's chat about how I can help your team ship
            better products.
          </p>

          <form
            action='https://formspree.io/f/xvowdwov'
            method='POST'
            onSubmit={onSubmit}
            className='text-left space-y-4 mb-10'
          >
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <Input
                placeholder='Your name'
                value={name}
                name='Name'
                onChange={(e) => setName(e.target.value)}
                maxLength={100}
                required
                className='rounded-xl border-input bg-white font-body focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
              />
              <Input
                type='email'
                placeholder='Your email'
                value={email}
                name='Email'
                onChange={(e) => setEmail(e.target.value)}
                maxLength={255}
                required
                className='rounded-xl border-input bg-white font-body focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
              />
            </div>
            <Textarea
              placeholder='Your message'
              value={message}
              name='Message'
              onChange={(e) => setMessage(e.target.value)}
              maxLength={1000}
                required
              rows={5}
              className='rounded-xl border-input bg-white font-body focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background resize-none'
            />
            <div className='flex items-start justify-between gap-4'>
              <div
                role='status'
                aria-live='polite'
                className='min-h-6 flex-1 text-sm font-body text-foreground'
              >
                {status === 'success' && <p>Thanks, I'll reply soon.</p>}
                {status === 'error' && (
                  <p>
                    Sorry, that didn't send. Please{' '}
                    <a
                      href={emailHref}
                      className='font-medium text-accent-text underline underline-offset-2'
                    >
                      email me directly
                    </a>{' '}
                    instead.
                  </p>
                )}
              </div>
              <Button
                type='submit'
                disabled={status === 'sending'}
                className='rounded-xl font-display gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
              >
                {status === 'sending' ? 'Sending…' : 'Send Message'}
                <Send className='w-4 h-4' aria-hidden='true' />
              </Button>
            </div>
          </form>

          <div className='grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center sm:gap-4'>
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target='_blank'
                className='inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-3 rounded-xl border border-border bg-background text-foreground font-display font-medium text-sm hover:border-accent-text hover:text-accent-text transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
              >
                <link.icon className='w-4 h-4' />
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection
