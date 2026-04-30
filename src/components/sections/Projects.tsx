import React from "react";
import Card from "../ui/Card";
import { Project } from "../../lib/types";

const Projects = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Portfolio Website",
      description: "A personal portfolio built with Next.js and Tailwind CSS.",
      technologies: ["Next.js", "React", "Tailwind"],
      imageUrl: "/github.png",
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      id: 2,
      title: "Task Manager App",
      description: "A simple task management app with CRUD functionality.",
      technologies: ["React", "TypeScript"],
      imageUrl: "/github.png",
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      id: 3,
      title: "E-commerce UI",
      description: "Modern e-commerce frontend design.",
      technologies: ["Next.js", "Tailwind CSS"],
      imageUrl: "/github.png",
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-gray-50">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-center text-gray-600 mb-10">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.map((project) => (
            <Card key={project.id} project={project} />
          ))}

        </div>

      </div>

    </section>
  );
};

export default Projects;