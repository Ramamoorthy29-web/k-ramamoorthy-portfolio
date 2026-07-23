/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';

function getRGBA(colorStr: string, alpha: number): string {
  const match = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (match) {
    return `rgba(${match[1]}, ${match[2]}, ${match[3]}, ${alpha})`;
  }
  return colorStr;
}

interface InteractiveCanvasProps {
  activeSection: string;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  color: string;
  size: number;
  alpha: number;
  pulseSpeed: number;
  pulsePhase: number;
  vx: number;
  vy: number;
  vz: number;
}

interface Connection {
  p1: number;
  p2: number;
  maxDist: number;
  color: string;
}

export default function InteractiveCanvas({ activeSection }: InteractiveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef({ current: 0, target: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle pool
    const numParticles = 240;
    const particles: Particle[] = [];
    const connections: Connection[] = [];

    // Helper functions for geometric generators in 3D
    const setHeroTarget = (p: Particle, i: number) => {
      // Create a double-tilted orbital ring system and a central sphere
      if (i < 80) {
        // Inner sphere
        const phi = Math.acos(-1 + (2 * i) / 80);
        const theta = Math.sqrt(80 * Math.PI) * phi;
        const radius = 120;
        p.targetX = radius * Math.sin(phi) * Math.cos(theta);
        p.targetY = radius * Math.sin(phi) * Math.sin(theta);
        p.targetZ = radius * Math.cos(phi);
        p.color = 'rgba(6, 182, 212, 0.85)'; // Cyan
      } else if (i < 160) {
        // Outer orbit ring A
        const angle = ((i - 80) / 80) * Math.PI * 2;
        const radius = 240;
        p.targetX = radius * Math.cos(angle);
        p.targetY = radius * Math.sin(angle) * 0.4; // Tilted
        p.targetZ = radius * Math.sin(angle) * 0.9;
        p.color = 'rgba(168, 85, 247, 0.8)'; // Purple
      } else {
        // Outer orbit ring B
        const angle = ((i - 160) / 80) * Math.PI * 2;
        const radius = 260;
        p.targetX = radius * Math.cos(angle) * 0.5;
        p.targetY = radius * Math.sin(angle);
        p.targetZ = radius * Math.cos(angle) * 0.85;
        p.color = 'rgba(59, 130, 246, 0.8)'; // Blue
      }
    };

    const setAboutTarget = (p: Particle, i: number) => {
      // A beautiful 3D rippling wavy landscape grid (8x30)
      const rows = 12;
      const cols = 20;
      const col = i % cols;
      const row = Math.floor(i / cols) % rows;
      
      const spacingX = 40;
      const spacingZ = 40;
      
      p.targetX = (col - cols / 2) * spacingX;
      p.targetZ = (row - rows / 2) * spacingZ;
      // Y will wave dynamically inside the loop, base is 0
      p.targetY = 80; // Offset down slightly
      p.color = i % 2 === 0 ? 'rgba(6, 182, 212, 0.75)' : 'rgba(59, 130, 246, 0.75)';
    };

    const setSkillsTarget = (p: Particle, i: number) => {
      // A neural constellation or neural network: a few big central hubs, and orbiting nodes
      const hubIndex = i % 8;
      if (hubIndex === 0) {
        // Star hub
        p.targetX = Math.sin(i) * 180;
        p.targetY = Math.cos(i) * 180;
        p.targetZ = Math.sin(i * 1.5) * 50;
        p.color = 'rgba(6, 182, 212, 0.9)'; // Bright Cyan
        p.size = 5;
      } else {
        // Connect to one of the hubs with some noise
        const hubAngle = (hubIndex / 8) * Math.PI * 2;
        const radius = 60 + (i % 5) * 30;
        p.targetX = Math.cos(hubAngle) * radius + Math.sin(i) * 20;
        p.targetY = Math.sin(hubAngle) * radius + Math.cos(i) * 20;
        p.targetZ = Math.sin(i * 2) * 40;
        p.color = 'rgba(168, 85, 247, 0.65)'; // Purple-magenta
        p.size = 2 + (i % 3);
      }
    };

    const setProjectsTarget = (p: Particle, i: number) => {
      // 3D Wireframe hypercube or series of stacked blocks
      const boxSide = 180;
      const step = boxSide / 5;
      // Map to edge of 3 nested cubes
      const cubeSel = i % 3;
      const sizeMultiplier = [0.6, 1.0, 1.4][cubeSel];
      const side = boxSide * sizeMultiplier;

      // Distribute points along cube vertices and edges
      const edge = i % 12;
      const t = ((i % 10) / 10) - 0.5; // -0.5 to 0.5
      
      switch (edge) {
        case 0: p.targetX = -side/2; p.targetY = -side/2; p.targetZ = t*side; break;
        case 1: p.targetX = side/2; p.targetY = -side/2; p.targetZ = t*side; break;
        case 2: p.targetX = -side/2; p.targetY = side/2; p.targetZ = t*side; break;
        case 3: p.targetX = side/2; p.targetY = side/2; p.targetZ = t*side; break;
        case 4: p.targetX = -side/2; p.targetY = t*side; p.targetZ = -side/2; break;
        case 5: p.targetX = side/2; p.targetY = t*side; p.targetZ = -side/2; break;
        case 6: p.targetX = -side/2; p.targetY = t*side; p.targetZ = side/2; break;
        case 7: p.targetX = side/2; p.targetY = t*side; p.targetZ = side/2; break;
        case 8: p.targetX = t*side; p.targetY = -side/2; p.targetZ = -side/2; break;
        case 9: p.targetX = t*side; p.targetY = side/2; p.targetZ = -side/2; break;
        case 10: p.targetX = t*side; p.targetY = -side/2; p.targetZ = side/2; break;
        default: p.targetX = t*side; p.targetY = side/2; p.targetZ = side/2; break;
      }
      p.color = cubeSel === 0 ? 'rgba(6, 182, 212, 0.7)' : cubeSel === 1 ? 'rgba(59, 130, 246, 0.6)' : 'rgba(168, 85, 247, 0.5)';
    };

    const setTimelineTarget = (p: Particle, i: number) => {
      // 3D Highway / flow: parallel streams rushing forward on Z-axis
      const stream = i % 6;
      const angle = (stream / 6) * Math.PI * 2;
      const radius = 80 + Math.sin(i) * 20;
      
      p.targetX = Math.cos(angle) * radius;
      p.targetY = Math.sin(angle) * radius;
      p.targetZ = -400 + (i * 4); // linear distribution along pipeline depth
      p.color = 'rgba(59, 130, 246, 0.7)';
    };

    const setContactTarget = (p: Particle, i: number) => {
      // Rotating Holographic Globe (lat/long grid)
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const radius = 200;

      // Structure along lat/lon lines
      if (i % 3 === 0) {
        // Longitudinal ring
        const lonAngle = (Math.floor(i / 15) / 8) * Math.PI;
        const latAngle = ((i % 15) / 15) * Math.PI * 2;
        p.targetX = radius * Math.sin(latAngle) * Math.cos(lonAngle);
        p.targetY = radius * Math.cos(latAngle);
        p.targetZ = radius * Math.sin(latAngle) * Math.sin(lonAngle);
      } else {
        // Latitudinal ring
        const latAngle = (Math.floor(i / 15) / 8) * Math.PI;
        const lonAngle = ((i % 15) / 15) * Math.PI * 2;
        p.targetX = radius * Math.cos(lonAngle) * Math.sin(latAngle);
        p.targetY = radius * Math.cos(latAngle);
        p.targetZ = radius * Math.sin(lonAngle) * Math.sin(latAngle);
      }
      p.color = i % 4 === 0 ? 'rgba(6, 182, 212, 0.85)' : 'rgba(168, 85, 247, 0.65)';
    };

    // Initialize Particles
    for (let i = 0; i < numParticles; i++) {
      const p: Particle = {
        x: (Math.random() - 0.5) * width * 1.5,
        y: (Math.random() - 0.5) * height * 1.5,
        z: (Math.random() - 0.5) * 500,
        targetX: 0,
        targetY: 0,
        targetZ: 0,
        color: 'rgba(6, 182, 212, 0.8)',
        size: Math.random() * 2 + 1.5,
        alpha: 0.2 + Math.random() * 0.8,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        pulsePhase: Math.random() * Math.PI * 2,
        vx: 0,
        vy: 0,
        vz: 0,
      };

      setHeroTarget(p, i);
      particles.push(p);
    }

    // Set particle targets based on active section
    const updateTargets = (section: string) => {
      particles.forEach((p, i) => {
        // Reset base sizes
        p.size = Math.random() * 2 + 1.2;
        
        switch (section) {
          case 'hero':
            setHeroTarget(p, i);
            break;
          case 'about':
            setAboutTarget(p, i);
            break;
          case 'skills':
            setSkillsTarget(p, i);
            break;
          case 'projects':
            setProjectsTarget(p, i);
            break;
          case 'experience':
          case 'education':
          case 'leadership':
            setTimelineTarget(p, i);
            break;
          case 'contact':
            setContactTarget(p, i);
            break;
          default:
            setHeroTarget(p, i);
        }
      });
    };

    updateTargets(activeSection);

    // Mouse movement listeners
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX - width / 2) * 0.5;
      mouseRef.current.targetY = (e.clientY - height / 2) * 0.5;
    };

    // Scroll listeners
    const handleScroll = () => {
      scrollRef.current.target = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // Dynamic resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let angleY = 0;
    let angleX = 0;
    let time = 0;

    // Core Animation loop
    const render = () => {
      time += 0.01;
      ctx.fillStyle = 'rgba(3, 7, 18, 0.08)'; // Smooth trail blur
      ctx.fillRect(0, 0, width, height);

      // Mouse smoothing
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Scroll smoothing
      scrollRef.current.current += (scrollRef.current.target - scrollRef.current.current) * 0.06;

      // Slow idle rotation
      angleY += 0.003;
      angleX = Math.sin(time * 0.2) * 0.15;

      // Add mouse drag tilt
      const rotationY = angleY + mouseRef.current.x * 0.003;
      const rotationX = angleX + mouseRef.current.y * 0.003;

      // 3D projection constant
      const fov = 350;
      const cx = width / 2;
      const cy = height / 2;

      // Pre-calculate sin/cos
      const cosY = Math.cos(rotationY);
      const sinY = Math.sin(rotationY);
      const cosX = Math.cos(rotationX);
      const sinX = Math.sin(rotationX);

      // Temp projected points array for drawing connecting lines
      const projected: { x: number; y: number; z: number; color: string; size: number; alpha: number }[] = [];

      particles.forEach((p, i) => {
        // Rippling about layout wave modification
        if (activeSection === 'about') {
          // Dynamic wave height
          const waveFreq = 0.08;
          p.targetY = 40 + Math.sin(p.targetX * waveFreq + time * 2) * Math.cos(p.targetZ * waveFreq + time * 2) * 35;
        }

        // Space/Timeline flow effect
        if (activeSection === 'experience' || activeSection === 'education' || activeSection === 'leadership') {
          p.targetZ -= 1.5;
          if (p.targetZ < -400) {
            p.targetZ = 400; // Recirculate timeline particles
          }
        }

        // Interpolate to targets
        const morphSpeed = 0.05;
        p.x += (p.targetX - p.x) * morphSpeed;
        p.y += (p.targetY - p.y) * morphSpeed;
        p.z += (p.targetZ - p.z) * morphSpeed;

        // 3D rotation on Y-axis and X-axis
        // First rotate on Y
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.z * cosY + p.x * sinY;

        // Then rotate on X
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y * sinX;

        // Camera offset depth (Z translation)
        let cameraZ = z2 + 500;
        if (activeSection === 'hero') {
          // Slight zoom back based on scroll
          cameraZ += scrollRef.current.current * 0.25;
        }

        // Avoid division by zero
        if (cameraZ > 50) {
          const scale = fov / cameraZ;
          const px = x1 * scale + cx;
          const py = y2 * scale + cy;

          // Pulse sizing
          const pulse = Math.sin(time * 5 + p.pulsePhase) * 0.4 + 0.8;
          const currentSize = p.size * scale * 0.15 * pulse;

          // Alpha fade by depth
          const depthAlpha = Math.min(1.0, Math.max(0.1, (800 - cameraZ) / 600)) * p.alpha;

          projected.push({
            x: px,
            y: py,
            z: cameraZ,
            color: p.color,
            size: currentSize > 0.1 ? currentSize : 0.1,
            alpha: depthAlpha,
          });
        } else {
          projected.push({ x: -1000, y: -1000, z: cameraZ, color: p.color, size: 0, alpha: 0 });
        }
      });

      // Draw Connection Lines (constellation effect)
      // To prevent CPU bottleneck, we only query close items or predefined grids
      ctx.lineWidth = 0.55;
      
      if (activeSection === 'hero' || activeSection === 'skills' || activeSection === 'projects') {
        const threshold = activeSection === 'skills' ? 450 : 350;
        
        for (let i = 0; i < projected.length; i++) {
          const p1 = projected[i];
          if (p1.x < 0 || p1.x > width || p1.y < 0 || p1.y > height) continue;

          // Connect nearby nodes
          let connectedCount = 0;
          for (let j = i + 1; j < projected.length; j++) {
            if (connectedCount > 3) break; // Limit lines per node to preserve performance

            const p2 = projected[j];
            if (p2.x < 0 || p2.x > width || p2.y < 0 || p2.y > height) continue;

            // 3D Distance check
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dz = particles[i].z - particles[j].z;
            const distSq = dx * dx + dy * dy + dz * dz;

            if (distSq < threshold * threshold) {
              const distance = Math.sqrt(distSq);
              const alphaFactor = (1.0 - distance / threshold) * p1.alpha * p2.alpha * 0.35;

              if (alphaFactor > 0.02) {
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                
                // Color gradient between connected nodes
                const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
                grad.addColorStop(0, getRGBA(p1.color, alphaFactor));
                grad.addColorStop(1, getRGBA(p2.color, alphaFactor));
                
                ctx.strokeStyle = grad;
                ctx.stroke();
                connectedCount++;
              }
            }
          }
        }
      } else if (activeSection === 'about') {
        // Draw grid meshes
        const cols = 20;
        for (let r = 0; r < 12; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            if (idx >= projected.length) continue;

            const curr = projected[idx];
            if (curr.x < 0 || curr.x > width) continue;

            // Connect Right
            if (c < cols - 1) {
              const right = projected[idx + 1];
              if (right && right.x >= 0 && right.x <= width) {
                ctx.beginPath();
                ctx.moveTo(curr.x, curr.y);
                ctx.lineTo(right.x, right.y);
                ctx.strokeStyle = `rgba(6, 182, 212, ${curr.alpha * 0.15})`;
                ctx.stroke();
              }
            }
            // Connect Down
            if (r < 11) {
              const down = projected[idx + cols];
              if (down && down.x >= 0 && down.x <= width) {
                ctx.beginPath();
                ctx.moveTo(curr.x, curr.y);
                ctx.lineTo(down.x, down.y);
                ctx.strokeStyle = `rgba(59, 130, 246, ${curr.alpha * 0.15})`;
                ctx.stroke();
              }
            }
          }
        }
      } else if (activeSection === 'contact') {
        // Connect longitude and latitude lines
        const linesPerGroup = 15;
        for (let i = 0; i < projected.length; i++) {
          const curr = projected[i];
          if (curr.x < 0 || curr.x > width) continue;

          if (i % linesPerGroup < linesPerGroup - 1) {
            const next = projected[i + 1];
            if (next && next.x >= 0 && next.x <= width) {
              const dx = particles[i].x - particles[i+1].x;
              const dy = particles[i].y - particles[i+1].y;
              const dz = particles[i].z - particles[i+1].z;
              const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
              if (dist < 120) {
                ctx.beginPath();
                ctx.moveTo(curr.x, curr.y);
                ctx.lineTo(next.x, next.y);
                ctx.strokeStyle = `rgba(6, 182, 212, ${curr.alpha * 0.2})`;
                ctx.stroke();
              }
            }
          }
        }
      }

      // Render the Particles themselves
      projected.forEach((p) => {
        if (p.x < 0 || p.x > width || p.y < 0 || p.y > height) return;

        // Outer glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = getRGBA(p.color, p.alpha * 0.25);
        ctx.fill();

        // Inner solid core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = getRGBA(p.color, p.alpha);
        ctx.fill();
      });

      // Ambient scanline overlay
      ctx.fillStyle = 'rgba(6, 182, 212, 0.015)';
      for (let y = 0; y < height; y += 4) {
        ctx.fillRect(0, y, width, 1);
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeSection]);

  return (
    <canvas
      ref={canvasRef}
      id="cinematic-canvas-bg"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 transition-opacity duration-1000 bg-slate-950"
      style={{ opacity: 0.95 }}
    />
  );
}
