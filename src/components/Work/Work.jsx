import React, { useState } from "react";
import { Github, X } from "lucide-react";
import gra from "../../assets/grapes.jpg";
import car from "../../assets/cars.jpg";
import port from "../../assets/portfolio.jpg";

// Projects array
const projects = [
  {
    title: "Grapes NLP Web Craft",
    description:
      "AI-powered chatbot for generating complete website templates (e-commerce, blog, portfolio) with live editing using GrapeJS and download functionality.",
    tech: ["React", "Flask", "Tailwind", "MongoDB", "GrapeJS"],
    image: gra,
    github: "https://github.com/munib605/FYP_",
    fileId: "1VsHS_63h1z0yFsS_65us5G2PldH08TvP", // replace with your Google Drive file ID
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website built to showcase my skills, experience, and projects. Designed with a modern UI, responsive layout, and smooth animations for an engaging user experience.",
    tech: ["React", "Tailwind CSS", "JavaScript", "Vite"],
    image: port,
    github: "https://github.com/munib605/Portfolio",
    fileId: "1ega1BZqzERRwknXRPAuvhCbMAP6yL_Mp", // Cloudinary or any URL
  },
  {
    title: "Car Showroom Management System",
    description:
      "Web app to manage car inventory, rentals, and customer bookings with login and admin dashboard.",
    tech: ["HTML", "CSS", "JavaScript", "SQL"],
    image: car,
    github: "https://github.com/munib605/Car-Showroom-Management-System",
    fileId: "149vxxs1c0oyoCqSWtR6gNiTNPUO2OCG9", // replace with your Google Drive file ID
  },
];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-12 px-[6vw] md:px-[7vw] lg:px-[15vw] font-sans bg-skills-gradient clip-path-custom"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white underline decoration-[#8245ec] decoration-4 underline-offset-8">
          PROJECTS
        </h2>
        <p className="text-gray-400 mt-2 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in various organizations
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group relative rounded-2xl overflow-hidden border border-white/20 bg-gradient-to-b from-gray-900 to-gray-800 shadow-[0_0_25px_rgba(130,69,236,0.3)] hover:shadow-[0_0_35px_rgba(130,69,236,0.6)] transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.02]"
          >
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-[#8245ec] transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-[#8245ec1a] text-gray-300 border border-[#8245ec50] rounded-full text-xs font-medium hover:bg-[#8245ec33] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-4 items-center">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3 py-2 text-gray-300 hover:text-white border border-white/20 rounded-lg hover:bg-[#8245ec33] transition-all"
                >
                  <Github size={18} /> Code
                </a>

                <button
                  onClick={() => setActiveProject(index)}
                  className="px-3 py-2 text-gray-300 hover:text-white border border-white/20 rounded-lg hover:bg-[#8245ec33] transition-all"
                >
                  🎥 Demo Video
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for video */}
      {activeProject !== null && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="relative bg-gray-900 p-4 rounded-lg max-w-4xl w-full mx-4">
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-2 right-2 text-white hover:text-gray-300"
            >
              <X size={28} />
            </button>

            {/* Google Drive iframe or normal video */}
            {projects[activeProject].fileId ? (
              <iframe
                src={`https://drive.google.com/file/d/${projects[activeProject].fileId}/preview`}
                width="100%"
                height="480"
                allow="autoplay"
                className="rounded-lg shadow-lg"
                title={projects[activeProject].title}
              ></iframe>
            ) : (
              <video
                src={projects[activeProject].demoVideo}
                controls
                autoPlay
                className="w-full rounded-lg shadow-lg"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
