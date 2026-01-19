import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <h2 className="footer-name">Shalvi Patel</h2>
        
        <div className="footer-social-section">
          <div className="footer-gradient-line"></div>
          <div className="footer-social-icons">
            <motion.a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, filter: 'drop-shadow(0 0 8px rgba(102, 126, 234, 0.8))' }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <FaGithub />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, filter: 'drop-shadow(0 0 8px rgba(102, 126, 234, 0.8))' }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <FaLinkedin />
            </motion.a>
            <motion.a
              href="https://x.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, filter: 'drop-shadow(0 0 8px rgba(102, 126, 234, 0.8))' }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <FaXTwitter />
            </motion.a>
          </div>
        </div>

        <p className="footer-quote">"The only way to do great work is to love what you do."</p>
        
        <p className="footer-copyright">
          © {currentYear} Shalvi Patel. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer

