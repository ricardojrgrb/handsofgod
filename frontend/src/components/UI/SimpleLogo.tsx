import React from 'react';

interface SimpleLogoProps {
  className?: string;
}

const SimpleLogo: React.FC<SimpleLogoProps> = ({ className = '' }) => {
  return (
    <div className={`font-mono text-green-400 font-bold ${className}`}>
      <span className="text-xl">🙏</span>
      <span className="mx-2 text-lg">H♰G</span>
      <span className="text-xl">🙏</span>
    </div>
  );
};

export default SimpleLogo;