"use client";

import { useState, useEffect } from "react";
import { differenceInDays, differenceInHours, differenceInMinutes, parseISO } from "date-fns";

export function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    function calculate() {
      const now = new Date();
      const target = parseISO(targetDate);
      const days = differenceInDays(target, now);
      const hours = differenceInHours(target, now) % 24;
      const minutes = differenceInMinutes(target, now) % 60;

      if (days < 0) {
        setTimeLeft("Expired");
        setIsUrgent(false);
        return;
      }

      if (days === 0 && hours === 0 && minutes <= 0) {
        setTimeLeft("Today!");
        setIsUrgent(true);
        return;
      }

      setIsUrgent(days <= 3);

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h left`);
      } else {
        setTimeLeft(`${hours}h ${minutes}m left`);
      }
    }

    calculate();
    const interval = setInterval(calculate, 60000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!timeLeft) return null;

  return (
    <span
      className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full ${
        isUrgent
          ? "bg-red-500/10 text-red-600 animate-blink"
          : "bg-orange-500/10 text-orange-600"
      }`}
    >
      {isUrgent && <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1 animate-pulse" />}
      {timeLeft}
    </span>
  );
}
