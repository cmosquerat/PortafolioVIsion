import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ExternalLink, Play, ChevronRight, BarChart3, Camera, Map, Eye, Globe, RotateCw, Shield } from 'lucide-react'

const BASE = import.meta.env.BASE_URL

interface ProjectData {
  id: string
  title: string
  subtitle: string
  description: string
  impact: string[]
  tech: string[]
  color: string
  icon: React.ReactNode
  logos: { src: string; alt: string }[]
  image?: string
  video?: string
  images?: { src: string; label: string }[]
  localVideo?: string
  stats?: { value: string; label: string }[]
  link?: string
  iframe?: string
}

const projects: ProjectData[] = [
  {
    id: 'toptec',
    title: 'AI Quality Inspection — TOPTEC × BIOS',
    subtitle: 'Computer Vision for Industrial Defect Detection',
    description: `Designed and deployed an AI-powered visual inspection system for TOPTEC, Colombia's leading fibro-cement manufacturer. Replaced manual quality control with real-time computer vision, detecting and classifying defective products on the production line.`,
    impact: [
      'Reduced non-conforming product waste (0.5-1% of total production cost)',
      'Eliminated manual inspection fatigue and subjective human error',
      'Real-time classification and traceability of production defects',
      'Predictive analytics integrating camera data with historical machine & lab data',
    ],
    tech: ['TensorFlow', 'OpenCV', 'ClearML', 'Jetson Nano', 'Python', 'HPC'],
    image: `${BASE}assets/foto_toptec.jpg`,
    video: 'https://www.youtube.com/embed/4h6utk3xgic?start=117',
    color: '#00e5ff',
    icon: <Eye size={20} />,
    logos: [
      { src: `${BASE}assets/logo_bios.webp`, alt: 'BIOS' },
      { src: `${BASE}assets/logo_toptec.png`, alt: 'TOPTEC' },
    ],
  },
  {
    id: 'efigas',
    title: 'Proyecto TEA — EFIGAS',
    subtitle: '360° Camera Vision for Gas Distribution Intelligence',
    description: `Built a computer vision pipeline using 360° cameras to detect houses, doors, and gas meters across Colombia's coffee region. This system identifies potential clients and updates EFIGAS's property database, dramatically improving sales team effectiveness.`,
    impact: [
      '100,000+ properties inferred, ~70,000 houses detected',
      '480 km of roads recorded, 2,900+ videos processed',
      '70% coverage of main cities in the Eje Cafetero',
      '11% sales effectiveness — exceptional for door-to-door gas installations',
    ],
    stats: [
      { value: '100K', label: 'Properties' },
      { value: '480', label: 'Km Recorded' },
      { value: '2.9K', label: 'Videos' },
      { value: '11%', label: 'Sales Rate' },
    ],
    tech: ['Computer Vision', 'Python', 'Folium', 'GeoJSON', '360° Cameras', 'Deep Learning'],
    images: [
      { src: `${BASE}assets/deteccion_de_casas.jpg`, label: 'House Detection' },
      { src: `${BASE}assets/deteccion_de_contadores.jpg`, label: 'Meter Detection' },
      { src: `${BASE}assets/deteccion_de_puertas.jpg`, label: 'Door Detection' },
    ],
    localVideo: `${BASE}assets/video_proyecto_efigas.mp4`,
    color: '#7b2fff',
    icon: <Camera size={20} />,
    logos: [
      { src: `${BASE}assets/logo_efigas.png`, alt: 'EFIGAS' },
    ],
  },
  {
    id: 'recorrido',
    title: 'Virtual Campus Tour — UNAL',
    subtitle: 'Immersive 360° University Experience',
    description: `Contributed to the development of an interactive 360° virtual tour for Universidad Nacional de Colombia, Manizales campus. The platform enables prospective students and visitors to explore the campus remotely with an immersive web-based experience.`,
    impact: [
      'Interactive 360° panoramic views of the entire campus',
      'Accessible from any device via web browser',
      'Supports university recruitment and accessibility initiatives',
    ],
    tech: ['360° Photography', 'Web Development', 'Three.js', 'Interactive Media'],
    link: 'https://tour360.manizales.unal.edu.co/',
    iframe: 'https://tour360.manizales.unal.edu.co/',
    color: '#ff2d87',
    icon: <Map size={20} />,
    logos: [
      { src: `${BASE}assets/logo_unal.png`, alt: 'UNAL' },
    ],
  },
  {
    id: 'tbusco',
    title: 'TBusco LATAM',
    subtitle: 'Real-time Background Verification Platform for Latin America',
    description: `Architected and built the fullstack platform for TBusco LATAM — the leading identity validation, criminal history, and sanctions list verification service across Latin America. The platform delivers instant background checks powered by advanced search algorithms and multi-source data aggregation, serving 2,500+ active users.`,
    impact: [
      '200K+ monthly visitors with high conversion rates',
      '300 active paid subscriptions generating recurring revenue',
      '150K+ background searches processed through the platform',
      'Sub-second response times for real-time identity verification across LATAM databases',
    ],
    stats: [
      { value: '200K', label: 'Monthly Visitors' },
      { value: '300', label: 'Subscriptions' },
      { value: '150K+', label: 'Searches' },
      { value: '2.5K+', label: 'Users' },
    ],
    tech: ['React', 'Django', 'PostgreSQL', 'GCP', 'REST API', 'Docker', 'CI/CD'],
    link: 'https://tbuscolatam.com/',
    color: '#22c55e',
    icon: <Shield size={20} />,
    logos: [],
  },
]

function ProjectCard({ project, index }: { project: ProjectData; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeImg, setActiveImg] = useState(0)
  const [showVideo, setShowVideo] = useState(false)
  const [showIframe, setShowIframe] = useState(false)

  const hasVideo = !!(project.video || project.localVideo)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      style={{
        background: 'rgba(255,255,255,0.02)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 24,
        overflow: 'hidden',
        transition: 'border-color 0.4s',
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = `${project.color}25`}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
    >
      {/* Main media area */}
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#0a0a1a',
      }}>
        {/* Video / iframe */}
        {showVideo && project.video && (
          <div style={{ position: 'relative', paddingTop: '56.25%' }}>
            <iframe
              src={project.video}
              title={project.title}
              style={{
                position: 'absolute', top: 0, left: 0,
                width: '100%', height: '100%', border: 'none',
              }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}

        {showVideo && project.localVideo && !project.video && (
          <video
            controls
            autoPlay
            muted
            playsInline
            preload="auto"
            style={{ width: '100%', display: 'block', background: '#000' }}
          >
            <source src={project.localVideo} type="video/mp4" />
          </video>
        )}

        {showIframe && project.iframe && (
          <div style={{ position: 'relative', height: 420 }}>
            <iframe
              src={project.iframe}
              title={project.title}
              style={{ width: '100%', height: '100%', border: 'none' }}
              allow="accelerometer; gyroscope"
            />
            <div style={{
              position: 'absolute', top: 12, right: 12,
            }}>
              <a href={project.link} target="_blank" rel="noopener noreferrer" style={{
                padding: '6px 12px', borderRadius: 8,
                background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
                border: `1px solid ${project.color}40`,
                color: project.color, fontSize: '0.7rem',
                fontFamily: 'var(--font-mono)',
                display: 'flex', alignItems: 'center', gap: 4,
                textDecoration: 'none',
              }}>
                <ExternalLink size={12} /> Full Screen
              </a>
            </div>
          </div>
        )}

        {/* Default preview when nothing is active */}
        {!showVideo && !showIframe && (
          <div style={{ position: 'relative', height: 320 }}>
            {project.image && (
              <img
                src={project.image}
                alt={project.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}

            {project.images && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImg}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    width: '100%', height: '100%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: '#0a0a1a',
                  }}
                >
                  <img
                    src={project.images[activeImg].src}
                    alt={project.images[activeImg].label}
                    style={{
                      maxWidth: '100%', maxHeight: '100%',
                      objectFit: 'contain',
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            )}

            {!project.image && !project.images && project.iframe && (
              <div style={{
                width: '100%', height: '100%',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                background: `linear-gradient(135deg, ${project.color}08 0%, rgba(123,47,255,0.08) 50%, rgba(0,229,255,0.05) 100%)`,
                gap: 12, padding: 24,
              }}>
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: `${project.color}15`, border: `2px solid ${project.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Globe size={28} strokeWidth={1.5} style={{ color: project.color }} />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>
                    360° Virtual Tour
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Universidad Nacional de Colombia — Manizales
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 20, marginTop: 4 }}>
                  {['Panoramic Views', 'Interactive', 'Multi-Campus'].map((label) => (
                    <div key={label} style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      fontSize: '0.7rem', color: 'var(--text-tertiary)',
                      fontFamily: 'var(--font-mono)',
                    }}>
                      <RotateCw size={10} style={{ color: project.color }} />
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!project.image && !project.images && !project.iframe && project.link && (
              <div style={{
                width: '100%', height: '100%',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                background: `linear-gradient(135deg, ${project.color}08 0%, rgba(123,47,255,0.06) 50%, rgba(0,229,255,0.04) 100%)`,
                gap: 12, padding: 24,
              }}>
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: `${project.color}15`, border: `2px solid ${project.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Shield size={28} strokeWidth={1.5} style={{ color: project.color }} />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>
                    Background Verification Platform
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Identity & Sanctions Verification — Latin America
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 20, marginTop: 4 }}>
                  {['Real-time', '200K Visitors/mo', 'Multi-Country'].map((label) => (
                    <div key={label} style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      fontSize: '0.7rem', color: 'var(--text-tertiary)',
                      fontFamily: 'var(--font-mono)',
                    }}>
                      <RotateCw size={10} style={{ color: project.color }} />
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Overlay badges */}
            <div style={{
              position: 'absolute', top: 16, left: 16,
              display: 'flex', gap: 8, alignItems: 'center',
            }}>
              <div style={{
                padding: '6px 12px', borderRadius: 8,
                background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
                border: `1px solid ${project.color}30`,
                fontSize: '0.7rem', fontFamily: 'var(--font-mono)',
                color: project.color,
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
                {project.icon}
                {project.id === 'toptec' ? 'BIOS × TOPTEC' :
                 project.id === 'efigas' ? 'EFIGAS' :
                 project.id === 'tbusco' ? 'TBUSCO LATAM' : 'UNAL'}
              </div>
            </div>

            {/* Logos overlay */}
            <div style={{
              position: 'absolute', top: 16, right: 16,
              display: 'flex', gap: 10, alignItems: 'center',
            }}>
              {project.logos.map((logo) => (
                <div key={logo.alt} style={{
                  height: 36, padding: '4px 8px', borderRadius: 8,
                  background: 'rgba(255,255,255,0.9)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <img src={logo.src} alt={logo.alt} style={{
                    height: '100%', width: 'auto', objectFit: 'contain',
                  }} />
                </div>
              ))}
            </div>

            {/* Play button */}
            {hasVideo && (
              <button
                onClick={() => setShowVideo(true)}
                style={{
                  position: 'absolute', top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 64, height: 64, borderRadius: '50%',
                  background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
                  border: `2px solid ${project.color}50`,
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: project.color, zIndex: 5,
                  transition: 'transform 0.2s, background 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.1)'
                  e.currentTarget.style.background = 'rgba(0,0,0,0.7)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)'
                  e.currentTarget.style.background = 'rgba(0,0,0,0.5)'
                }}
              >
                <Play size={24} fill={project.color} />
              </button>
            )}

            {/* Launch tour button — only for iframe projects, placed at bottom of preview */}
            {!hasVideo && project.iframe && (
              <div style={{
                position: 'absolute', bottom: 20, left: '50%',
                transform: 'translateX(-50%)', zIndex: 5,
              }}>
                <button
                  onClick={() => setShowIframe(true)}
                  style={{
                    padding: '10px 24px', borderRadius: 10,
                    background: `${project.color}20`, backdropFilter: 'blur(12px)',
                    border: `1px solid ${project.color}40`,
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 8,
                    color: project.color, fontSize: '0.8rem', fontWeight: 600,
                    fontFamily: 'var(--font-display)',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = `${project.color}35`}
                  onMouseLeave={(e) => e.currentTarget.style.background = `${project.color}20`}
                >
                  <Globe size={16} /> Launch Live Tour
                </button>
              </div>
            )}

            {/* Image selector tabs */}
            {project.images && (
              <div style={{
                position: 'absolute', bottom: 16, left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex', gap: 8, zIndex: 4,
              }}>
                {project.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} style={{
                    padding: '6px 12px', borderRadius: 8,
                    background: i === activeImg ? `${project.color}30` : 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(8px)',
                    border: `1px solid ${i === activeImg ? project.color + '50' : 'rgba(255,255,255,0.1)'}`,
                    color: i === activeImg ? project.color : 'var(--text-secondary)',
                    fontSize: '0.7rem', fontFamily: 'var(--font-mono)',
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}>{img.label}</button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Image thumbnails always visible below when video/iframe is active */}
      {(showVideo || showIframe) && project.images && (
        <div style={{
          display: 'flex', gap: 2, padding: 2,
          background: 'rgba(0,0,0,0.3)',
        }}>
          {project.images.map((img, i) => (
            <div key={i} style={{
              flex: 1, height: 90, position: 'relative', overflow: 'hidden',
              cursor: 'pointer',
              border: i === activeImg ? `2px solid ${project.color}` : '2px solid transparent',
            }} onClick={() => {
              setActiveImg(i)
              setShowVideo(false)
              setShowIframe(false)
            }}>
              <img src={img.src} alt={img.label} style={{
                width: '100%', height: '100%', objectFit: 'cover',
              }} />
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '4px 8px',
                background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                fontSize: '0.6rem', fontFamily: 'var(--font-mono)',
                color: 'var(--text-secondary)',
              }}>{img.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* If single image project has video active, show the image as thumbnail */}
      {showVideo && project.image && (
        <div style={{
          display: 'flex', gap: 2, padding: 2,
          background: 'rgba(0,0,0,0.3)',
        }}>
          <div style={{
            height: 90, width: 160, position: 'relative', overflow: 'hidden',
            cursor: 'pointer', borderRadius: 4,
          }} onClick={() => setShowVideo(false)}>
            <img src={project.image} alt={project.title} style={{
              width: '100%', height: '100%', objectFit: 'cover',
            }} />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: '4px 8px',
              background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
              fontSize: '0.6rem', fontFamily: 'var(--font-mono)',
              color: 'var(--text-secondary)',
            }}>Back to preview</div>
          </div>
          {/* Logos row when video is active */}
          <div style={{
            flex: 1, display: 'flex', alignItems: 'center',
            justifyContent: 'flex-end', gap: 12, padding: '0 16px',
          }}>
            {project.logos.map((logo) => (
              <div key={logo.alt} style={{
                height: 32, padding: '4px 8px', borderRadius: 6,
                background: 'rgba(255,255,255,0.9)',
                display: 'flex', alignItems: 'center',
              }}>
                <img src={logo.src} alt={logo.alt} style={{
                  height: '100%', width: 'auto', objectFit: 'contain',
                }} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Content */}
      <div style={{ padding: '28px 28px 32px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          marginBottom: 16,
        }}>
          <div style={{ flex: 1 }}>
            <h3 style={{
              fontSize: '1.4rem', fontWeight: 700, marginBottom: 4,
              letterSpacing: '-0.02em',
            }}>{project.title}</h3>
            <p style={{
              fontSize: '0.9rem', color: project.color, fontWeight: 500,
            }}>{project.subtitle}</p>
          </div>
        </div>

        <p style={{
          fontSize: '0.9rem', color: 'var(--text-secondary)',
          lineHeight: 1.7, marginBottom: 20,
        }}>{project.description}</p>

        {project.stats && (
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 12, marginBottom: 20, padding: 16,
            background: 'rgba(255,255,255,0.02)',
            borderRadius: 12, border: '1px solid rgba(255,255,255,0.05)',
          }}>
            {project.stats.map((s) => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '1.3rem', fontWeight: 700, color: project.color,
                }}>{s.value}</div>
                <div style={{
                  fontSize: '0.65rem', color: 'var(--text-tertiary)',
                  fontFamily: 'var(--font-mono)', textTransform: 'uppercase',
                  letterSpacing: '0.05em', marginTop: 2,
                }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginBottom: 20 }}>
          <div style={{
            fontSize: '0.75rem', fontFamily: 'var(--font-mono)',
            color: 'var(--text-tertiary)', textTransform: 'uppercase',
            letterSpacing: '0.1em', marginBottom: 10,
          }}>Key Results</div>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {project.impact.map((item, i) => (
              <li key={i} style={{
                display: 'flex', alignItems: 'flex-start', gap: 8,
                fontSize: '0.85rem', color: 'var(--text-secondary)',
                lineHeight: 1.5,
              }}>
                <ChevronRight size={14} style={{
                  color: project.color, marginTop: 3, flexShrink: 0,
                }} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', flexWrap: 'wrap', gap: 12,
        }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {project.tech.map((t) => (
              <span key={t} style={{
                padding: '4px 10px', borderRadius: 6,
                fontSize: '0.7rem', fontFamily: 'var(--font-mono)',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--text-secondary)',
              }}>{t}</span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 16px', borderRadius: 8,
                background: `${project.color}15`,
                border: `1px solid ${project.color}25`,
                color: project.color, fontSize: '0.8rem', fontWeight: 500,
                transition: 'background 0.2s', textDecoration: 'none',
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = `${project.color}25`}
              onMouseLeave={(e) => e.currentTarget.style.background = `${project.color}15`}
              >
                Visit Project <ExternalLink size={14} />
              </a>
            )}

            {project.localVideo && !showVideo && (
              <button onClick={() => setShowVideo(true)} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 16px', borderRadius: 8,
                background: `${project.color}15`,
                border: `1px solid ${project.color}25`,
                color: project.color, fontSize: '0.8rem', fontWeight: 500,
                cursor: 'pointer', transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = `${project.color}25`}
              onMouseLeave={(e) => e.currentTarget.style.background = `${project.color}15`}
              >
                <Play size={14} /> Watch Demo
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="section" style={{ zIndex: 1, position: 'relative' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ marginBottom: 56 }}
      >
        <span className="section-label">
          <BarChart3 size={14} /> Portfolio
        </span>
        <h2 className="section-title">
          Featured <span className="accent-text">Projects</span>
        </h2>
        <p className="section-subtitle">
          Real-world computer vision and automation systems deployed in production environments.
        </p>
      </motion.div>

      <div style={{
        display: 'flex', flexDirection: 'column', gap: 32,
      }}>
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
