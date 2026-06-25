/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface KapsLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const KapsLogo: React.FC<KapsLogoProps> = ({
  className = '',
  size = 'md',
  showText = true
}) => {
  const sizeMap = {
    sm: { circle: 36, text: 'text-lg', subtext: 'text-[9px]' },
    md: { circle: 46, text: 'text-xl', subtext: 'text-[10px]' },
    lg: { circle: 64, text: 'text-2xl', subtext: 'text-xs' },
    xl: { circle: 96, text: 'text-3xl', subtext: 'text-sm' }
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 ${className}`} id={`kaps-logo-${size}`}>
      {/* Sleek Bold KP Badge */}
      <div 
        className="relative shrink-0 select-none flex items-center justify-center rounded-full border border-slate-800 bg-gradient-to-br from-slate-950 to-slate-900 shadow-md"
        style={{ width: currentSize.circle, height: currentSize.circle }}
      >
        <span className="font-sans font-black tracking-tighter leading-none text-white select-none bg-gradient-to-r from-white via-slate-100 to-sky-400 bg-clip-text text-transparent" style={{ fontSize: `${currentSize.circle * 0.44}px` }}>
          KP
        </span>
        
        {/* Elegant blue active dot representing plumbing flow/heating */}
        <span className="absolute bottom-[20%] right-[20%] w-[12%] h-[12%] rounded-full bg-sky-400 shadow-[0_0_8px_rgba(14,165,233,0.6)]" />
      </div>

      {/* Modern Bold KAPS Branding Typography */}
      {showText && (
        <div className="flex flex-col select-none text-left">
          <div className="flex items-baseline">
            <span className={`font-display ${currentSize.text} font-black tracking-tight text-white`}>
              KAPS
            </span>
            <span className={`font-sans ${currentSize.text} font-light tracking-wider text-sky-400 ml-1.5`}>
              Plumbing
            </span>
          </div>
          <span className={`font-sans ${currentSize.subtext} font-semibold uppercase tracking-[0.25em] text-slate-400 -mt-1`}>
            &amp; Heating Services
          </span>
        </div>
      )}
    </div>
  );
};
