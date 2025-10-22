import React, { useState, useEffect } from 'react';
import { Clock, Zap } from 'lucide-react';

const DiscountTimer = ({ discountPercent = 30, className = "" }) => {
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          setIsExpired(true);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (isExpired) {
    return null;
  }

  return (
    <div className={`bg-gradient-to-r from-red-500 to-pink-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 ${className}`}>
      <Zap className="w-4 h-4 animate-pulse" />
      <span className="font-bold text-sm">
        {discountPercent}% OFF
      </span>
      <div className="flex items-center space-x-1">
        <Clock className="w-4 h-4" />
        <span className="font-mono text-sm font-bold">
          {formatTime(timeLeft)}
        </span>
      </div>
    </div>
  );
};

export default DiscountTimer;
