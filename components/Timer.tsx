import React from 'react';

interface TimerProps {
  timeLeft: number;
  duration: number;
}

const Timer: React.FC<TimerProps> = ({ timeLeft, duration }) => {
  const radius = 35;
  const stroke = 6;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (timeLeft / duration) * circumference;

  const getTimeColor = () => {
    if (timeLeft <= 5) return 'stroke-brand-incorrect';
    if (timeLeft <= 15) return 'stroke-brand-orange';
    return 'stroke-brand-light-green';
  };

  return (
    <div className="mx-auto my-[10px] w-20 h-20 animate-pop-in">
      <div className="relative w-full h-full grid place-items-center">
        <svg
          height="80"
          width="80"
          className="transform -rotate-90 col-start-1 row-start-1"
        >
          <circle
            className="text-black/20"
            strokeWidth={stroke}
            stroke="currentColor"
            fill="transparent"
            r={normalizedRadius}
            cx={radius + stroke / 2}
            cy={radius + stroke / 2}
          />
          <circle
            className={`transition-all duration-500 ease-linear ${getTimeColor()}`}
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            stroke="currentColor"
            fill="transparent"
            r={normalizedRadius}
            cx={radius + stroke / 2}
            cy={radius + stroke / 2}
            strokeLinecap="round"
          />
        </svg>
        <span className="text-2xl font-bold text-brand-yellow col-start-1 row-start-1">
          {timeLeft}
        </span>
      </div>
    </div>
  );
};

export default Timer;