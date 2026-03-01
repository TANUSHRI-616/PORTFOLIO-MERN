import React, { useEffect, useState } from "react";
import "./techstack.css";

// import icons explicitly
import {
  FaJava,
  FaPython,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { DiMongodb } from "react-icons/di";
import { FaC } from "react-icons/fa6";
const iconMap = {
  FaCss3Alt: FaCss3Alt,
  FaHtml5: FaHtml5,
  FaC: FaC,
  FaJava: FaJava,
  FaPython: FaPython,
  FaReact: FaReact,
  FaNodeJs: FaNodeJs,
  IoLogoJavascript: IoLogoJavascript,
  DiMongodb: DiMongodb,
};

const Techstack = () => {
  const [tech, setTech] = useState([]);

  useEffect(() => {
    fetch("https://portfolio-mern-e3am.onrender.com/api/tech")
      .then((res) => res.json())
      .then((data) => setTech(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="tech" id="techstack">
      <h1>Tech Stack</h1>

      <h2>Programming Languages</h2>
      <div className="languages">
        {tech
          .filter((t) => t.category === "programming")
          .map((item) => {
            const Icon = iconMap[item.icon];
            if (!Icon) return null; // SAFETY CHECK

            return (
              <div className="pgm" key={item._id}>
                <Icon size={70} />
                <p>{item.name}</p>
              </div>
            );
          })}
      </div>

      <h2>Web Development Tools</h2>
      <div className="web">
        {tech
          .filter((t) => t.category === "web")
          .map((item) => {
            const Icon = iconMap[item.icon];
            if (!Icon) return null;

            return (
              <div className="tool" key={item._id}>
                <Icon size={100} />
                <p>{item.name}</p>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Techstack;
