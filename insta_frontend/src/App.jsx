import React, { useState, useEffect } from 'react';
import StoryList from './components/StoryList';
import StoryViewer from './components/StoryViewer';
import './App.css';

function App() {
  const [stories, setStories] = useState([]);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/stories.json')
      .then((res) => res.json())
      .then((data) => {
        setStories(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching stories:', err);
        setLoading(false);
      });
  }, []);

  const handleStoryClick = (story) => {
    const index = stories.findIndex((s) => s.id === story.id);
    setSelectedStoryIndex(index);
  };

  const handleCloseViewer = () => {
    setSelectedStoryIndex(null);
  };

  if (loading) {
    return <div className="loader">Loading stories...</div>;
  }

  return (
    <div className="app-container">
      <StoryList stories={stories} onStoryClick={handleStoryClick} />
      
      {selectedStoryIndex !== null && (
        <StoryViewer
          stories={stories}
          initialStoryIndex={selectedStoryIndex}
          onClose={handleCloseViewer}
        />
      )}
    </div>
  );
}

export default App;
