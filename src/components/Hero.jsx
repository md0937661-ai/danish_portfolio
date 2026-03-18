import React from 'react'
import './Hero.css'
import profile_img from "../assets/profile_img.png";
import AnchorLink from 'react-anchor-link-smooth-scroll'
import resume from "../assets/resume.pdf";




const Hero = () => {
  return (
    <div id = "home" className='hero'>
     <img src={profile_img} alt="" height={200}/> 
       <h1><span>I'm Mohd Danish,</span> Frontend Developer based in India</h1>

      <p>
      I am a passionate Frontend Developer from Aligarh, India with a strong interest in building modern and responsive web applications.
      I work with technologies like HTML, CSS, JavaScript, React, and Node.js to create clean and user-friendly websites.
     </p>
      

     <div className="hero-action">
        <div className="hero-connect"><AnchorLink className = 'anchor-link' offset = {50} href = "#contact">
                Connect With Me</AnchorLink></div>
        <div className="hero-resume"
        onClick={() => window.open(resume)}> My resume</div>
     </div>
    </div>
  )
}

export default Hero
