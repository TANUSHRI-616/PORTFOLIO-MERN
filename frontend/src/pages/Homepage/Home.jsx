import React, { useEffect, useState } from "react";
import "./Home.css";
import Typewriter from "typewriter-effect";

const Home = () => {
  return (
    <>
      <div className="container-fluid home-container" id="home">
        <div className=" home-content">
          <h2>Hi!👋 I am Tanushri ! I am a</h2>
          <h1>
            <Typewriter
              options={{
                strings: [
                  "2nd Year Computer Science and Engineering student",
                  "Full stack intern",
                  "Curious web developer",
                ],
                autoStart: true,
                loop: true,
              }}
            />
          </h1>
        </div>
      </div>
    </>
  );
};

export default Home;
