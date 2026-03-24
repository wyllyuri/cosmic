"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function StarfieldBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Create stars
    const starsCount = 100;
    const container = containerRef.current;
    
    for (let i = 0; i < starsCount; i++) {
      const star = document.createElement("div");
      star.className = "absolute rounded-full bg-white";
      
      const size = Math.random() * 2 + 1;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      
      // opacity varies
      star.style.opacity = `${Math.random() * 0.7 + 0.1}`;
      
      container.appendChild(star);
      
      // GSAP Animation - Twinkling
      gsap.to(star, {
        opacity: Math.random() * 0.5 + 0.2,
        scale: Math.random() * 1.5 + 0.5,
        duration: Math.random() * 3 + 1,
        yoyo: true,
        repeat: -1,
        ease: "power1.inOut",
        delay: Math.random() * 2
      });

      // GSAP Animation - Gentle movement
      gsap.to(star, {
        x: `+=${Math.random() * 100 - 50}`,
        y: `+=${Math.random() * 100 - 50}`,
        duration: Math.random() * 20 + 10,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    }

    return () => {
      // Cleanup
      while(container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-gradient-to-b from-[#06020E] via-[#0f0c29] to-[#06020E]"
    />
  );
}
