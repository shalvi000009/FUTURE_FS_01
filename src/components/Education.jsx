import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import './Education.css'

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const educationData = [
    {
      title: 'B.Tech in Information Technology',
      institute: 'CHARUSAT University',
      duration: '2024 – 2028',
      description: 'Currently pursuing Bachelor of Technology in Information Technology at CHARUSAT University. Gaining strong knowledge in programming, data structures, databases, and full-stack web development. Actively working on academic projects and continuously improving problem-solving and software development skills.',
      badges: ['Data Structures', 'Web Development', 'DBMS', 'Software Engineering']
    },
    {
      title: 'GSEB (XII) – Science',
      institute: 'Phoenix Institute',
      duration: 'june 2023 – Mar 2024',
      score: '82%',
      description: 'Completed higher secondary education under the GSEB board with a science background. Studied Mathematics, Physics, and Computer-related subjects which helped build analytical thinking and strengthened interest in technology and programming.',
      badges: ['Mathematics', 'Physics', 'Computer Science']
    },
    {
      title: 'GSEB (X)',
      institute: 'Sarwa Mangal School',
      duration: 'june 2021 – mar 2022',
      score: '88%',
      description: 'Completed secondary education with excellent academic performance. Built a strong foundation in science and mathematics, developed logical thinking, discipline, and a growing interest in technical and problem-solving subjects.',
      badges: ['Science', 'Mathematics', 'Fundamentals']
    }
  ]

  return (
    <section id="education" className="education" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            <span className="title-white">My</span>{' '}
            <span className="title-accent">Education</span>
          </h2>
          <p className="section-subtitle">My academic journey and qualifications</p>
        </motion.div>

        <div className="education-timeline">
          <div className="timeline-line"></div>
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              className={`education-item ${index % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-dot"></div>
              <motion.div 
                className="education-content glass-card"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="education-header">
                  <h3 className="education-title">{edu.title}</h3>
                  <span className="education-duration">{edu.duration}</span>
                </div>
                <h4 className="education-institute">{edu.institute}</h4>
                {edu.score && (
                  <div className="education-score">
                    Score: <span className="score-highlight">{edu.score}</span>
                  </div>
                )}
                <p className="education-description">{edu.description}</p>
                <div className="education-badges">
                  {edu.badges.map((badge, bIndex) => (
                    <span key={bIndex} className="education-badge">{badge}</span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
