import React from 'react'
import RealLifeVideos from '../../Components/Guestsections/RealLifeVideos'
import AskedQuestion from '../../Components/Guestsections/AskedQuestion'
import WhyChooseEnglang from '../../Components/Guestsections/WhyChooseEnglang'
import TodaysWords from '../../Components/Guestsections/TodaysWords'
import VideoLearning from '../../Components/Guestsections/VideoLearning'

function Home() {
  return (
    <div>
      <RealLifeVideos/>
      <VideoLearning/>
      <TodaysWords/>
      <WhyChooseEnglang/>
      <AskedQuestion/>
    </div>
  )
}

export default Home