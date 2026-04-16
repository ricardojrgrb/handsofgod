import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-xs leading-tight';
      case 'lg':
        return 'text-base leading-tight';
      default:
        return 'text-sm leading-tight';
    }
  };

  return (
    <div className={`font-mono ${getSizeClasses()} ${className}`}>
      <pre className="text-green-400 whitespace-pre">
{`    ╔═══════════════════════════╗
    ║         🙏  H♰G  🙏        ║
    ║                           ║
    ║     ┌─────────────────┐     ║
    ║     │  HANDS OF GOD   │     ║
    ║     └─────────────────┘     ║
    ║                           ║
    ║     ✋              ✋      ║
    ║       ╲          ╱        ║
    ║         ╲      ╱          ║
    ║           ╲  ╱            ║
    ║             ╱╲            ║
    ║           ╱    ╲          ║
    ║         ╱        ╲        ║
    ║       ╱            ╲      ║
    ║     ✨   Terminal    ✨     ║
    ████████████████████████████`}
      </pre>
    </div>
  );
};

export default Logo;