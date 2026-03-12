import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const experiences = [
  {
    role: 'CTO & Lead Engineer',
    company: 'Pontech Latam SAS',
    period: 'Mar 2024 — Present',
    location: 'Manizales, Colombia',
    highlights: [
      'Architected IoT-ready backend services for high-volume screening data from remote hardware devices',
      'Optimized SQL-based workflows for real-time monitoring of operational KPIs',
      'Implemented automated data normalization pipelines using REST APIs',
      'Led migration to scalable GCP infrastructure',
    ],
    tags: ['GCP', 'IoT', 'REST API', 'SQL'],
    color: '#00e5ff',
  },
  {
    role: 'Sales Engineer & Internal Tools Developer',
    company: 'Rapiscan Systems',
    period: 'Nov 2023 — Present',
    location: 'LATAM / Remote',
    highlights: [
      'Developed technical dashboards for aviation security infrastructure performance',
      'Designed data-driven tools bridging hardware specs and operational requirements',
      'Automated technical reporting with unified analytical views',
    ],
    tags: ['Dashboards', 'Data Analytics', 'Aviation Security'],
    color: '#7b2fff',
  },
  {
    role: 'Professor — Data Engineering & IoT',
    company: 'Universidad de las Américas',
    period: 'Jan 2024 — Present',
    location: 'Ecuador / Remote',
    highlights: [
      'Leading the IoT & Data Engineering module with scalable sensor data architectures',
      'Teaching advanced modules on real-time processing and efficient SQL for IoT',
    ],
    tags: ['Teaching', 'Big Data', 'IoT Architectures'],
    color: '#ff2d87',
  },
  {
    role: 'Project Engineer & Vision Engineer',
    company: 'EFIGAS',
    period: 'Jun 2023 — Nov 2023',
    location: 'Manizales, Colombia',
    highlights: [
      'Built a computer vision pipeline using 360° cameras for house, door, and meter detection',
      'Processed 2,900+ videos covering 480 km, inferring 100K+ properties across the Eje Cafetero',
      'Achieved 11% sales effectiveness — exceptional for door-to-door gas installation campaigns',
      'Updated EFIGAS property database with detected potential clients, improving sales team targeting',
    ],
    tags: ['Computer Vision', 'Deep Learning', '360° Cameras', 'Python', 'GeoJSON'],
    color: '#00e5ff',
  },
  {
    role: 'HPC Manager / Vision Engineer',
    company: 'BIOS — HPC Center',
    period: 'Sep 2021 — Jun 2023',
    location: 'Manizales, Colombia',
    highlights: [
      'Managed high-performance clusters for Edge AI and Vision workloads',
      'Developed CV workflow for industrial defect detection in production lines',
      'Implemented ClearML for experiment tracking and model versioning',
    ],
    tags: ['Computer Vision', 'HPC', 'ClearML', 'TensorFlow'],
    color: '#7b2fff',
  },
]

function TimelineCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1 }}
      style={{
        position: 'relative',
        paddingLeft: 32,
        paddingBottom: index < experiences.length - 1 ? 48 : 0,
      }}
    >
      <div style={{
        position: 'absolute', left: 0, top: 8,
        width: 12, height: 12, borderRadius: '50%',
        background: exp.color,
        boxShadow: `0 0 20px ${exp.color}40`,
        zIndex: 2,
      }} />
      {index < experiences.length - 1 && (
        <div style={{
          position: 'absolute', left: 5, top: 24,
          width: 2, height: 'calc(100% - 20px)',
          background: `linear-gradient(to bottom, ${exp.color}30, transparent)`,
        }} />
      )}

      <div style={{
        padding: 24,
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16,
        transition: 'border-color 0.3s, transform 0.3s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${exp.color}30`
        e.currentTarget.style.transform = 'translateX(4px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
        e.currentTarget.style.transform = 'translateX(0)'
      }}
      >
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-start', flexWrap: 'wrap', gap: 8,
          marginBottom: 12,
        }}>
          <div>
            <h3 style={{
              fontSize: '1.1rem', fontWeight: 600,
              letterSpacing: '-0.01em', marginBottom: 4,
            }}>{exp.role}</h3>
            <div style={{
              fontSize: '0.9rem', color: exp.color, fontWeight: 500,
            }}>{exp.company}</div>
          </div>
          <div style={{
            textAlign: 'right', fontSize: '0.8rem',
          }}>
            <div style={{ color: 'var(--text-secondary)' }}>{exp.period}</div>
            <div style={{ color: 'var(--text-tertiary)' }}>{exp.location}</div>
          </div>
        </div>

        <ul style={{
          listStyle: 'none', padding: 0, margin: '0 0 16px',
          display: 'flex', flexDirection: 'column', gap: 8,
        }}>
          {exp.highlights.map((h, i) => (
            <li key={i} style={{
              fontSize: '0.85rem', color: 'var(--text-secondary)',
              paddingLeft: 16, position: 'relative', lineHeight: 1.6,
            }}>
              <span style={{
                position: 'absolute', left: 0, top: 8,
                width: 5, height: 5, borderRadius: '50%',
                background: `${exp.color}50`,
              }} />
              {h}
            </li>
          ))}
        </ul>

        <div style={{
          display: 'flex', gap: 6, flexWrap: 'wrap',
        }}>
          {exp.tags.map((tag) => (
            <span key={tag} style={{
              padding: '4px 10px', borderRadius: 6,
              fontSize: '0.7rem', fontFamily: 'var(--font-mono)',
              background: `${exp.color}10`,
              border: `1px solid ${exp.color}20`,
              color: exp.color,
            }}>{tag}</span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="section" style={{ zIndex: 1, position: 'relative' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ marginBottom: 56 }}
      >
        <span className="section-label">Career</span>
        <h2 className="section-title">
          Professional <span className="accent-text">Experience</span>
        </h2>
        <p className="section-subtitle">
          Building the bridge between hardware and cloud software across multiple industries.
        </p>
      </motion.div>

      <div style={{ maxWidth: 700 }}>
        {experiences.map((exp, i) => (
          <TimelineCard key={exp.company} exp={exp} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
        style={{
          marginTop: 56,
          display: 'flex', gap: 16, flexWrap: 'wrap',
        }}
      >
        <div style={{
          padding: 24, flex: '1 1 300px',
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 16,
        }}>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 8, color: '#00e5ff' }}>
            M.Sc. Engineering — Industrial Automation
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Universidad Nacional de Colombia — Graduated 2025
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginTop: 4 }}>
            Automatic Modulation Classification using Deep Learning &amp; SDR
          </p>
        </div>
        <div style={{
          padding: 24, flex: '1 1 300px',
          background: 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 16,
        }}>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 8, color: '#7b2fff' }}>
            B.S. Electronic Engineering
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Universidad Nacional de Colombia — 2022
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginTop: 4 }}>
            Foundation in embedded systems, signal processing, and control theory
          </p>
        </div>
      </motion.div>
    </section>
  )
}
