import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../assets/assets'
import { FaArrowLeft } from 'react-icons/fa'

const AllProjects = () => {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{opacity: 0, y: 20}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.5}}
      className="min-h-screen bg-dark-100 pt-24 pb-20"
    >
      <div className="container mx-auto px-6">
        <button 
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 mb-12 text-purple hover:text-purple-400 transition duration-300"
        >
          <FaArrowLeft /> Back to Home
        </button>

        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          All <span className="text-purple">Projects</span>
        </h1>
        <p className="text-gray-400 mb-16 text-lg">
          Explore all of my projects and work
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: index * 0.1}}
              viewport={{once: true}}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default AllProjects
