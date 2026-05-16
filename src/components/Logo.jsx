import React from 'react';

const Logo = ({ textWhite = false }) => {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {/* Logo Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 130"
        className="w-10 sm:w-11 h-auto text-primary"
        fill="currentColor"
      >
        <rect width="100" height="130" rx="20" />
        <path
          d="M 22 68 L 42 88 L 82 40"
          stroke="white"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect x="35" y="14" width="30" height="6" rx="3" fill="white" />
        <circle cx="50" cy="112" r="6" fill="white" />
      </svg>

      {/* Logo Text */}
      <div className="flex flex-col justify-center">
        <div className={`text-[2rem] sm:text-[2.5rem] font-black tracking-tight leading-none mb-1 ${textWhite ? 'text-white' : 'text-primary'}`}>
          Fix<span className="text-secondary">est</span>
        </div>
        <div className={`text-[0.65rem] sm:text-[0.8rem] font-bold leading-none tracking-wide ${textWhite ? 'text-gray-300' : 'text-gray-600'}`}>
          Doorstep Repair Service
        </div>
      </div>
    </div>
  );
};

export default Logo;
