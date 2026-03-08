import React from 'react'
import { FaPhoneAlt } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { TiLocation } from "react-icons/ti";
import { motion } from "framer-motion";
import emailjs from '@emailjs/browser';

function Contact() {

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            'service_q9b51zl',
            'template_4quuqxc',
            e.target,
            'Pfzl4_Bz1FXJiY3cu'
        )
            .then(() => {
                alert('Message sent successfully!');
                e.target.reset();
            })
            .catch(() => {
                alert('Failed to send message. Try again later.');
            });
    };

    return (
        <div className="bg-[url('https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg')] bg-cover bg-center min-h-screen px-6">

            {/* HEADER */}
            <div className='flex flex-col justify-center items-center text-center gap-5 pt-28'>
                <h1 className='text-3xl sm:text-4xl font-bold text-white'>
                    Contact <span className="text-cyan-400 px-3">Me</span>
                </h1>

                <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className='text-white text-lg sm:text-xl font-semibold'
                >
                    Let's connect and work together
                </motion.p>
            </div>

            {/* MAIN SECTION */}
            <div className='flex flex-col lg:flex-row gap-16 lg:gap-32 justify-center items-start mt-20'>

                {/* LEFT SIDE */}
                <div className="space-y-6 max-w-[500px]">

                    <p className='text-white text-base sm:text-lg text-justify'>
                        I’m a Full Stack MERN Developer building responsive, modern web applications.
                        I create clean, functional, and user-friendly solutions for personal and business projects.
                    </p>

                    <div>
                        <div className='flex items-center'>
                            <BiLogoGmail size={20} className="text-red-500" />
                            <h4 className="font-semibold text-lg text-cyan-400 px-3">Email</h4>
                        </div>

                        <p className='text-white mt-2 text-base sm:text-lg'>
                            <a href="mailto:sayantinimukherjee79@gmail.com" className='hover:underline'>
                                sayantinimukherjee79@gmail.com
                            </a>
                        </p>
                    </div>

                    <div>
                        <div className='flex items-center'>
                            <FaPhoneAlt size={19} className='text-cyan-400' />
                            <h4 className="font-semibold text-lg text-cyan-400 px-3">Phone</h4>
                        </div>

                        <p className='text-white mt-2 text-base sm:text-lg'>
                            <a href="tel:+917477618869" className='hover:underline'>
                                +91 7477618869
                            </a>
                        </p>
                    </div>

                    <div>
                        <div className='flex items-center'>
                            <TiLocation size={20} className='text-red-600' />
                            <h4 className="font-semibold text-lg text-cyan-400 px-3">Location</h4>
                        </div>

                        <p className='text-white mt-2 text-base sm:text-lg'>Kolkata, India</p>
                    </div>

                </div>

                {/* RIGHT SIDE FORM */}
                <div className='w-full max-w-xl'>

                    <h1 className='text-white font-semibold text-xl sm:text-2xl mb-6'>Contact Form</h1>

                    <form onSubmit={sendEmail} className="space-y-4 flex flex-col">

                        {/* NAME */}
                        <div className='flex flex-col sm:flex-row gap-4'>
                            <input
                                type="text"
                                name="first_name"
                                placeholder='First Name'
                                className='rounded-xl bg-black text-white px-4 py-3 w-full'
                            />
                            <input
                                type="text"
                                name="last_name"
                                placeholder='Last Name'
                                className='rounded-xl bg-black text-white px-4 py-3 w-full'
                            />
                        </div>

                        {/* PHONE + SUBJECT */}
                        <div className='flex flex-col sm:flex-row gap-4'>
                            <input
                                type="text"
                                name="phone"
                                placeholder='Phone'
                                className='rounded-xl bg-black text-white px-4 py-3 w-full'
                            />
                            <input
                                type="text"
                                name="subject"
                                placeholder='Subject'
                                className='rounded-xl bg-black text-white px-4 py-3 w-full'
                            />
                        </div>

                        {/* EMAIL */}
                        <input
                            type="email"
                            name="email"
                            placeholder='Email'
                            className='rounded-xl bg-black text-white px-4 py-3'
                        />

                        {/* MESSAGE */}
                        <textarea
                            name="message"
                            placeholder='Message'
                            rows="4"
                            className='rounded-xl bg-black text-white px-4 py-3'
                        ></textarea>

                        {/* BUTTON */}
                        <button className='bg-black py-3 text-white font-semibold rounded-xl hover:scale-105 transform duration-300'>
                            Submit
                        </button>

                    </form>

                </div>

            </div>

        </div>
    )
}

export default Contact