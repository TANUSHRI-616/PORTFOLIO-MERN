import React from "react";
import profilePic from "../../assets/tanushri-img.png";
import "./menus.css";
import { HiHome } from "react-icons/hi";
import { MdOutlineRoundaboutLeft } from "react-icons/md";
import { MdCastForEducation } from "react-icons/md";
import { GrTechnology } from "react-icons/gr";
import { GrProjects } from "react-icons/gr";
import { MdOutlineEventSeat } from "react-icons/md";
import { MdModelTraining } from "react-icons/md";
import { Link } from "react-scroll";
const Menus = ({ toggle }) => {
  return (
    <>
      {toggle ? (
        <>
          <div className="navbar-profile-pic">
            <img src={profilePic} alt="profile-pic" />
          </div>
          <div className="nav-items">
            <div className="nav-item">
              <div className="nav-link">
                <Link to="home" spy={true} smooth={true} offset={-100}>
                  <HiHome />
                  Home
                </Link>
              </div>

              <div className="nav-link">
                <Link to="about" spy={true} smooth={true}>
                  <MdOutlineRoundaboutLeft />
                  About
                </Link>
              </div>
              <div className="nav-link">
                <Link to="educate" spy={true} smooth={true}>
                  <MdCastForEducation />
                  Education
                </Link>
              </div>

              <div className="nav-link">
                <Link to="techstack" spy={true} smooth={true}>
                  <GrTechnology />
                  Technical Skills
                </Link>
              </div>

              <div className="nav-link">
                <Link to="projects" spy={true} smooth={true}>
                  <GrProjects />
                  Projects
                </Link>
              </div>

              <div className="nav-link">
                <Link to="internships" spy={true} smooth={true}>
                  <MdModelTraining />
                  Internships
                </Link>
              </div>

              <div className="nav-link">
                <Link to="contac" spy={true} smooth={true}>
                  <MdOutlineEventSeat />
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="nav-items">
            <div className="nav-item">
              <div className="nav-link">
                <HiHome title="Home" />
              </div>
              <div className="nav-link">
                <MdOutlineRoundaboutLeft title="About" />
              </div>
              <div className="nav-link">
                <MdCastForEducation title="Education" />
              </div>
              <div className="nav-link">
                <GrTechnology title="Tech-stack" />
              </div>
              <div className="nav-link">
                <GrProjects title="Projects" />
              </div>
              <div className="nav-link">
                <MdOutlineEventSeat title="Events" />
              </div>
              <div className="nav-link">
                <MdModelTraining title="Internships" />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Menus;
