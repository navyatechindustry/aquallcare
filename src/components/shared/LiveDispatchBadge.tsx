"use client";

import { useSyncExternalStore } from "react";

function isIstBusinessHours(): boolean {
  try {
    const hourStr = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      hourCycle: "h23",
    }).format(new Date());
    const hour = Number.parseInt(hourStr, 10);
    return !Number.isNaN(hour) && hour >= 9 && hour < 19;
  } catch {
    return true;
  }
}

function subscribeIstMinute(callback: () => void): () => void {
  const interval = window.setInterval(callback, 30_000);
  const onFocus = () => callback();
  window.addEventListener("focus", onFocus);
  document.addEventListener("visibilitychange", onFocus);
  return () => {
    window.clearInterval(interval);
    window.removeEventListener("focus", onFocus);
    document.removeEventListener("visibilitychange", onFocus);
  };
}

function getServerSnapshot(): boolean | null {
  return null;
}

export function LiveDispatchBadge({
  className = "",
}: {
  className?: string;
}) {
  const isActive = useSyncExternalStore(
    subscribeIstMinute,
    isIstBusinessHours,
    getServerSnapshot
  );

  if (isActive === true) {
    return (
      <div
        className={`inline-flex min-h-[40px] sm:min-h-[36px] max-w-full items-center gap-2 rounded-full border border-[#16A34A]/35 bg-white px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold leading-tight text-[#304B8E] ${className}`}
      >
        <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
          <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-[#16A34A] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
        </span>
        <span className="truncate sm:overflow-visible sm:whitespace-normal">
          Technicians Active Now • 60–90 Min Mumbai Dispatch
        </span>
      </div>
    );
  }

  if (isActive === false) {
    return (
      <div
        className={`inline-flex min-h-[40px] sm:min-h-[36px] max-w-full items-center gap-2 rounded-full border border-[#83D7EA] bg-white px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold leading-tight text-[#304B8E] ${className}`}
      >
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500 ring-2 ring-[#83D7EA]/50"
          aria-hidden="true"
        />
        <span>
          Morning Dispatch Starts 9:00 AM • Book First Slot on WhatsApp
        </span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex min-h-[40px] sm:min-h-[36px] max-w-full items-center gap-2 rounded-full border border-[#83D7EA] bg-white px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold leading-tight text-[#304B8E] ${className}`}
    >
      <span
        className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#16A34A]"
        aria-hidden="true"
      />
      <span>09:00 AM – 07:00 PM IST • 60–90 Min Mumbai Dispatch</span>
    </div>
  );
}
