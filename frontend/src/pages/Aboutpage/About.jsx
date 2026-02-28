import React from "react";
import "./about.css";
import profilePic from "../../assets/tanushri-img.png";

const About = () => {
  return (
    <>
      <div className="about" id="about">
        <div className="about-wrapper">
          <div className=" about-img">
            <img src={profilePic} alt="profile-pic" />
          </div>
          <div className="col-md-6 about-content">
            <h1>About me</h1>
            <p>
              
              Enthusiastic 2nd-year CSE student with strong fundamentals in
              programming and problemsolving, looking forward to learn and adapt
              to newer technologies and gaining experience. I am also learning
              emerging technologies. Currently I am learning MERN stack
              technologies and building basic projects.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
