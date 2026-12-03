'use client';

import React from 'react';

interface LogoProps {
  size?: number;
  iconOnly?: boolean;
  className?: string;
  showAgency?: boolean;
}

export function ClipfolioIcon({ size = 32 }: { size?: number }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
    >
      {/* C shape */}
      <path 
        d="M 83 23 A 43 43 0 1 0 83 77 L 68 67.5 A 25 25 0 1 1 68 32.5 Z" 
        fill="currentColor"
      />
      {/* Centered Play Button Triangle */}
      <polygon 
        points="43,35 66,50 43,65" 
        fill="currentColor"
      />
    </svg>
  );
}

export default function Logo({ size = 34, iconOnly = false, showAgency = true }: LogoProps) {
  if (iconOnly) {
    return <ClipfolioIcon size={size} />;
  }

  const iconSize = size;
  const fontSize = size * 0.92;

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
      {/* Icon */}
      <div 
        style={{ 
          color: '#FFFFFF',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          lineHeight: 1,
          filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.15))'
        }}
      >
        <ClipfolioIcon size={iconSize} />
      </div>

      {/* Wordmark */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'baseline' }}>
          <span 
            style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: `${fontSize}px`, 
              fontWeight: 800, 
              letterSpacing: '-0.04em', 
              color: '#FFFFFF', 
              lineHeight: 1,
              marginLeft: '-3px'
            }}
          >
            lipfolio
          </span>
          <span style={{ color: 'var(--accent)', fontSize: `${fontSize}px`, fontWeight: 800, lineHeight: 1 }}>.</span>
        </div>
        
        {showAgency && (
          <span 
            style={{ 
              fontSize: '0.62rem', 
              fontWeight: 700, 
              color: 'var(--text-muted)', 
              letterSpacing: '0.12em', 
              textTransform: 'uppercase',
              marginTop: '3px'
            }}
          >
            Agency
          </span>
        )}
      </div>
    </div>
  );
}
