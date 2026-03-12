import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Cpu, Cloud, Eye, Radio, Database, Cog,
} from 'lucide-react'

const skills = [
  {
    icon: <Eye size={22} />,
    title: 'Computer Vision',
    desc: 'OpenCV, TensorFlow, edge AI, industrial defect detection, object classification in real-time.',
    color: '#00e5ff',
  },
  {
    icon: <Cpu size={22} />,
    title: 'IoT & Embedded',
    desc: 'ESP32, Raspberry Pi, Jetson Nano, MQTT, LoRaWAN, sensor integration (I2C, SPI, UART).',
    color: '#7b2fff',
  },
  {
    icon: <Cloud size={22} />,
    title: 'Cloud & Backend',
    desc: 'GCP (Cloud Run, SQL, Pub/Sub), Docker, Django REST, CI/CD, scalable architectures.',
    color: '#ff2d87',
  },
  {
    icon: <Database size={22} />,
    title: 'Data & Edge AI',
    desc: 'PostgreSQL, PySpark, real-time telemetry, edge computing, ML model deployment.',
    color: '#00e5ff',
  },
  {
    icon: <Radio size={22} />,
    title: 'SDR & Telecom',
    desc: 'Software Defined Radio, AMC with Deep Learning, signal processing, HPC management.',
    color: '#7b2fff',
  },
  {
    icon: <Cog size={22} />,
    title: 'Industrial Automation',
    desc: 'PID control, SLURM clusters, ClearML experiment tracking, production-line integration.',
    color: '#ff2d87',
  },
]

function SkillCard({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{
        padding: 28,
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 20,
        display: 'flex', flexDirection: 'column', gap: 16,
        transition: 'border-color 0.3s, background 0.3s, transform 0.3s',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${skill.color}33`
        e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
        e.currentTarget.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
        e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <div style={{
        position: 'absolute', top: -30, right: -30,
        width: 100, height: 100, borderRadius: '50%',
        background: `radial-gradient(circle, ${skill.color}10 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{
        width: 44, height: 44, borderRadius: 12,
        background: `${skill.color}15`,
        border: `1px solid ${skill.color}25`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: skill.color,
      }}>
        {skill.icon}
      </div>
      <h3 style={{
        fontSize: '1.05rem', fontWeight: 600, letterSpacing: '-0.01em',
      }}>{skill.title}</h3>
      <p style={{
        fontSize: '0.85rem', color: 'var(--text-secondary)',
        lineHeight: 1.6,
      }}>{skill.desc}</p>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section" style={{ zIndex: 1, position: 'relative' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <span className="section-label">About Me</span>
        <h2 className="section-title">
          From <span className="accent-text">Edge</span> to Cloud
        </h2>
        <p className="section-subtitle" style={{ marginBottom: 56 }}>
          Electronic Engineer and M.Sc. in Industrial Automation with 6+ years
          building fullstack solutions — from computer vision and embedded systems
          to scalable cloud architectures and production-grade web applications
          for Industry 4.0.
        </p>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: 16,
      }}>
        {skills.map((skill, i) => (
          <SkillCard key={skill.title} skill={skill} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{
          marginTop: 56,
          padding: 32,
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 20,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: 24,
          textAlign: 'center',
        }}
      >
        {[
          { value: '6+', label: 'Years Experience' },
          { value: 'M.Sc.', label: 'Industrial Automation' },
          { value: 'CTO', label: 'Current Role' },
        ].map((stat) => (
          <div key={stat.label}>
            <div style={{
              fontSize: '1.8rem', fontWeight: 700,
              background: 'var(--accent-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>{stat.value}</div>
            <div style={{
              fontSize: '0.8rem', color: 'var(--text-tertiary)',
              marginTop: 4,
            }}>{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
