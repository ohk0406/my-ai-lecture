import React from 'react';

export default function Logo({ className = "h-8 w-auto", showText = true }: { className?: string, showText?: boolean }) {
  return (
    <div className="flex items-center space-x-2.5">
      <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* L shape (Left, Royal Blue) */}
        <path 
          d="M35 25V85H75" 
          stroke="#1E40AF" 
          strokeWidth="14" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        {/* P shape (Right, Bright Blue, overlapping) */}
        <path 
          d="M55 25H85C96.598 25 106 34.402 106 46C106 57.598 96.598 67 85 67H55V95" 
          stroke="#3B82F6" 
          strokeWidth="14" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
      </svg>
      {showText && (
        <div className="flex flex-col text-left">
          <span className="font-extrabold text-xl leading-none tracking-tight text-slate-900">가능성연구소</span>
          <span className="text-[10px] text-blue-600 font-semibold tracking-widest mt-0.5">POSSIBILITY INSTITUTE</span>
        </div>
      )}
    </div>
  );
}
