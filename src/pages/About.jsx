import React from 'react'
import myimage from '../assets/myimage.jpeg';

function About() {
    return (
        <div className="bg-[url('https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg')] min-h-screen bg-cover bg-center px-6">

            <h1 className='text-center text-3xl sm:text-4xl font-bold text-white pt-32'>
                About
                <span className="text-cyan-400 px-3">Me</span>
            </h1>

            <div className='flex flex-col lg:flex-row items-center justify-center mt-20 lg:mt-32 gap-16 lg:gap-40'>

                {/* LEFT SIDE */}
                <div className='max-w-[500px] flex flex-col items-center text-center lg:text-left'>

                    <img
                        src={myimage}
                        alt="myimage"
                        className='rounded-full w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72'
                    />

                    <p className='text-white text-base sm:text-lg mt-8 text-justify'>
                        I am Sayantini Mukherjee, a Computer Science student passionate about Full Stack Web Development. 
                        I enjoy building responsive web applications and continuously improving my problem-solving skills 
                        through Data Structures and Algorithms.
                    </p>

                </div>

                {/* RIGHT SIDE */}
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-10'>

                    {/* EDUCATION */}
                    <div className='flex flex-col'>
                        <h1 className='text-cyan-400 text-xl font-bold'>Education Qualification</h1>

                        <div className="p-4 rounded-xl max-w-[320px] mt-2">
                            <p className="text-white text-lg mt-1"><span className="font-semibold">Degree:</span> B.Tech in CSE</p>
                            <p className="text-white text-lg mt-1"><span className="font-semibold">Institute:</span> Techno Main Salt Lake</p>
                            <p className="text-white text-lg mt-1"><span className="font-semibold">Session:</span> 2021 – 2025</p>
                            <p className="text-white text-lg mt-1"><span className="font-semibold">CGPA:</span> 7.67</p>
                        </div>
                    </div>

                    {/* COURSE */}
                    <div className='flex flex-col'>
                        <h1 className='text-cyan-400 text-xl font-bold'>Course</h1>

                        <div className="p-4 rounded-xl max-w-[320px] mt-2">
                            <p className="text-white text-lg mt-1"><span className="font-semibold">Course:</span> Full Stack (MERN)</p>
                            <p className="text-white text-lg mt-1"><span className="font-semibold">Institute:</span> Euphoria GenX</p>
                            <p className="text-white text-lg mt-1"><span className="font-semibold">Session:</span> 2025 – 2026</p>
                        </div>
                    </div>

                    {/* ACHIEVEMENTS */}
                    <div className='flex flex-col sm:col-span-2'>
                        <h1 className='text-cyan-400 text-xl font-bold'>Achievements</h1>

                        <ul className="text-white text-lg list-disc ml-5 space-y-1 mt-4">
                            <li>Solved 50+ problems on LeetCode</li>
                            <li>Built multiple full stack projects using MERN</li>
                            <li>Maintained consistent academic performance</li>
                        </ul>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default About