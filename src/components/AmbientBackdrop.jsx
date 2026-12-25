import { useEffect, useState } from 'react';

export default function AmbientBackdrop() {
  const [pointer, setPointer] = useState({ x: 50, y: 40 });

  useEffect(() => {
    const handleMove = (event) => {
      setPointer({ x: (event.clientX / window.innerWidth) * 100, y: (event.clientY / window.innerHeight) * 100 });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div className="ambient-backdrop" aria-hidden="true" style={{ '--pointer-x': `${pointer.x}%`, '--pointer-y': `${pointer.y}%` }}>
      <div className="ambient-grid" />
      <span className="ambient-streak ambient-streak-one" />
      <span className="ambient-streak ambient-streak-two" />
      <span className="ambient-streak ambient-streak-three" />
    </div>
  );
}
