
import React, { useState, useEffect } from 'react';

export function Mod06_StudentWorkspace() {
  const [time, setTime] = useState(300);
  const [isRunning, setIsRunning] = useState(false);

  // Countdown timer
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTime((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  // Update browser tab title
  useEffect(() => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    document.title =
      `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} | Exam Timer`;

    if (time === 0) {
      setIsRunning(false);
    }
  }, [time]);

  // Reset
  const resetTimer = () => {
    setIsRunning(false);
    setTime(300);
  };

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>
      <h2>Exam Countdown Timer</h2>

      <h1>
        {String(minutes).padStart(2, '0')}:
        {String(seconds).padStart(2, '0')}
      </h1>

      <button onClick={() => setIsRunning(true)}>
        Start
      </button>

      <button onClick={() => setIsRunning(false)}>
        Pause
      </button>

      <button onClick={resetTimer}>
        Reset
      </button>

      {time === 0 && <h3>Time's Up!</h3>}
    </div>
  );
}

export default Mod06_StudentWorkspace;
