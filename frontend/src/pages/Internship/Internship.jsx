import React, { useEffect, useState } from "react";
import "./internship.css";
import { Internlist } from "../../info/Internlist";
const Internship = () => {
  const [interns, setinterns] = useState([]);

  useEffect(() => {
    fetch("https://portfolio-mern-e3am.onrender.com/api/internship")
      .then((res) => res.json())
      .then((data) => setinterns(data))
      .catch((err) => console.error(err));
  }, []);
  return (
    <>
      <div className="intwhole" id="internships">
        <div className="topic">
          <h1>Internships</h1>
        </div>
        <div className="interns">
          {interns.map((intern) => (
            <div className="intern">
              <div className="comp">
                <h2>{intern.comp}</h2>
              </div>
              <div className="domain">
                <h3>Domain: {intern.Domain}</h3>
              </div>
              <div className="duration">
                <h4>Duration: {intern.Duration}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Internship;
