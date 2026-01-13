"use client";

import { useEffect, useState } from "react";

interface StatsCounterProps {
  stats: Array<{
    number: number;
    label: string;
    suffix: string;
  }>;
  isVisible: boolean;
}

export default function StatsCounter({ stats, isVisible }: StatsCounterProps) {
  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-12 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
      {stats.map((stat, index) => (
        <StatCard key={index} stat={stat} isVisible={isVisible} />
      ))}
    </div>
  );
}

function StatCard({ stat, isVisible }: { stat: { number: number; label: string; suffix: string }; isVisible: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000;
    const increment = stat.number / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= stat.number) {
        setCount(stat.number);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, stat.number]);

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/10 hover:border-white/20 hover:scale-105 transition-all glow text-center">
      <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
        {count}{stat.suffix}
      </div>
      <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
    </div>
  );
}
