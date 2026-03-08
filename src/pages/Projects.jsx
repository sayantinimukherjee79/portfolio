import React from 'react';
import buyNest from '../assets/buyNest.png';
import skintreatment from '../assets/skintreatment.png';

function Projects() {

  // Array of project objects

  const projects = [
    {
      id: 1,
      title: "BuyNest: Full-Stack Ecommerce Platform",
      description: "A full-stack ecommerce application built with React and Tailwind CSS on the frontend, and Node.js/Express on the backend. Features a responsive UI, product listing, search & filter, shopping cart, checkout, order management, user authentication, and secure payment integration—an end-to-end ecommerce solution.",
      image: buyNest ,
      codeLink: "https://github.com/sayantinimukherjee79/ecommercenew",
      liveLink: "https://ecommercenew-alpha.vercel.app/"
    },
    {
      id: 2,
      title: "Skin Treatment App",
      description: "A frontend-only React and Tailwind CSS app providing personalized skin care recommendations. Features a clean, responsive interface for browsing treatments, viewing product details, and exploring tips, showcasing modern UI/UX design.",
      image: skintreatment,
      codeLink: "https://github.com/sayantinimukherjee79/SkinTreatmentFrontend",
      liveLink: "https://skin-treatment-frontend.vercel.app/"
    }
  ];

  return (
    <div className="bg-gray-900 min-h-screen py-20">

      <h1 className="text-4xl font-bold text-white text-center mb-10">My
        <span className="text-cyan-400 p-5">Projects</span>
      </h1>

      <div className="flex flex-wrap justify-center gap-10 ">
        {projects.map((project) => (
          <div key={project.id} className="bg-black rounded-xl overflow-hidden w-96 shadow-lg hover:scale-105 transform transition duration-300 mt-10">
            <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
            <div className="p-5">
              <h2 className="text-xl font-semibold text-white mb-2">{project.title}</h2>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="flex gap-4">
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cyan-400 text-black font-semibold px-4 py-2 rounded-lg hover:bg-cyan-500 transition"
                >
                  View Code
                </a>
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-700 text-white font-semibold px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;