import React from 'react';

const StoryItem = ({ story, onClick }) => {
  return (
    <div className="story-item" onClick={() => onClick(story)}>
      <div className="story-thumbnail-wrapper">
        <img src={story.imageUrl} alt={story.username} className="story-thumbnail" />
      </div>
      <span className="story-username">{story.username}</span>
    </div>
  );
};

export default StoryItem;
