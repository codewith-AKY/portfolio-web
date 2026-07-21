import React from "react";
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'

const Hero = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            viewport={{ once: true }}
            id='home'
            className="min-h-screen flex items-center pt-20 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]"
        >
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
            
            {/*left side compnents */}
                <div className="md:w-1/2 mb-10 md:mb-0">

                    <h1 className="text-4xl md:text-6xl font-bold mb-4">
                        Hi, I am  <span className="text-purple ">Anil Kumar Yadav</span>
                    </h1>
                    <h2 className="text-xl sm:text-2xl md:text-4xl font-semibold mb-6 typewriter">Software Engineering Student</h2>
                    <p className="text-lg text-gray-300 mb-8">I create stunning websites, apps with modern technologies and innovative design.</p>

                    <div className="flex space-x-4">
                        <a href="#projects" className="px-6 py-3 border border-purple rounded-lg font-medium  bg-purple hover:bg-purple/20 transition decoration-purple-300 ">View Work</a>
                         <a href="#contact" className="px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition decoration-purple-300 ">Contact Me</a>
                    </div>
                </div>

                {/*right side div */}
                <div className="md:w-1/2  flex justify-center">
                    <div className="relative w-65 w-65 md:w-80 md:h-80"> 
                        <div className="basolute inset-0 rounded-full bg-gradient-to-r from-purple  opacity-70">
                            <motion.img 
                            animate={{y:[0,-20,0]}}
                            transition={{
                                duration:4,
                                repeat:Infinity,
                                repeatType:"loop",
                                ease:"easeInOut"
                            }}
                            className="relative rounded-full w-65 h-65 md:w-80 md:h-80 object-cover z-10 aimate-float" src={assets.profileImg} alt="profile"/>
                        </div>
                    </div>
                    </div>
            </div>

        </motion.div>
    )
}

export default Hero
