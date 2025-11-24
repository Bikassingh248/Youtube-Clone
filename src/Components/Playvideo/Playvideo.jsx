import React, { useEffect } from 'react'
import './Playvideo.css'
import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png'
import user_profile from '../../assets/user_profile.jpg'
import { value_converter } from '../../data'
import { API_KEY } from '../../data'
import { useState } from 'react'
import moment from 'moment'
import { useParams } from 'react-router-dom'



const Playvideo = () => {

    const {videoId} = useParams();

    const [apiData, setApiData] = useState(null);
    const [channelData, setChannelData] = useState(null);
    const [commentsData, setCommentsData] = useState([]);

    const fetchVideoData = async () => {
        const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
        await fetch(videoDetails_url).then(res => res.json()).then((data) => setApiData(data.items[0]));
    }

    const fetchOtherData = async (channelId) => {
        const channelDetails_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;
        await fetch(channelDetails_url).then(res => res.json()).then((data) => setChannelData(data.items[0]));

        const comments_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=50&videoId=${videoId}&key=${API_KEY}`;
        await fetch(comments_url).then(res => res.json()).then((data) => setCommentsData(data.items));
    }

    

    useEffect(() => {
        fetchVideoData();
    }, [videoId]);

    useEffect(() => {
        if(apiData){
            fetchOtherData();
        }
    }, [apiData]);

  return (
    <div className='play-video'>
        {/* <video src={video1} controls autoPlay muted></video> */}
        <iframe  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}  frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        <h3>{apiData?apiData.snippet.title:"Title Here"}</h3>
        <div className="play-video-info">
            <p>{apiData?value_converter(apiData.statistics.viewCount):"16K"} views &bull; {apiData?moment(apiData.snippet.publishedAt).fromNow():"2 days ago"}</p>
            <div>
                <span><img src={like} alt="" />{apiData?value_converter(apiData.statistics.likeCount):"125"}</span>
                <span><img src={dislike} alt="" />{apiData?value_converter(apiData.statistics.dislikeCount):"2"}</span>
                <span><img src={share} alt="" />Share</span>
                <span><img src={save} alt="" />Save</span>
            </div>
        </div>
        <hr />
      <div className="publisher">
        <img src={channelData?channelData.snippet.thumbnails.default.url:""} alt="" />
        <div>
            <p>{apiData?apiData.snippet.channelTitle:"Channel Name"}</p>
            <span>{channelData?value_converter(channelData.statistics.subscriberCount):""} subscribers</span>
        </div>
        <button>Subscribe</button>
      </div>
      <div className="vid-description">
        <p>{apiData?apiData.snippet.description.slice(0, 250):""}</p>
        <hr />
        <h4>{apiData?value_converter(apiData.statistics.commentCount):"0"} Comments</h4>
        {commentsData.map((Item, index) => {
            return(
            <div key={index} className="comment">
            <img src={Item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
                <div>
                    <h3>{Item.snippet.topLevelComment.snippet.authorDisplayName} <span>1 day ago</span></h3>
                    <p>{Item.snippet.topLevelComment.snippet.textDisplay}</p>    
                    <div className="comment-action">
                        <img src={like} alt="" />
                        <span>{value_converter(Item.snippet.topLevelComment.snippet.likeCount)}</span>
                        <img src={dislike} alt="" />
                    </div>
                </div>
            </div>
       
            )
        })
        }
        
      </div>
    </div>
  )
}

export default Playvideo
