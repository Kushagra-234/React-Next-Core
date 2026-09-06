import React, { useEffect, useState } from "react";

const IntervalsCold = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    let timerID;
    timerID = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timerID);
  }, [isRunning]);

  const seconds = String(time % 60).padStart(2, "0");
  const hours = String(Math.floor(time / (60 * 60))).padStart(2, "0");
  const minutes = String(Math.floor((time % 3600) / 60)).padStart(2, "0");

  return (
    <div className="flex flex-col gap-5 justify-center items-center w-full h-full">
      Hey guys
      <div className="flex gap-3">
        <button onClick={() => setIsRunning(true)} className="border px-2">
          Start
        </button>
        <div>
          {hours}:{minutes}:{seconds}
        </div>
        <button onClick={() => setIsRunning(false)} className="border px-2">
          Stop
        </button>
        <button className="border px-2">Reset</button>
      </div>
    </div>
  );
};

export default IntervalsCold;
