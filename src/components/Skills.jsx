import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  FaCode,
  FaTerminal,
  FaServer,
  FaDatabase,
  FaTools,
} from 'react-icons/fa'
import { SiTensorflow } from 'react-icons/si'
import './Skills.css'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const skills = [
    { 
      name: 'Frontend Development', 
      icon: FaCode, 
      color: '#61dafb',
      description: 'Building responsive and interactive user interfaces with modern frameworks.',
      tags: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Responsive UI']
    },
    { 
      name: 'Backend Development', 
      icon: FaServer, 
      color: '#339933',
      description: 'Creating robust server-side applications and RESTful APIs.',
      tags: ['Node.js', 'Express', 'REST API', 'Authentication']
    },
    { 
      name: 'Database Management', 
      icon: FaDatabase, 
      color: '#336791',
      description: 'Designing and optimizing databases for performance and scalability.',
      tags: ['MongoDB', 'MySQL', 'PostgreSQL', 'Mongoose']
    },
    { 
      name: 'AI / Machine Learning', 
      icon: SiTensorflow, 
      color: '#ff6f00',
      description: 'Applying machine learning techniques for data analysis and intelligent solutions.',
      tags: ['Python', 'NumPy', 'Pandas', 'Data Preprocessing']
    },
    { 
      name: 'Tools & Technologies', 
      icon: FaTools, 
      color: '#667eea',
      description: 'Tools and workflows used for development, testing, and collaboration.',
      tags: ['Git', 'GitHub', 'Postman', 'VS Code']
    },
    { 
      name: 'Languages', 
      icon: FaTerminal, 
      color: '#f97316',
      description: 'Programming languages used for building efficient and scalable software solutions.',
      tags: ['C', 'C++', 'Java']
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        type: 'spring',
        stiffness: 100,
      },
    },
  }

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            <span className="title-white">My</span>{' '}
            <span className="title-accent">Skills</span>
          </h2>
          <p className="section-subtitle">Technologies I work with to bring ideas to life</p>
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <motion.div
                key={index}
                className="skill-card"
                variants={cardVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="skill-icon" style={{ color: skill.color }}>
                  <Icon size={40} />
                </div>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-description">{skill.description}</p>
                <div className="skill-tags">
                  {skill.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="skill-tag">{tag}</span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

