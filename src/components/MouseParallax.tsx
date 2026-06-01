import { useEffect } from 'react';

export default function MouseParallax() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;

      const orb1 = document.querySelector('.orb-1') as HTMLElement;
      const orb2 = document.querySelector('.orb-2') as HTMLElement;
      const orb3 = document.querySelector('.orb-3') as HTMLElement;

      if (orb1) orb1.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px) scale(1)`;
      if (orb2) orb2.style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px) scale(1)`;
      if (orb3) orb3.style.transform = `translate(${x * 0.4}px, ${y * 0.2}px) scale(1)`;
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return null; // This component doesn't render anything
}