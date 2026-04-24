import React from 'react';

export const Circle: React.FC<{ className?: string; children?: React.ReactNode }> = ({ className, children }) => (
  <div className={`rounded-full bg-primary ${className}`}>
    {children}
  </div>
);


export const Rectangle: React.FC<{ className?: string; children?: React.ReactNode }> = ({ className, children }) => (
  <div className={`${className}`}>
    {children}
  </div>
);

export const Triangle: React.FC<{ className?: string; color?: string }> = ({ className, color = "currentColor" }) => (
  <svg viewBox="0 0 100 100" className={className} fill={color}>
    <path d="M50 0 L100 100 L0 100 Z" />
  </svg>
);

// Fix: Removed duplicate identifier 'React' on line 22
export const CustomShape: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`relative ${className}`}>
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 256 256"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        <linearGradient id="gradShapeHero" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--primary-hex, #0144c5)" />
          <stop offset="100%" stopColor="var(--primary-hex, #0144c5)" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      <path
        d="M 152 70.059 L 201.539 20.519 L 235.48 54.461 L 185.941 104 L 256 104 L 256 152 L 185.941 152 L 235.48 201.539 L 201.539 235.48 L 152 185.941 L 152 256 L 104 256 L 104 185.941 L 54.46 235.48 L 20.52 201.539 L 70.059 152 L 0 152 L 0 104 L 70.059 104 L 20.519 54.46 L 54.461 20.52 L 104 70.059 L 104 0 L 152 0 Z"
        fill="url(#gradShapeHero)"
      />
    </svg>
  </div>
);




export const GridPattern: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`absolute inset-0 pointer-events-none ${className}`} 
       style={{
         backgroundImage: 'linear-gradient(var(--primary-hex, #0144c5) 1px, transparent 1px), linear-gradient(90deg, var(--primary-hex, #0144c5) 1px, transparent 1px)',
         backgroundSize: '60px 60px'
       }}
  />
);