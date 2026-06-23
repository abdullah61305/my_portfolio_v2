'use client';

import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Preload Spline scene in iframe
    const preloadSpline = async () => {
      try {
        // Create hidden iframe to preload Spline
        const iframe = document.createElement('iframe');
        iframe.src = 'https://my.spline.design/PyzDhpQ9E5f1E3MT/scene';
        iframe.style.display = 'none';
        document.body.appendChild(iframe);

        // Track progress
        let currentProgress = 10;
        const progressInterval = setInterval(() => {
          if (currentProgress < 90) {
            currentProgress += Math.random() * 20;
            setProgress(Math.min(currentProgress, 90));
          }
        }, 300);

        // Wait for Spline to load (longer timeout to ensure complete load)
        await new Promise((resolve) => setTimeout(resolve, 5000));

        // Complete loading
        clearInterval(progressInterval);
        setProgress(100);

        // Brief pause before transition
        await new Promise((resolve) => setTimeout(resolve, 300));

        // Cleanup iframe
        document.body.removeChild(iframe);
        onLoadingComplete();
      } catch (error) {
        console.log('[v0] Preload error:', error);
        setProgress(100);
        onLoadingComplete();
      }
    };

    preloadSpline();
  }, [onLoadingComplete]);

  return (
    <div className="min-h-screen bg-[#0d1410] flex items-center justify-center">
      <div className="text-center space-y-12 max-w-md px-4">
        {/* Header */}
        <div className="space-y-6">
          <div className="text-[#a8e6a1] text-2xl font-inter tracking-widest">
            PORTFOLIO · 2026
          </div>
          <div className="text-[#a8e6a1] text-5xl font-inter font-bold tracking-wider">
            ABDULLAH FAROOQ
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-4">
          <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#a8e6a1] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="text-[#a8e6a1] text-sm font-inter tracking-wider">
            {Math.round(progress)}%
          </div>
        </div>
      </div>
    </div>
  );
}
