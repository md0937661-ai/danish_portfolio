import React from 'react'
import './Footer.css'
import logo from '../assets/logo.png'
import user_icon from '../assets/user_icon.svg'






const footer = () => {
  return (
    <div id = "footer" className='footer'>
        <div className="footer-top">
            <div className="footer-top-left">
                <img src={logo} alt=""  className="logo"/>
                <p>
                I am a passionate Frontend Developer from Aligarh, India with a strong interest in building modern and responsive web applications
               </p>
            </div>
            <div className="footer-top-right">
                <div className="footer-email-input">
                    <img src={user_icon} alt="" />
                    <input type="email" placeholder='Enter your email' />
                </div>
                <div className="footer-subscribe">Subscribe</div>
            </div>
        </div>
        <hr />
        <div className="footer-bottom">
            <p className="footer-bottom-left"><p>© 2026 Mohd Danish. All rights reserved.</p></p>
            <div className="footer-bottom-right">
                <p>Term of services</p>
                <p>Privacy Policy</p>
                <p>Connect With me</p>
            </div>
        </div>
    </div>
  )
}

export default footer
