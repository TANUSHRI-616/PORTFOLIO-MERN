import React, { useEffect, useState } from "react";
import "./projects.css";

const Project = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("https://portfolio-mern-e3am.onrender.com/api/project")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error(err));
  }, []);
  return (
    <>
      <div className="title">
        <h2>Top projects</h2>
        <hr />
      </div>
      <div className="row" id="projects">
        {projects.map((proj) => (
          <div className="project" key={proj._id}>
            <div className="join">
              <div className="pgmnames">
                <div className="name">{proj.name}</div>
                <div className="prgm">Program used: {proj.program}</div>
              </div>
              <div className="month">{proj.month}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Project;
