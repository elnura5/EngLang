import React from 'react'
import "./style.css"
function WhyChooseEnglang() {
    return (
        <section class="why-choose">
            <div class="containerr">
                <div class="section-tittlee"><h2>Why Choose EngLang?</h2></div>
                <div class="features-grid">
                      <div class="feature-box">
                        <div className='feature_photo'><img src="../../../public/video.png" alt="Feature Icon" /></div>
                        <h3>Video Learning </h3>
                        <p>Watch and interact with YouTube videos to improve your skills naturally.</p>
                        <button className='btnn'>Learn more <img src="../../../public/go.png" alt="" /></button>
                    </div>

                    <div class="feature-box">
                        <div className='feature_photo'><img src="../../../public/light.png" alt="Feature Icon" /></div>
                        <h3>Word Control  </h3>
                        <p>Build your own word bank — personal, smart, and always with you.</p>
                        <button className='btnn'>Learn more <img src="../../../public/go.png" alt="" /></button>
                    </div>


                   <div class="feature-box">
                        <div className='feature_photo'><img src="../../../public/chat.png" alt="Feature Icon" /></div>
                        <h3>Smart Chat </h3>
                        <p>It’s a chance to ask, explore, and grow with every conversation.</p>
                        <button className='btnn'>Learn more <img src="../../../public/go.png" alt="" /></button>
                    </div>


                    <div class="feature-box">
                        <div className='feature_photo'><img src="../../../public/time.png" alt="Feature Icon" /></div>
                        <h3>Zero - Effort Learning </h3>
                        <p>Flow through the language — one step, one word, one click at a time.</p>
                        <button className='btnn'>Learn more <img src="../../../public/go.png" alt="" /></button>
                    </div>



                </div>
            </div>
        </section>

    )
}

export default WhyChooseEnglang