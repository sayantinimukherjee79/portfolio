import React from "react";
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaBootstrap } from "react-icons/fa";
import { SiJavascript, SiMongodb, SiExpress, SiTailwindcss } from "react-icons/si";

function Myskill() {
  return (
    <section className="relative text-white py-24 bg-[url('https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg')] bg-cover bg-center min-h-screen">

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative">
        <h2 className="text-4xl font-bold text-center mb-16">
          My <span className="text-cyan-400">Skills</span>
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-6">

          {/* HTML */}
          <div className="p-4">
            <div className="flex justify-between mb-3 items-center text-lg">
              <div className="flex items-center gap-3">
                <FaHtml5 className="text-orange-500 text-3xl" />
                <span>HTML - 5</span>
              </div>
              <span>90%</span>
            </div>
            <div className="w-full bg-slate-700 h-4 rounded-full">
              <div className="bg-cyan-400 h-4 rounded-full w-[90%]"></div>
            </div>
          </div>

          {/* CSS */}
          <div className="p-4">
            <div className="flex justify-between mb-3 items-center text-lg">
              <div className="flex items-center gap-3">
                <FaCss3Alt className="text-blue-500 text-3xl" />
                <span>CSS - 3</span>
              </div>
              <span>80%</span>
            </div>
            <div className="w-full bg-slate-700 h-4 rounded-full">
              <div className="bg-cyan-400 h-4 rounded-full w-[80%]"></div>
            </div>
          </div>

          {/* JavaScript */}
          <div className="p-4">
            <div className="flex justify-between mb-3 items-center text-lg">
              <div className="flex items-center gap-3">
                <SiJavascript className="text-yellow-400 text-3xl" />
                <span>JavaScript</span>
              </div>
              <span>80%</span>
            </div>
            <div className="w-full bg-slate-700 h-4 rounded-full">
              <div className="bg-cyan-400 h-4 rounded-full w-[60%]"></div>
            </div>
          </div>

          {/* React */}
          <div className="p-4">
            <div className="flex justify-between mb-3 items-center text-lg">
              <div className="flex items-center gap-3">
                <FaReact className="text-cyan-400 text-3xl" />
                <span>React</span>
              </div>
              <span>80%</span>
            </div>
            <div className="w-full bg-slate-700 h-4 rounded-full">
              <div className="bg-cyan-400 h-4 rounded-full w-[60%]"></div>
            </div>
          </div>

          {/* Tailwind */}
          <div className="p-4">
            <div className="flex justify-between mb-3 items-center text-lg">
              <div className="flex items-center gap-3">
                <SiTailwindcss className="text-cyan-400 text-3xl" />
                <span>Tailwind CSS</span>
              </div>
              <span>70%</span>
            </div>
            <div className="w-full bg-slate-700 h-4 rounded-full">
              <div className="bg-cyan-400 h-4 rounded-full w-[70%]"></div>
            </div>
          </div>

          {/* Node */}
          <div className="p-4">
            <div className="flex justify-between mb-3 items-center text-lg">
              <div className="flex items-center gap-3">
                <FaNodeJs className="text-green-500 text-3xl" />
                <span>Node.js</span>
              </div>
              <span>55%</span>
            </div>
            <div className="w-full bg-slate-700 h-4 rounded-full">
              <div className="bg-cyan-400 h-4 rounded-full w-[55%]"></div>
            </div>
          </div>

          {/* Express */}
          <div className="p-4">
            <div className="flex justify-between mb-3 items-center text-lg">
              <div className="flex items-center gap-3">
                <SiExpress className="text-gray-300 text-3xl" />
                <span>Express.js</span>
              </div>
              <span>55%</span>
            </div>
            <div className="w-full bg-slate-700 h-4 rounded-full">
              <div className="bg-cyan-400 h-4 rounded-full w-[55%]"></div>
            </div>
          </div>

          {/* MongoDB */}
          <div className="p-4">
            <div className="flex justify-between mb-3 items-center text-lg">
              <div className="flex items-center gap-3">
                <SiMongodb className="text-green-500 text-3xl" />
                <span>MongoDB</span>
              </div>
              <span>50%</span>
            </div>
            <div className="w-full bg-slate-700 h-4 rounded-full">
              <div className="bg-cyan-400 h-4 rounded-full w-[50%]"></div>
            </div>
          </div>

          {/* Bootstrap */}
          <div className="p-4">
            <div className="flex justify-between mb-3 items-center text-lg">
              <div className="flex items-center gap-3">
                <FaBootstrap className="text-purple-500 text-3xl" />
                <span>Bootstrap</span>
              </div>
              <span>65%</span>
            </div>
            <div className="w-full bg-slate-700 h-4 rounded-full">
              <div className="bg-cyan-400 h-4 rounded-full w-[65%]"></div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Myskill;