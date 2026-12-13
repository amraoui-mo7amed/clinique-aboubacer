import React from 'react';

export default function BrandLogo({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18.5" stroke="#38BDF8" strokeOpacity="0.45" />
        <path
          d="M6 20C9.5 13.5 14.5 10.5 20 10.5C25.5 10.5 30.5 13.5 34 20C30.5 26.5 25.5 29.5 20 29.5C14.5 29.5 9.5 26.5 6 20Z"
          stroke="#E2E8F0"
          strokeWidth="1.6"
        />
        <circle cx="20" cy="20" r="4.5" fill="#38BDF8" />
        <circle cx="21.5" cy="18.5" r="1.3" fill="#070A0F" />
      </svg>
      <div className="leading-none">
        <span className="font-display text-xl font-semibold text-white block">Aboubacer</span>
        <span className="text-[10px] uppercase tracking-[0.24em] text-[#38BDF8]">
          Ophtalmologie
        </span>
      </div>
    </div>
  );
}
