import React, { useEffect, useState } from "react";
import './education.css'
import { Edulist } from '../../info/Edulist'

const Education = () => {
  const [edu, setEdu] = useState([]);

  useEffect(() => {
    fetch("https://portfolio-mern-e3am.onrender.com/api/education")
      .then((res) => res.json())
      .then((data) => setEdu(data))
      .catch((err) => console.error(err));
  }, []);
  return (
    <>
    <div className='education' id='educate'>
        <div className="edu"><h1>EDUCATION</h1></div>
        <div className='edu-row'>
        {edu.map((e)=>(
            <div className="edu-card" key={e._id}>
                <div className="grade"> {e.grade}</div>
                <div className="inst">Institution: {e.institution}</div>
                <div className="percent">Percent: {e.percent}</div>
                <div className="year">Year: {e.year}</div>
                
            </div>
        ))}
        </div>
    </div>
    
    </>
  )
}

export default Education