import React, { useState, useEffect, useRef } from 'react';
import ProgressBar from './ProgressBar';

const StoryViewer = ({ stories, initialStoryIndex, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialStoryIndex);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const story = stories[currentIndex];

  useEffect(() => {
    setIsImageLoaded(false);
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleScreenTouch = (e) => {
    const screenWidth = window.innerWidth;
    const touchX = e.clientX;

    if (touchX < screenWidth / 3) {
      handlePrev();
    } else {
      handleNext();
    }
  };

  return (
    <div className="story-viewer-overlay">
      <div className="story-viewer-content">
        <div className="story-header">
          <div className="progress-bars-container">
            {stories.map((s, index) => (
              <ProgressBar
                key={s.id}
                active={index === currentIndex && isImageLoaded}
                duration={5000}
                onComplete={handleNext}
                isPaused={isPaused}
              />
            ))}
          </div>
          <div className="story-user-info">
            <img src={story.imageUrl} alt={story.username} className="user-avatar-small" />
            <span className="username-text">{story.username}</span>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>
        </div>

        <div className="story-image-container" onClick={handleScreenTouch}>
          {!isImageLoaded && <div className="loader">Loading...</div>}
          <img
            src={story.imageUrl}
            alt="Story"
            className={`story-image ${isImageLoaded ? 'loaded' : ''}`}
            onLoad={() => setIsImageLoaded(true)}
          />
        </div>
      </div>
    </div>
  );
};

export default StoryViewer;
