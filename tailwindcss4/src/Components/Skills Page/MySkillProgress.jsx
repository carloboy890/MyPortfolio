import React, { useEffect, useState } from "react";

function MySkillProgress({ percentage = 90 }) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(percentage);
    }, 300);

    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className="w-full">
      {/* Progress background */}
      <div
        className="h-2 w-full rounded-full bg-gray-700 overflow-hidden
      max-xl:h-1.5
      max-sm:h-1"
      >
        {/* Animated blue line */}
        <div
          className="h-full rounded-full bg-cyan-500 transition-all duration-1000 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default MySkillProgress;
