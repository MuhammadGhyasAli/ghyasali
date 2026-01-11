import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <img
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        className="project-image"
      />
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <div className="project-tech">
          {project.technologies.map((tech, index) => (
            <span key={index} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-links">
          <a href={project.link} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            View Code
          </a>
          {project.demoLink && (
            <a href={project.demoLink} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;