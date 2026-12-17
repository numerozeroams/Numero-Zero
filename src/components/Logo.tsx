import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  scrolled?: boolean;
}

export default function Logo({ className = '', size = 'md', scrolled = false }: LogoProps) {
  const [hasError, setHasError] = useState(false);
  const isLg = size === 'lg';
  const isSm = size === 'sm';

  const logoWidth = isSm ? 'w-36' : isLg ? 'w-64' : 'w-48';

  if (hasError) {
    // Elegant typographic fallback text in case external asset load is blocked or fails
    return (
      <div className={`flex items-center gap-1.5 select-none ${className}`} id="logo_root_fallback">
        <div className="flex flex-col leading-none text-left" id="logo_text_container">
          <span className={`${isSm ? 'text-[9px]' : isLg ? 'text-xl' : 'text-xs'} font-mono uppercase tracking-widest ${scrolled ? 'text-stone-800' : 'text-amber-400'} font-bold`}>
            Bistrot
          </span>
          <span className={`${isSm ? 'text-sm' : isLg ? 'text-2xl' : 'text-lg'} font-serif font-bold tracking-tight ${scrolled ? 'text-rose-800' : 'text-white'}`}>
            Numero Zero
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center select-none ${className}`} id="logo_root">
      <img
        src="https://numerozero.nl/assets/numero_zero_logo-B1rwO6b5.png"
        referrerPolicy="no-referrer"
        alt="Bistrot Numero Zero Logo"
        onError={() => setHasError(true)}
        className={`object-contain h-auto transition-all duration-300 ${logoWidth} ${
          scrolled 
            ? 'filter-none' // Show real brand logo as dark/original
            : 'brightness-0 invert' // Gracefully make it clean white when over transparent dark hero
        }`}
        id="logo_img"
      />
    </div>
  );
}

