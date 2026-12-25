import React from 'react';
import logoImg from '../assets/abu-kalam-nav-logo.webp';

export default function BrandLogo({
  showSubtitle = false,
  iconOnly = false,
  className = '',
}) {
  const heightClass = iconOnly
    ? 'h-7 sm:h-8 w-auto'
    : showSubtitle
    ? 'h-12 sm:h-14 w-auto'
    : 'h-8 sm:h-9 w-auto';

  return (
    <div className={`inline-flex items-center select-none group ${className}`}>
      <img
        src={logoImg}
        alt="Abu Kalam — Full-Stack Software Engineer"
        className={`${heightClass} object-contain transition-transform duration-300 group-hover:scale-[1.03]`}
      />
    </div>
  );
}
