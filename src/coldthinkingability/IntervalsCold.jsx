import React, { useEffect, useState } from "react";

const IntervalsCold = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    let timerId;

    timerId = setInterval(() => {
      setTime((prev) => prev + 10);
    }, 10);

    return () => clearInterval(timerId);
  }, [isRunning]);

  const ms = String(Math.floor(time % 1000)).padStart(3, "0");
  const timeinSec = time / 1000;
  const seconds = Math.floor((time / 1000) % 60);
  const minutes = String(Math.floor((timeinSec % 3600) / 60)).padStart(2, "0");
  const hours = String(Math.floor(timeinSec / 3600)).padStart(2, "0");

  return (
    <div className="flex w-full flex-col gap-4 h-full justify-center items-center">
      <h1>StopWatch</h1>
      <div className="flex gap-5 ">
        <button className="border px-2" onClick={() => setIsRunning(true)}>
          Start
        </button>
        <div>
          {hours}:{minutes}:{seconds}:{ms}
        </div>
        <button className="border px-2" onClick={() => setIsRunning(false)}>
          Stop
        </button>
      </div>
    </div>
  );
};

export default IntervalsCold;
