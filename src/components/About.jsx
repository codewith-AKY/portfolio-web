 
import React from "react"
import { motion } from 'framer-motion'
import profileA from "../assets/profileA.jpg";
import { aboutInfo } from '../assets/assets'

const About=()=>{
    return(
        <motion.div
        initial={{opacity:0,y:50}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:0.6, ease:'easeOut'}}
        viewport={{once:true}}
        id='about'
        className='py-20 bg-dark-200'
        >
            <div className="container mx-0 px-6 flex flex-col">
                {/* Heading */}
                <h2 className="text-3xl font-bold text-center mb-4">About
                <span className="text-purple">Me</span>
                </h2>
                <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
                    Get to know more about my backgoround and passion
                </p>


                {/* image plus my journey */}
                <div className="flex flex-col md:flex-row items-center gap-12">

                    <div className="md:w-1/2 rounded-2xl overflow-hidden">

                    <motion.img 
                      initial={{opacity:0,y:50}}
                      whileInView={{opacity:1,y:0}}
                     transition={{duration:0.6, ease:'easeOut'}}
                     viewport={{once:false,amount:0.2}}
                     className="w-full object-cover min-h-[280px] max-h[20px]"
                     src={profileA} alt="Profile"
                    
                    />
                    </div>

                    <motion.div
                    initial={{opacity:0,y:50}}
                      whileInView={{opacity:1,y:0}}
                     transition={{duration:0.9, ease:'easeOut'}}
                     viewport={{once:false,amount:0.2}}
                     className="md:w-1/2 "
                    >

                        <div className="rounded-2xl p-8 flex flex-col">
                            <h3 className="text-2xl font-semibold mb-6 text-xl">My Journey</h3>
                            <p className="text-gray-300 text-sm sm:text-base md:text-lg">I'm Anil Kumar Yadav, a Software Engineering student with a strong passion for technology, programming, and creating impactful digital solutions. I enjoy transforming ideas into functional and user-friendly applications while continuously expanding my knowledge of modern software development. My interests span across full-stack web development, mobile app development, UI/UX design, cloud technologies, and emerging innovations in the tech industry.</p>
                            <br></br><p className="text-gray-300 text-sm sm:text-base md:text-lg">  I have experience working with technologies such as HTML, CSS, JavaScript, React, Next.js, Node.js, PHP, MySQL, Firebase, and Flutter. Through academic and personal projects, I have developed skills in frontend and backend development, database management, authentication systems, and responsive design. I am committed to continuous learning, solving real-world problems through technology, and building high-quality applications that deliver meaningful experiences to users.</p>


                            {/* Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
                                {aboutInfo.map((data, index)=>(
                                    <div key={index} className="bg-dark-300 rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer">
                                        <div className="text-purple text-4xl mb-4">
                                            <data.icon/>
                                        </div>
                                        <h3 className="text-xl font-semibold mb-3">{data.title}</h3>
                                        <p className="text-gray-400">{data.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

        </motion.div>
    )
}

export default About;

