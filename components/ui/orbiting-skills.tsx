'use client';

import React, { useEffect, useRef } from 'react';

interface Skill {
  name: string;
  icon: string;
}

const skillsConfig: Skill[] = [
  { name: 'Next.js', icon: '▲' },
  { name: 'React', icon: '⚛' },
  { name: 'Node.js', icon: '⬢' },
  { name: 'Python', icon: '🐍' },
  { name: 'SQL', icon: '🗄' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'TypeScript', icon: '📘' },
  { name: 'TensorFlow', icon: '🧠' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'Supabase', icon: '🔥' },
  { name: 'Express.js', icon: '⚡' },
  { name: 'Tailwind CSS', icon: '🎨' },
  { name: 'Groq', icon: '🚀' },
  { name: 'QLoRA', icon: '⚙️' },
];

export function GlowingOrbitPath({ radius }: { radius: number }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 500 500"
    >
      <defs>
        <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(0, 255, 255, 0.3)" />
          <stop offset="50%" stopColor="rgba(147, 51, 234, 0.3)" />
          <stop offset="100%" stopColor="rgba(0, 255, 255, 0.3)" />
        </linearGradient>
      </defs>
      <circle
        cx="250"
        cy="250"
        r={radius}
        fill="none"
        stroke="url(#orbitGradient)"
        strokeWidth="1"
        strokeDasharray="5,5"
      />
    </svg>
  );
}

export function OrbitingSkill({ 
  skill, 
  index, 
  total,
  radius 
}: { 
  skill: Skill; 
  index: number; 
  total: number;
  radius: number;
}) {
  const angle = (index / total) * Math.PI * 2;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;

  return (
    <div
      className="absolute"
      style={{
        left: '50%',
        top: '50%',
        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
      }}
    >
      <div className="flex flex-col items-center gap-2 group">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-300"></div>
          <div className="relative bg-[#0d1410] border border-[#6b7a5a] rounded-lg px-3 py-2 flex items-center justify-center w-12 h-12 hover:border-cyan-500 transition-colors">
            <span className="text-xl">{skill.icon}</span>
          </div>
        </div>
        <span className="text-xs text-[#a8e6a1] group-hover:text-white transition-colors whitespace-nowrap font-medium">
          {skill.name}
        </span>
      </div>
    </div>
  );
}

export function OrbitingSkills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRadius = 120;
  const outerRadius = 200;
  const skillsPerOrbit = 7;
  const innerSkills = skillsConfig.slice(0, skillsPerOrbit);
  const outerSkills = skillsConfig.slice(skillsPerOrbit);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number;
    let rotation = 0;
    let lastTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const deltaTime = (now - lastTime) / 1000; // Convert to seconds
      lastTime = now;

      // Smooth rotation: 30 degrees per second
      rotation += 30 * deltaTime;
      if (rotation >= 360) rotation -= 360; // Keep rotation within 0-360 for performance

      container.style.transform = `rotate(${rotation}deg)`;
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="w-full h-screen relative flex items-center justify-center overflow-hidden">
      <div
        ref={containerRef}
        className="relative w-full h-full transition-transform"
        style={{ width: '500px', height: '500px' }}
      >
        <GlowingOrbitPath radius={innerRadius} />
        <GlowingOrbitPath radius={outerRadius} />
        
        {innerSkills.map((skill, index) => (
          <OrbitingSkill
            key={skill.name}
            skill={skill}
            index={index}
            total={innerSkills.length}
            radius={innerRadius}
          />
        ))}

        {outerSkills.map((skill, index) => (
          <OrbitingSkill
            key={skill.name}
            skill={skill}
            index={index}
            total={outerSkills.length}
            radius={outerRadius}
          />
        ))}

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-xl"></div>
            <div className="relative bg-[#0d1410] border border-[#a8e6a1] rounded-full w-16 h-16 flex items-center justify-center">
              <div className="text-2xl">💻</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
