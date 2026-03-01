import React from 'react'
import {useState , useEffect} from 'react'
import './contact.css'


const Contact = () => {
  const [contacts, setContacts] = useState([]);
  
    useEffect(() => {
      fetch("https://portfolio-mern-e3am.onrender.com/api/contact")
        .then((res) => res.json())
        .then((data) => setContacts(data))
        .catch((err) => console.error(err));
    }, []);
  return (
    <>
    <div className='contactsall' id="contac">
      <div className="top"><h1>Contact</h1></div>
      <div className='contact'>
        {contacts.map((cont=>(
          <div className="contact">
          <div className="phone"><a href={`tel:${cont.phone}`}> 📞 Phone  </a></div>
          <div className="email"><a href={`mailto:${cont.email}`}>✉️ Email</a></div>
          <div className="linkin"><a href={cont.linkedin} target='blank' >🔗LinkedIn</a></div>
          </div>

        

        )))}
      </div>
    </div>
    </>
  )
}

export default Contact