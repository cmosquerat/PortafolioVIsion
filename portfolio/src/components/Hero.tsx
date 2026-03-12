import { motion } from 'framer-motion'
import { ChevronDown, MapPin, Briefcase, GraduationCap } from 'lucide-react'

const BASE = import.meta.env.BASE_URL

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', position: 'relative', zIndex: 1,
      padding: '120px 24px 80px',
    }}>
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        textAlign: 'center', maxWidth: 900, gap: 32,
      }}>
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          style={{ position: 'relative' }}
        >
          <div style={{
            width: 140, height: 140, borderRadius: '50%',
            padding: 3,
            background: 'linear-gradient(135deg, #00e5ff, #7b2fff, #ff2d87)',
            position: 'relative',
          }}>
            <img
              src={`${BASE}assets/foto-carlos.jpg`}
              alt="Carlos Mosquera"
              style={{
                width: '100%', height: '100%', borderRadius: '50%',
                objectFit: 'cover', background: '#0a0a1a',
              }}
            />
          </div>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              position: 'absolute', bottom: 4, right: 4,
              width: 24, height: 24, borderRadius: '50%',
              background: '#00e5ff', border: '3px solid #050510',
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            justifyContent: 'center',
            fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
            textTransform: 'uppercase', letterSpacing: '0.2em',
            color: 'var(--accent-cyan)',
            padding: '6px 16px', borderRadius: 100,
            border: '1px solid rgba(0,229,255,0.2)',
            background: 'rgba(0,229,255,0.05)',
            alignSelf: 'center',
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#00e5ff',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }} />
            Available for opportunities
          </div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            fontWeight: 800, lineHeight: 1.05,
            letterSpacing: '-0.04em',
          }}>
            Vision, AI
            <br />
            <span className="accent-text">&amp; Fullstack Engineer</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'var(--text-secondary)', maxWidth: 560,
            lineHeight: 1.7, margin: '0 auto',
          }}>
            Building end-to-end systems — from computer vision and edge AI
            to scalable cloud architectures for Industry 4.0.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          style={{
            display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center',
          }}
        >
          {[
            { icon: <MapPin size={14} />, text: 'Manizales, Colombia' },
            { icon: <GraduationCap size={14} />, text: 'M.Sc. Industrial Automation' },
            { icon: <Briefcase size={14} />, text: 'CTO @ Pontech Latam' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 14px', borderRadius: 8,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.06)',
              fontSize: '0.8rem', color: 'var(--text-secondary)',
            }}>
              <span style={{ color: 'var(--accent-cyan)' }}>{item.icon}</span>
              {item.text}
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{
            display: 'flex', gap: 16, marginTop: 8,
          }}
        >
          <a href="#projects" style={{
            padding: '14px 32px', borderRadius: 12,
            background: 'var(--accent-gradient)',
            color: '#050510', fontWeight: 600, fontSize: '0.9rem',
            transition: 'transform 0.2s, box-shadow 0.2s',
            boxShadow: '0 0 30px rgba(0,229,255,0.2)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 0 50px rgba(0,229,255,0.3)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 0 30px rgba(0,229,255,0.2)'
          }}
          >View Projects</a>

          <a href="#contact" style={{
            padding: '14px 32px', borderRadius: 12,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'var(--text-primary)', fontWeight: 500, fontSize: '0.9rem',
            transition: 'background 0.2s, border 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
          }}
          >Get in Touch</a>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute', bottom: 40,
            color: 'var(--text-tertiary)',
          }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </div>
    </section>
  )
}
