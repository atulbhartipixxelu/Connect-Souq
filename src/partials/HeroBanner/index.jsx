import React, { useRef, useEffect } from 'react';
import hero_banner from '../../assets/Video/hero-banner.mp4';
import './index.css';
import './mobile.css'
import './mobile.css';
const Index = () => {
  const videoRef = useRef(null)
  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      // Set video to start at 1 second
      video.onloadedmetadata = () => {
        video.currentTime = 1; // Start the video from 1 second
      };

      // Stop video playback when it reaches 41 seconds
      const handleTimeUpdate = () => {
        if (video.currentTime >= 41) {
          video.currentTime = 1; // Reset video to 1 second
          video.play(); // Ensure video keeps playing after reset
        }
      };

      video.addEventListener('timeupdate', handleTimeUpdate);

      return () => {
        video.removeEventListener('timeupdate', handleTimeUpdate);
      };
    }
  }, []);

  return (
    <div className={'homepage-banner'}>
      <div className='container'>
        {/* Video Section */}
        <div className="video-section">
          <video ref={videoRef} width="100%" autoPlay loop muted>
            <source src={hero_banner} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </div>
  );
};

export default Index;