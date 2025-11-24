import React from 'react'
import './Recommended.css'
import { API_KEY } from '../../data'
import { useState, useEffect } from 'react'
import { value_converter } from '../../data'
import { Link } from 'react-router-dom'
import moment from 'moment'


const Recommended = ({categoryId}) => {

    const [apiData, setApiData] = useState([]);

    const fetchRecommendedData = async () => {
        const relatedvideo_url=  `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=45&regionCode=US&videoCategoryId=${categoryId}&key=${API_KEY}`;
        await fetch(relatedvideo_url).then(res => res.json()).then(data =>setApiData(data.items));
    }

    useEffect(() => {
        fetchRecommendedData();
    }, [categoryId]);

  return (
    <div className='recommended'>
        {apiData.map((item, index) => {
            return(
                <Link key={index} className="side-video-list" to={`/video/${item.id}/${item.snippet.categoryId}`}>
                    <img src={item.snippet.thumbnails.medium.url} alt="" />
                    <div className="vid-info">
                        <h4>{item.snippet.title}</h4>
                        <p>{item.snippet.channelTitle}</p>
                        <p>{value_converter(item.statistics.viewCount)} views &bull; 2 days ago</p>
                    </div>
                </Link>
            )
        }
        )}
    </div>
  )
}

export default Recommended
