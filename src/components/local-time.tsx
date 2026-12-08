"use client";

import { useEffect, useState } from "react";

export function LocalTime() {
  const [timeString, setTimeString] = useState<string>("--:-- IST");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setTimeString(`${formatted} IST`);
      } catch {
        setTimeString("IST (UTC+5:30)");
      }
    };

    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-sm font-medium tabular-nums text-[#111111] dark:text-[#F4F4F5]">
      {timeString}
    </span>
  );
}
