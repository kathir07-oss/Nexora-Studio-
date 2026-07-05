import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  invert?: boolean;
  src?: string;
}

export default function Logo({ className = '', iconOnly = false, size = 'md', invert = false, src = '/images/nexora-logo.png' }: LogoProps) {
  // Size classes for the icon container
  const iconSizes = {
    xs: 'w-6 h-6 rounded-md',
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-14 h-14 rounded-2xl',
    xl: 'w-24 h-24 rounded-[28px]',
    '2xl': 'w-36 h-36 rounded-[40px]'
  };

  // Text sizes corresponding to the logo size
  const textSizes = {
    xs: 'text-xs',
    sm: 'text-sm md:text-base',
    md: 'text-lg md:text-xl',
    lg: 'text-2xl md:text-3xl',
    xl: 'text-4xl md:text-5xl',
    '2xl': 'text-5xl md:text-6xl'
  };

  // Subtitle sizes
  const subtitleSizes = {
    xs: 'text-[5px]',
    sm: 'text-[7px]',
    md: 'text-[9px]',
    lg: 'text-[11px]',
    xl: 'text-[15px]',
    '2xl': 'text-[18px]'
  };

  return (
    <div className={`flex items-center gap-3 ${className}`} id="nexorastudio-logo">
      {/* Logo Icon Container */}
      <div 
        className={`${iconSizes[size]} flex items-center justify-center overflow-hidden transition-transform hover:scale-105 duration-300`}
        id="logo-icon-container"
      >
        <img 
          src={src} 
          alt="Nexora Studio Logo" 
          className={`w-full h-full object-contain ${invert ? 'invert' : ''}`}
          id="logo-icon-image"
        />
      </div>

      {/* Elegant Serif Brand Text (Hidden if iconOnly is true) */}
      {!iconOnly && (
        <div className="flex flex-col select-none" id="logo-text-container">
          <span className={`font-serif font-medium tracking-wide text-gray-950 ${textSizes[size]}`}>
            Nexora Studio
          </span>
          <span className={`font-sans font-medium tracking-[0.25em] text-gray-400 uppercase leading-none mt-0.5 ${subtitleSizes[size]}`}>
            Web Creation Company
          </span>
        </div>
      )}
    </div>
  );
}
