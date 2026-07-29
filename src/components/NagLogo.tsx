import React from 'react';

interface NagLogoProps {
  className?: string;
  size?: number | string;
}

export const NagLogo: React.FC<NagLogoProps> = ({ className = 'w-14 h-14', size }) => {
  const style = size ? { width: size, height: size } : {};

  return (
    <svg
      viewBox="20 10 160 145"
      className={`${className} shrink-0 overflow-visible`}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="NAG Network Logo"
    >
      <defs>
        <style>{`
          .nag-serif {
            font-family: 'Georgia', 'Times New Roman', 'Noto Serif', serif;
            font-weight: 800;
          }
        `}</style>
      </defs>

      {/* Letter N - Soft Warm Yellow */}
      <text
        x="52"
        y="62"
        fill="#FDEAA8"
        fontSize="96"
        textAnchor="middle"
        dominantBaseline="central"
        transform="rotate(-12, 52, 62)"
        className="nag-serif"
      >
        N
      </text>

      {/* Letter G - Pastel Mint Teal */}
      <text
        x="142"
        y="48"
        fill="#AEE5DB"
        fontSize="98"
        textAnchor="middle"
        dominantBaseline="central"
        transform="rotate(6, 142, 48)"
        className="nag-serif"
      >
        G
      </text>

      {/* Letter A - Pastel Periwinkle Lavender */}
      <text
        x="98"
        y="92"
        fill="#CBD3F8"
        fontSize="96"
        textAnchor="middle"
        dominantBaseline="central"
        transform="rotate(12, 98, 92)"
        className="nag-serif"
      >
        A
      </text>
    </svg>
  );
};

