import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  trail: { x: number; y: number; opacity: number }[];
  hue: number;
  life: number;
  maxLife: number;
}

function ShootingStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    let lastShootingStarTime = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      stars = [];
      const numStars = Math.floor((canvas.width * canvas.height) / 3000);
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.3,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const createShootingStar = (): ShootingStar => {
      const startFromTop = Math.random() > 0.3;
      let x: number, y: number;

      if (startFromTop) {
        x = Math.random() * canvas.width * 1.2 - canvas.width * 0.1;
        y = -10;
      } else {
        x = -10;
        y = Math.random() * canvas.height * 0.5;
      }

      const angle = Math.random() * 0.8 + 0.3; // 17° to 63° downward
      const maxLife = 80 + Math.random() * 60;

      return {
        x,
        y,
        length: Math.random() * 80 + 60,
        speed: Math.random() * 8 + 6,
        angle,
        opacity: 1,
        trail: [],
        hue: Math.random() > 0.7 ? 260 : Math.random() > 0.5 ? 200 : 45, // purple, blue, or warm
        life: 0,
        maxLife,
      };
    };

    const drawStars = (time: number) => {
      for (const star of stars) {
        const twinkle =
          Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.4 + 0.6;
        const opacity = star.opacity * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();

        // Add subtle glow to brighter stars
        if (star.radius > 1) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 3, 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(
            star.x,
            star.y,
            0,
            star.x,
            star.y,
            star.radius * 3
          );
          gradient.addColorStop(0, `rgba(200, 220, 255, ${opacity * 0.3})`);
          gradient.addColorStop(1, `rgba(200, 220, 255, 0)`);
          ctx.fillStyle = gradient;
          ctx.fill();
        }
      }
    };

    const drawShootingStars = () => {
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];

        // Update position
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.life++;

        // Fade out near end of life
        if (ss.life > ss.maxLife * 0.6) {
          ss.opacity = Math.max(
            0,
            1 - (ss.life - ss.maxLife * 0.6) / (ss.maxLife * 0.4)
          );
        }

        // Add to trail
        ss.trail.push({ x: ss.x, y: ss.y, opacity: ss.opacity });
        if (ss.trail.length > ss.length) {
          ss.trail.shift();
        }

        // Draw trail with gradient
        if (ss.trail.length > 1) {
          for (let j = 1; j < ss.trail.length; j++) {
            const t = j / ss.trail.length;
            const alpha = t * ss.opacity * 0.8;
            const width = t * 2.5;

            ctx.beginPath();
            ctx.moveTo(ss.trail[j - 1].x, ss.trail[j - 1].y);
            ctx.lineTo(ss.trail[j].x, ss.trail[j].y);
            ctx.strokeStyle = `hsla(${ss.hue}, 80%, 75%, ${alpha})`;
            ctx.lineWidth = width;
            ctx.lineCap = "round";
            ctx.stroke();
          }

          // Draw bright head
          const head = ss.trail[ss.trail.length - 1];
          const headGradient = ctx.createRadialGradient(
            head.x,
            head.y,
            0,
            head.x,
            head.y,
            8
          );
          headGradient.addColorStop(
            0,
            `hsla(${ss.hue}, 50%, 95%, ${ss.opacity * 0.9})`
          );
          headGradient.addColorStop(
            0.3,
            `hsla(${ss.hue}, 70%, 80%, ${ss.opacity * 0.5})`
          );
          headGradient.addColorStop(1, `hsla(${ss.hue}, 80%, 60%, 0)`);
          ctx.beginPath();
          ctx.arc(head.x, head.y, 8, 0, Math.PI * 2);
          ctx.fillStyle = headGradient;
          ctx.fill();
        }

        // Remove if off screen or life expired
        if (
          ss.x > canvas.width + 100 ||
          ss.y > canvas.height + 100 ||
          ss.life >= ss.maxLife
        ) {
          shootingStars.splice(i, 1);
        }
      }
    };

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawStars(time);

      // Spawn shooting stars at intervals
      if (
        time - lastShootingStarTime > 1500 + Math.random() * 3000 &&
        shootingStars.length < 3
      ) {
        shootingStars.push(createShootingStar());
        lastShootingStarTime = time;
      }

      drawShootingStars();

      animationId = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

export default ShootingStars;
