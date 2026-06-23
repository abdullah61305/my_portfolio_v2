'use client';
import { Suspense, lazy, useEffect } from 'react';
const Spline = lazy(() => import('@splinetool/react-spline'));

interface InteractiveRobotSplineProps { 
  scene: string; 
  className?: string; 
}

export function InteractiveRobotSpline({ scene, className }: InteractiveRobotSplineProps) {
  useEffect(() => {
    const removeSplineButton = () => {
      // Remove all elements containing "Built with Spline" text
      document.querySelectorAll('*').forEach(el => {
        try {
          if (el.textContent?.includes('Built with Spline')) {
            el.remove();
          }
          // Check if it's an anchor with spline href
          if (el instanceof HTMLAnchorElement && el.href?.includes('spline')) {
            el.remove();
          }
        } catch (e) {
          // Silently ignore errors
        }
      });
    };

    // Run multiple times to catch elements that load asynchronously
    removeSplineButton();
    const timeout1 = setTimeout(removeSplineButton, 500);
    const timeout2 = setTimeout(removeSplineButton, 1000);
    const timeout3 = setTimeout(removeSplineButton, 2000);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearTimeout(timeout3);
    };
  }, []);

  return (
    <Suspense fallback={
      <div className={`w-full h-full flex items-center justify-center bg-[#0d1410] text-white ${className}`}>
        <svg className="animate-spin h-5 w-5 text-[#6b7a5a] mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l2-2.647z"></path>
        </svg>
      </div>
    }>
      <Spline scene={scene} className={className} />
    </Suspense>
  );
}
