import React, { useEffect, useState } from "react";

const StopwatchinMS = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let timerid;
    if (!isRunning) return;

    timerid = setInterval(() => {
      setTime((prev) => prev + 5);
    }, 1);

    return () => clearInterval(timerid);
  }, [isRunning]);

  const ms = (time % 1000).toString().padStart(3, "0");
  const seconds = Math.floor((time / 1000) % 60)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((time / 60000) % 60)
    .toString()
    .padStart(2, "0");
  const hours = Math.floor(time / 3600000);

  return (
    <div className="flex flex-col gap-5">
      <h3>StopWatch</h3>
      <div className="flex gap-5">
        <button onClick={() => setIsRunning(true)} className="border px-2">
          Start
        </button>
        <div>
          {minutes}:{seconds}:{ms}
        </div>
        <button onClick={() => setIsRunning(false)} className="border px-2">
          Stop
        </button>
      </div>
    </div>
  );
};

export default StopwatchinMS;
