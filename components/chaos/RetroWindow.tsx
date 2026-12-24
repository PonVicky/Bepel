"use client";

import React from "react";

interface RetroWindowProps {
  title: string;
  children: React.ReactNode;
  barColor?: string;
  barTextColor?: string;
  bodyBg?: string;
  className?: string;
  bodyClassName?: string;
  badge?: string;
  badgeColor?: string;
}

export default function RetroWindow({
  title,
  children,
  barColor = "bg-[#FF00FF]",
  barTextColor = "text-black",
  bodyBg = "bg-white",
  className = "",
  bodyClassName = "",
  badge,
  badgeColor = "bg-[#FFFF00]",
}: RetroWindowProps) {
  return (
    <div className={`chaos-card ${bodyBg} relative ${className}`}>
      {/* Retro OS Title Bar */}
      <div
        className={`flex items-center justify-between px-3 py-2 border-b-[3px] border-black ${barColor} ${barTextColor}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-block w-2.5 h-2.5 bg-black shrink-0" />
          <span className="font-mono text-[11px] md:text-[12px] font-black uppercase tracking-wider truncate">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {badge && (
            <span
              className={`px-2 py-0.5 border-2 border-black ${badgeColor} text-black font-mono text-[10px] font-black uppercase leading-none`}
            >
              {badge}
            </span>
          )}
          <span className="w-4 h-4 border-2 border-black bg-white text-black font-mono text-[10px] font-black flex items-center justify-center leading-none">
            _
          </span>
          <span className="w-4 h-4 border-2 border-black bg-white text-black font-mono text-[10px] font-black flex items-center justify-center leading-none">
            □
          </span>
          <span className="w-4 h-4 border-2 border-black bg-[#FF5733] text-black font-mono text-[10px] font-black flex items-center justify-center leading-none">
            ×
          </span>
        </div>
      </div>

      {/* Window Content */}
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}
