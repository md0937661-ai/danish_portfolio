import React from 'react'
import './About.css'
 import theme_pattern from '../assets/theme_pattern.svg'
import profile_img from '../assets/about_profile.png'

const About = () => {
  return (
    <div id = "about" className='about'>
      <div className="about-title">
        <h1>About me</h1>
        <img src={theme_pattern} alt=''/>
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={profile_img} alt = "" height={300} />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
I am a passionate and motivated Frontend Developer with a strong interest in building modern, responsive, and user-friendly web applications. As a fresher, I have been continuously developing my skills in technologies like HTML, CSS, JavaScript, React, and Node.js. I enjoy turning creative ideas into real web experiences and building clean, efficient interfaces that provide a great user experience.
</p>

<p>
I am always eager to learn new technologies and improve my development skills by working on real projects and exploring modern web development practices. My goal is to grow as a professional developer, contribute to innovative projects, and create impactful digital solutions that make websites more interactive and engaging.
</p>
          </div>
            <div className="about-skills">
              <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
              <div className="about-skill"><p>React JS</p><hr style={{width:"70%"}}/></div>
              <div className="about-skill"><p>JavaScript</p><hr style={{width:"60%"}}/></div>
              <div className="about-skill"><p>Next JS</p><hr style={{width:"50%"}}/></div>
            </div>
        </div>
      </div>

       <div className="about-achievements">
        <div className="about-achievement">
          <h1>0+</h1>
          <p>YEAR OF EXPERIENCE</p>
        </div>
        <hr />

        <div className="about-achievement">
          <h1>8+</h1>
          <p>PROJECT COMPLETED</p>
        </div>
        <hr />

        <div className="about-achievement">
           <h1>5+</h1>
          <p>TECHNOLOGIES LEARNED</p>
        </div>
      </div>
    </div> 
  ) 
}

export default About

