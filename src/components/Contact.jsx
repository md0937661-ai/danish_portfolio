import React from 'react'
import './Contact.css'
import theme_pattern from '../assets/theme_pattern.svg'
import mail_icon from '../assets/mail_icon.svg'
import location_icon from '../assets/location_icon.svg'
import call_icon from '../assets/call_icon.svg'

const Contact = () => {

   const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "aeeafd7d-4692-4cab-94a8-62863c252208");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());


       if(res.success){
        alert(res.message);
       }
  };


  return (
    <div id = "contact" className='contact'>
      <div className="contact-title">
        <h1>Get in touch</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="contact-section">
        <div className="contact-left">
            <h1>let's talk</h1>
            <p>I'am currently avaliable to take on new project , so feel free to send me a message about anything that you want me to work on . You can contact anytime </p>
            <div className="contact-details">
               <div className="contact-derail"><img src={mail_icon} alt="" />
               <p>md0937661@gmail.com</p></div> 
               <div className="contact-derail"><img src={call_icon} alt="" />
               <p></p>8630289562</div> 
               <div className="contact-derail"><img src={location_icon} alt="" />
               <p>Aligarh</p></div> 
            </div>
         </div> 
          <form onSubmit={onSubmit} className='contact-right'>
            <label htmlFor="">Your Name</label>
            <input type="text" placeholder='Enter your name' name = "name" />
            <label htmlFor="">Your Email</label>
            <input type="email" placeholder='Enter your email' name = "email" />
            <label htmlFor="">Write your message here</label>
            <textarea name="message" rows="8" placeholder='Enter your message'></textarea>
            <button type='submit' className="contact-submit">Submit now</button>
          </form>

      </div>      
    </div>
  )
}

export default Contact
