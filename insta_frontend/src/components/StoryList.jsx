import React from 'react';
import StoryItem from './StoryItem';

const StoryList = ({ stories, onStoryClick }) => {
  return (
    <div className="story-list-container">
      <div className="story-list">
        {stories.map((story) => (
          <StoryItem key={story.id} story={story} onClick={onStoryClick} />
        ))}
      </div>
    </div>
  );
};

export default StoryList;
