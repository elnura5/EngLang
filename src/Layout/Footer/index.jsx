import React from 'react'
import "./style.css"
function Footer() {
  return (
    <div className='footer'>
      <div className='englang'><img src="/public/logo.png" alt="" /></div>
      <div className='footer_boxes'>
        <div className='footer_box'>
          <h4>About Us</h4>
          <p>Our Mission</p>
          <p>Who we are</p>
          <p>Why Englang</p>
        </div>


        <div className='footer_box'>
          <h4>Help & Support</h4>
          <p>FAQ</p>
          <p>Privacy Policy</p>
          <p>Terms of Use</p>
        </div>


        <div className='footer_box'>
          <h4>Contact us</h4>
          <p>E-mail: XXXXXXXX <br />
          <br />
            Telefon: +994 XXXXXXXXX
          </p>
        </div>



        <div className='footer_box'>
          <div className='follow-us'><h4>Bizi izləyin :</h4>
            <div className='social-media'>
              <img src="/public/instagram.png" alt="" />
              <img src="/public/tiktok.png" alt="" />
              <img src="/public/x.png" alt="" />
              <img src="/public/youtube.png" alt="" />
            </div>
          </div>
          <div className='download-apps'>
            <div className='download-btn'>
              <img src="/public/google-play.png" alt="" />
              <div className='download'>
                <p>Get it on</p>
                <span>Google Play</span>
              </div>
            </div>


            <div className='download-btn'>
              <img src="/public/apple.png" alt="" />
              <div className='download'>
                <p>Download in the</p>
                <span>App Store </span>
              </div>
            </div>


          </div>
        </div>
      </div>

    </div>
  )
}

export default Footer