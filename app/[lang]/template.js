'use client';
import { useEffect, useState } from 'react';

// Re-mounted on every navigation: soft page entrance (disabled under reduced motion in CSS).
// Not on the first load: content starting at opacity 0 would hide the hero from the browser's
// largest-paint measure (LCP) and delay what the visitor sees first.
export default function Template({ children }) {
  const [animate] = useState(() => typeof window !== 'undefined' && window.__irisNavigated === true);
  useEffect(() => {
    window.__irisNavigated = true;
  }, []);
  return <div className={animate ? 'page-enter' : undefined}>{children}</div>;
}
