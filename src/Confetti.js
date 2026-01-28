import { useEffect, useRef } from "react";

export default function Confetti({ run = false, duration = 3000 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!run) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = ["#f94144", "#f3722c", "#f9c74f", "#90be6d", "#577590"];

    function rand(min, max) {
      return Math.random() * (max - min) + min;
    }

    const particles = [];
    const count = 120;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: width / 2 + rand(-200, 200),
        y: height / 3 + rand(-50, 50),
        vx: rand(-6, 6),
        vy: rand(-10, -2),
        size: rand(4, 10),
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: rand(0, Math.PI * 2),
        spin: rand(-0.2, 0.2),
      });
    }

    let raf;
    let start = performance.now();

    function draw(now) {
      const t = now - start;
      ctx.clearRect(0, 0, width, height);
      for (let p of particles) {
        p.vy += 0.15; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.spin;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const timeout = setTimeout(() => {
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, width, height);
    }, duration);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
      window.removeEventListener("resize", handleResize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [run, duration]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}
