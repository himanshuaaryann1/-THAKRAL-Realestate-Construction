import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(onComplete, 600);
          }, 200);
          return 100;
        }
        return prev + 4;
      });
    }, 40);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-opacity duration-700 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Blueprint Building SVG */}
      <div className="mb-10">
        <svg
          width="180"
          height="160"
          viewBox="0 0 180 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ground line */}
          <line
            x1="10" y1="148" x2="170" y2="148"
            stroke="#1B3A6B" strokeWidth="2"
            className="blueprint-line"
            style={{ animationDelay: '0s', animationDuration: '0.5s' }}
          />
          {/* Main building outline */}
          <rect
            x="50" y="40" width="80" height="108"
            stroke="#1B3A6B" strokeWidth="2" fill="none"
            className="blueprint-line"
            style={{ animationDelay: '0.2s', animationDuration: '0.8s' }}
          />
          {/* Roof */}
          <polyline
            points="40,40 90,12 140,40"
            stroke="#E07B39" strokeWidth="2.5" fill="none"
            className="blueprint-line"
            style={{ animationDelay: '0.5s', animationDuration: '0.6s' }}
          />
          {/* Windows row 1 */}
          <rect x="62" y="55" width="20" height="18" stroke="#1B3A6B" strokeWidth="1.5" fill="none"
            className="blueprint-line"
            style={{ animationDelay: '0.8s', animationDuration: '0.4s' }}
          />
          <rect x="98" y="55" width="20" height="18" stroke="#1B3A6B" strokeWidth="1.5" fill="none"
            className="blueprint-line"
            style={{ animationDelay: '0.9s', animationDuration: '0.4s' }}
          />
          {/* Windows row 2 */}
          <rect x="62" y="85" width="20" height="18" stroke="#1B3A6B" strokeWidth="1.5" fill="none"
            className="blueprint-line"
            style={{ animationDelay: '1.0s', animationDuration: '0.4s' }}
          />
          <rect x="98" y="85" width="20" height="18" stroke="#1B3A6B" strokeWidth="1.5" fill="none"
            className="blueprint-line"
            style={{ animationDelay: '1.1s', animationDuration: '0.4s' }}
          />
          {/* Door */}
          <rect x="77" y="110" width="26" height="38" stroke="#1B3A6B" strokeWidth="1.5" fill="none"
            className="blueprint-line"
            style={{ animationDelay: '1.2s', animationDuration: '0.4s' }}
          />
          {/* Chimney */}
          <rect x="118" y="20" width="10" height="24" stroke="#1B3A6B" strokeWidth="1.5" fill="none"
            className="blueprint-line"
            style={{ animationDelay: '0.6s', animationDuration: '0.4s' }}
          />
          {/* Grid lines (blueprint feel) */}
          <line x1="10" y1="14" x2="170" y2="14" stroke="#1B3A6B" strokeWidth="0.3" strokeDasharray="4,4" opacity="0.3"/>
          <line x1="10" y1="40" x2="170" y2="40" stroke="#1B3A6B" strokeWidth="0.3" strokeDasharray="4,4" opacity="0.3"/>
          <line x1="10" y1="80" x2="170" y2="80" stroke="#1B3A6B" strokeWidth="0.3" strokeDasharray="4,4" opacity="0.3"/>
          <line x1="10" y1="120" x2="170" y2="120" stroke="#1B3A6B" strokeWidth="0.3" strokeDasharray="4,4" opacity="0.3"/>
          <line x1="45" y1="10" x2="45" y2="148" stroke="#1B3A6B" strokeWidth="0.3" strokeDasharray="4,4" opacity="0.3"/>
          <line x1="90" y1="10" x2="90" y2="148" stroke="#1B3A6B" strokeWidth="0.3" strokeDasharray="4,4" opacity="0.3"/>
          <line x1="135" y1="10" x2="135" y2="148" stroke="#1B3A6B" strokeWidth="0.3" strokeDasharray="4,4" opacity="0.3"/>
        </svg>
      </div>

      {/* Company Name */}
      <div className="text-center mb-2">
        <div className="text-[11px] font-body font-medium tracking-[0.35em] text-[#E07B39] uppercase mb-2">
          Est. 1989
        </div>
        <h1 className="font-heading text-[26px] md:text-[32px] font-bold tracking-wider text-[#1B3A6B] uppercase leading-tight">
          DREAM ENTERPRISES
        </h1>
        <h1 className="font-heading text-[26px] md:text-[32px] font-bold tracking-wider text-[#1B3A6B] uppercase leading-tight">
          & CONSTRUCTION
        </h1>
      </div>

      <div className="text-[12px] font-body text-[#4A5568] tracking-[0.2em] uppercase mb-10">
        Building Trust. Creating Landmarks.
      </div>

      {/* Progress bar */}
      <div className="w-48 h-[2px] bg-gray-200 relative overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-[#E07B39] transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="text-[11px] font-body text-gray-400 mt-2 tracking-widest">
        {progress < 100 ? 'Loading...' : 'Ready'}
      </div>
    </div>
  );
}
