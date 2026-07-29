import React from 'react'
import { Link } from 'react-router-dom'
import './About.css'


const About = () => {
  return (
    <div className='about'>
      <section className='one'>
        <img src="./public/myimg.png" alt="" />
      </section>
      <div className='container'>
      <section className='two'>
        <h1>Technology evolves every day, and so do I. I am passionate about learning new tools, embracing challenges, and constantly improving my development skills.</h1>
        <h1>Kishore</h1>
        <h3>Java Full Stack Developer</h3>
      </section>
      <section className='three'>
          <Link to="/education">Education</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/certifications">Certifications</Link>
          <Link to="/myjourney">My Journey</Link>
      </section>
      </div>
    </div>
  )
}

export default About