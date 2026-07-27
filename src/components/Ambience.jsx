import { useEffect, useRef } from 'react';

export default function Ambience() {
  const glowRef = useRef(null);

  useEffect(() => {
    function onMove(e) {
      if (glowRef.current) {
        glowRef.current.style.left = e.clientX + 'px';
        glowRef.current.style.top = e.clientY + 'px';
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <div className="bg-noise" />
      <div className="bg-glow-a" />
      <div className="bg-glow-b" />
      <div className="cursor-glow" ref={glowRef} />
    </>
  );
}
