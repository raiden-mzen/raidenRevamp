import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import ParticleCard from '../ParticleCard';
import '../../styles/Projects.css';

const projects = [
  {
    title: 'Basic React Native Practice',
    description: 'A basic application using React Native.',
    image: '/projectImage/basicReactNative.webp',
    technologies: ['React', 'React Native', 'JavaScript', 'Expo'],
    githubLink: 'https://github.com/raiden-mzen/reactNativeBasicLogin',
  },
  {
    title: 'NEKKO SITON',
    description: 'A fullstack web system where clients can book a session in advance.',
    image: '/projectImage/nekoSiton.png',
    technologies: ['React', 'Supabase', 'JavaScript', 'PostgreSQL'],
    githubLink: 'https://github.com/raiden-mzen/nekko-Siton',
  },
  {
    title: 'Cloak Net',
    description: 'A basic login system using Android Studio.',
    image: '/projectImage/cloakNet.webp',
    technologies: ['Android Studio', 'Kotlin', 'Firebase'],
    githubLink: 'https://github.com/raiden-mzen/UserAuthen',
  },
  {
    title: 'Task Flow',
    description: 'A web application where users can login and note tasks to be done.',
    image: '/projectImage/ADV.webp',
    technologies: ['React Native', 'Firebase', 'JavaScript', 'Firestore', 'Expo'],
    githubLink: 'https://github.com/raiden-mzen/fireStorePractice',
  },
  {
    title: 'Basic Authentication App',
    description: 'A basic web app to practice user authentication using Firebase and Firestore.',
    image: '/projectImage/authenticationPrac.webp',
    technologies: ['React Native', 'Firebase', 'JavaScript', 'Firestore', 'Expo'],
    githubLink: 'https://github.com/raiden-mzen/fireStorePractice',
  },
  {
    title: 'Basic Navigation App',
    description: 'Made to practice navigation in React Native.',
    image: '/projectImage/navigationTest.webp',
    technologies: ['React Native', 'JavaScript', 'Expo'],
    githubLink: 'https://github.com/raiden-mzen/fireStorePractice',
  },
];

export function Projects() {
  return (
    <section id="projects" className="projects-container">

      {/* Scanline overlay — same as Hero */}
      <div className="projects-scanlines" aria-hidden="true" />

      {/* Section header — mirrors hero-pre-label */}
      <motion.div
        className="projects-pre-label"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="pre-line" />
        <span className="pre-text">Selected Work</span>
        <div className="pre-line-gold" />
      </motion.div>

      <motion.div
        className="projects-title-block"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <h2 className="projects-heading">
          <span className="projects-bracket">{'['}</span>
          Projects
          <span className="projects-bracket">{']'}</span>
        </h2>
        <p className="projects-subheading">A selection of projects I've built and contributed to</p>
      </motion.div>

      {/* Divider — mirrors hero-divider */}
      <motion.div
        className="projects-divider"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
      />

      {/* Grid */}
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <ParticleCard
              className="project-card cursor-target"
              particleCount={12}
              glowColor="255, 0, 60"
              enableTilt={true}
              clickEffect={true}
              enableMagnetism={true}
            >
             <div className="project-image-wrapper">
  <img
    src={project.image}
    alt={project.title}
    className="project-image"
  />

  {/* Red scanline tint on hover */}
  <div className="project-overlay">
    <a
      href={project.githubLink}
      className="project-link cursor-target"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaGithub size={20} />
      <span>View Code</span>
      <span className="btn-arrow">→</span>
    </a>
  </div>

  {/* Corner accent */}
  <div className="project-corner-tl" />
  <div className="project-corner-br" />
</div>

              <div className="project-content">
                {/* Index number — P5 flavor */}
                <span className="project-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ParticleCard>
          </motion.div>
        ))}
      </div>

    </section>
  );
}