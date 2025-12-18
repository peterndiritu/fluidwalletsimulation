
import React from 'react';

interface FluidLogoProps {
  className?: string;
}

const FluidLogo: React.FC<FluidLogoProps> = ({ className = "w-10 h-10" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className} 
      fill="currentColor" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Recreating the three-bar staggered logo from the image */}
      <rect x="32" y="22" width="58" height="16" rx="8" />
      <rect x="16" y="44" width="58" height="16" rx="8" />
      <rect x="0" y="66" width="58" height="16" rx="8" />
    </svg>
  );
};

export default FluidLogo;
