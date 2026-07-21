import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'

const Navbar = () => {
    const [showMenu,setShowMenu]=useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const navLinks = [
        { label: 'Home', id: 'home' },
        { label: 'About', id: 'about' },
        { label: 'Skills', id: 'skills' },
        { label: 'Projects', id: 'projects' },
        { label: 'Contact', id: 'contact' },
    ];

    const scrollToSection = (id) => {
        const section = document.getElementById(id);

        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            window.history.replaceState(null, '', `/#${id}`);
        }
    };

    const handleNavClick = (e, id) => {
        e.preventDefault();
        setShowMenu(false);

        if (location.pathname !== '/') {
            navigate(`/#${id}`);
            return;
        }

        scrollToSection(id);
    };

    useEffect(() => {
        if (location.pathname !== '/' || !location.hash) {
            return;
        }

        const id = location.hash.replace('#', '');
        const timeout = setTimeout(() => scrollToSection(id), 0);

        return () => clearTimeout(timeout);
    }, [location]);

    return (
        <nav className='fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg '>
            <div className='container mx-auto flex justify-between items-center'>
                 <div>
                    <a onClick={(e) => handleNavClick(e, 'home')} href="/#home" className='text-3xl font-bold text-white'>Anil
                        <span className='text-purple'>Dev</span>
                        <div className='w-4 h-4 bg-purple rounded-full'></div>
                    </a>
                 </div>
                 <div className='hidden md:flex space-x-10'>
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            onClick={(e) => handleNavClick(e, link.id)}
                            href={`/#${link.id}`}
                            className='relative text-white/80 transition duration-300 hover:text-purple group'
                        >
                            <span>{link.label}</span>
                            <span className='absolute left-0 bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                        </a>
                    ))}

                    <a href="/my-cv.pdf" download className="relative text-white/80  bg-purple/500 transiton duration-300 hover:text-purple group "
                     >
                     <span>Get My CV</span>
                     <span className='absolute left-0 bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>
                   
                 </div>
                {/*Mobile Button */}
                 <div className='md:hidden'>
                    {
                        showMenu?
                         <FaTimes  onClick={()=>setShowMenu(!showMenu)}className='text-2xl cursor-pointer'/>:

                       <FaBars  onClick={()=>setShowMenu(!showMenu)}className='text-2xl cursor-pointer'/>
                    }
                   
                 </div>

            </div>
            {/*Mobile Menu */}
            {
                showMenu &&(
                    <div className='md:hidden mt-4 bg-dark-300 h-screen rounded- lg p-4 flex flex-col space-y-4 text-center justify-center'>
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            onClick={(e) => handleNavClick(e, link.id)}
                            href={`/#${link.id}`}
                            className='relative text-white/80 transition duration-300 hover:text-purple group'
                        >
                            <span>{link.label}</span>
                            <span className='absolute left-0 bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                        </a>
                    ))}

                    <a onClick={()=>setShowMenu(!showMenu)}  href="/my-cv.pdf" download className="relative text-white/80  bg-purple/500 transiton duration-300 hover:text-purple group"
                     >
                     <span>Get My CV</span>
                     <span className='absolute left-0 bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>
                   
                    </div>
                )
            }
        </nav>
    )
}

export default Navbar
