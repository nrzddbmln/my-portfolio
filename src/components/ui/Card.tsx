import React from "react";
import { Project } from "../../lib/types";
import Button from "./Button";

interface CardProps {
  project: Project;
}

const Card: React.FC<CardProps> = ({ project }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition duration-200">
      
      <img
        src={project.imageUrl}
        alt={project.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        
        <h3 className="text-xl font-semibold mb-2 text-gray-600">
          {project.title}
        </h3>

        <p className="text-gray-600 mb-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="text-xs bg-gray-700 text-white px-2 py-1 rounded"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank">
              <Button variant="outline">GitHub</Button>
            </a>
          )}

          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank">
              <Button variant="primary">Live Demo</Button>
            </a>
          )}
        </div>

      </div>
    </div>
  );
};

export default Card;