import React, { useEffect, useState } from "react";
import "./Videos.css";

const Videos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("https://api.freeapi.app/api/v1/public/youtube/videos")
      .then((res) => res.json())
      .then((data) => {
        setVideos(data.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        Loading...
      </div>
    );
  }

  return (
    <div className="videos-container">
      {videos.map((video, index) => (
        <div key={index} className="video-card">
          <div className="video-thumbnail-container">
            <img 
              className="video-thumbnail" 
              src={video.items.snippet.thumbnails.medium?.url || video.items.snippet.thumbnails.high?.url} 
              alt={video.items.snippet.title} 
            />
          </div>
          <div className="video-info">
            <h3 className="video-title">{video.items.snippet.title}</h3>
            <p className="video-channel">
              {video.items.snippet.channelTitle}
              <svg viewBox="0 0 24 24" style={{width: '14px', height: '14px', fill: '#aaaaaa'}}><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zM9.8 17.3l-4.2-4.1L7 11.8l2.8 2.7L17 7.4l1.4 1.4-8.6 8.5z"></path></svg>
            </p>
            <p className="video-description">{video.items.snippet.description}</p>
            {video.items.snippet.tags && video.items.snippet.tags.length > 0 && (
              <div className="video-tags">
                {video.items.snippet.tags.slice(0, 3).map((tag, tagIndex) => (
                  <span key={tagIndex} className="video-tag">#{tag}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Videos;
