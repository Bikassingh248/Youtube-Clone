import React from 'react'
import './Video.css'
import Playvideo from '../../Components/Playvideo/Playvideo'
import { useParams } from 'react-router-dom'
import Recommended from '../../Components/Recommended/Recommended'


const Video = () => {

  const {categoryId, videoId} = useParams();

  return (
    <div className='play-container'>
      <Playvideo videoId={videoId}  />
      <Recommended categoryId={categoryId} />
    </div>
  )
}

export default Video
