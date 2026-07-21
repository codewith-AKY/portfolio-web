import React from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaLinkedin, FaGithub, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="bg-dark-200 text-white pt-16 pb-8"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* TOP SECTION */}
        <div className="grid md:grid-cols-3 gap-10 border-b border-gray-700 pb-10">

          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold">
              Anil<span className="text-purple">Dev</span>
            </h2>
            <p className="text-gray-400 mt-3">
              Building modern, responsive and high-performance web applications.
            </p>
          </div>

         

          {/* SOCIAL ICONS */}
          <div className="text-center">
            <h3 className="text-2xl font-bold relative inline-block
  after:content-[''] after:absolute after:left-0 after:-bottom-1
  after:h-[3px] after:w-full after:bg-purple-500
  after:rounded-full">Connect</h3>

            <div className="flex gap-4 text-2xl   mt-5 flex-cols items-center justify-center">

              <a
                href="https://github.com/codewith-AKY"
                target="_blank"
                className="hover:text-purple transition transform hover:scale-110"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/anilyadav105/"
                target="_blank"
                className="hover:text-purple transition transform hover:scale-110"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://www.instagram.com/_anilyadav10/"
                target="_blank"
                className="hover:text-purple transition transform hover:scale-110"
              >
                <FaInstagram />
              </a>

              <a
                href="https://facebook.com/anilyadav1065"
                target="_blank"
                className="hover:text-purple transition transform hover:scale-110"
              >
                <FaFacebook />
              </a>

            </div>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          © {new Date().getFullYear()} AnilDev. All rights reserved.
        </div>

      </div>
    </motion.footer>
  );
};

export default Footer;