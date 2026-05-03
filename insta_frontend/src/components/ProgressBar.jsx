import React from 'react';

const ProgressBar = ({ active, duration, onComplete, isPaused }) => {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (!active) {
      setProgress(0);
      return;
    }

    if (isPaused) return;

    const interval = 10;
    const step = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          onComplete();
          return 100;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [active, duration, onComplete, isPaused]);

  return (
    <div className="progress-bar-background">
      <div
        className="progress-bar-fill"
        style={{ width: `${active ? progress : 0}%` }}
      />
    </div>
  );
};

export default ProgressBar;
