import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Linkedin, MapPin, Send } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="section" style={{ zIndex: 1, position: 'relative', paddingBottom: 60 }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto' }}
      >
        <span className="section-label" style={{ margin: '0 auto 16px' }}>
          <Send size={14} /> Contact
        </span>
        <h2 className="section-title" style={{ textAlign: 'center' }}>
          Let's Build <span className="accent-text">Together</span>
        </h2>
        <p className="section-subtitle" style={{
          textAlign: 'center', margin: '0 auto 48px',
        }}>
          Interested in IoT, computer vision, or Industry 4.0 solutions?
          Let's connect and discuss how we can collaborate.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 16, maxWidth: 700, margin: '0 auto',
        }}
      >
        <a href="mailto:cmosquerat@unal.edu.co" style={{
          padding: 28, borderRadius: 20,
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', flexDirection: 'column', gap: 12,
          transition: 'border-color 0.3s, transform 0.3s',
          textDecoration: 'none',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#00e5ff30'
          e.currentTarget.style.transform = 'translateY(-4px)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
          e.currentTarget.style.transform = 'translateY(0)'
        }}
        >
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'rgba(0,229,255,0.1)',
            border: '1px solid rgba(0,229,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#00e5ff',
          }}>
            <Mail size={20} />
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>Email</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 500 }}>cmosquerat@unal.edu.co</div>
        </a>

        <a href="https://www.linkedin.com/in/cmosquerat56/" target="_blank" rel="noopener noreferrer" style={{
          padding: 28, borderRadius: 20,
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', flexDirection: 'column', gap: 12,
          transition: 'border-color 0.3s, transform 0.3s',
          textDecoration: 'none',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#7b2fff30'
          e.currentTarget.style.transform = 'translateY(-4px)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
          e.currentTarget.style.transform = 'translateY(0)'
        }}
        >
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'rgba(123,47,255,0.1)',
            border: '1px solid rgba(123,47,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#7b2fff',
          }}>
            <Linkedin size={20} />
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>LinkedIn</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 500 }}>/cmosquerat56</div>
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
        style={{
          textAlign: 'center', marginTop: 80,
          padding: '24px 0', borderTop: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 6, fontSize: '0.8rem', color: 'var(--text-tertiary)',
          marginBottom: 8,
        }}>
          <MapPin size={14} />
          Manizales, Colombia
        </div>
        <p style={{
          fontSize: '0.75rem', color: 'var(--text-tertiary)',
          fontFamily: 'var(--font-mono)',
        }}>
          &copy; {new Date().getFullYear()} Carlos Mosquera.
          <span style={{ color: 'var(--accent-cyan)', margin: '0 4px' }}>|</span>
          Built with React + Framer Motion
        </p>
      </motion.div>
    </section>
  )
}
