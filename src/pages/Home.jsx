import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { BiLogoGmail } from "react-icons/bi";
import { FaGithub } from "react-icons/fa";
import { BiDownArrowAlt } from "react-icons/bi";
import myimage from '../assets/myimage.jpeg';
import cv from '../assets/Sayantini_cv.pdf';
import { motion } from "framer-motion";

function Home() {

    const text = "Full Stack Developer (MERN Stack)";

    return (
        <div className="flex flex-col lg:flex-row items-center justify-center min-h-screen gap-12 lg:gap-36 px-6 lg:px-0 bg-[url('https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg')] bg-cover bg-center">

            {/* IMAGE (first on mobile) */}
            <div className="order-1 lg:order-2">
                <img
                    src={myimage}
                    alt="myimage"
                    className="rounded-full w-48 h-48 sm:w-56 sm:h-56 lg:w-72 lg:h-72"
                />
            </div>

            {/* TEXT CONTENT */}
            <div className='w-full max-w-[600px] order-2 lg:order-1 text-center lg:text-left'>

                <h1 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-white'>
                    SAYANTINI MUKHERJEE
                </h1>

                <h1 className='text-lg lg:text-2xl font-semibold mt-3 text-white'>
                    And I am a
                    <span className='text-blue-500 px-2 text-lg lg:text-2xl font-bold'>
                        {text.split(" ").map((word, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.4 }}
                                className="inline-block mr-2"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </span>
                </h1>

                <p className='text-sm sm:text-base lg:text-xl mt-5 text-white text-justify lg:text-left'>
                    Full Stack Developer with a strong interest in building responsive and scalable web applications using HTML, CSS, JavaScript, React, Tailwind CSS, Bootstrap, Node.js, and Express.js. Passionate about problem solving, clean code, and continuously learning to improve development skills.
                </p>

                {/* SOCIAL ICONS */}
                <div className='flex flex-wrap justify-center lg:justify-start gap-6 mt-10'>

                    <FaFacebook size={36} className='bg-blue-300 rounded-full p-1 hover:scale-105 transform duration-300' />

                    <a href="https://www.linkedin.com/in/sayantini-mukherjee-a150b430a/" target='_blank' rel="noopener noreferrer">
                        <FaLinkedin size={36} className='bg-blue-300 rounded-full p-1 hover:scale-105 transform duration-300' />
                    </a>

                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=sayantinimukherjee79@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <BiLogoGmail size={36} className='bg-blue-300 rounded-full p-1 hover:scale-105 transform duration-300' />
                    </a>

                    <a href="https://github.com/sayantinimukherjee79" target='_blank' rel="noopener noreferrer">
                        <FaGithub size={36} className='bg-blue-300 rounded-full p-1 hover:scale-105 transform duration-300' />
                    </a>

                </div>

                {/* BUTTONS */}
                <div className='flex flex-col sm:flex-row justify-center lg:justify-start gap-5 mt-10'>

                    <a
                        href={cv}
                        target='_blank'
                        rel="noopener noreferrer"
                        className='bg-blue-200 rounded-2xl px-6 py-3 text-base lg:text-xl font-semibold hover:scale-105 transform duration-300'
                    >
                        Check CV
                    </a>

                    <a
                        href={cv}
                        download
                        className='bg-blue-200 rounded-2xl px-6 py-3 text-base lg:text-xl font-semibold flex items-center justify-center gap-2 hover:scale-105 transform duration-300'
                    >
                        Download CV
                        <BiDownArrowAlt size={26} />
                    </a>

                </div>

            </div>

        </div>
    )
}

export default Home