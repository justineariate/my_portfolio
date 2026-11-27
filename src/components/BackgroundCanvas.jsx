import { useEffect, useRef, useState } from "react";

const CONFIG = {
  snow: {
    colors: ["#bfdbfe", "#93c5fd", "#60a5fa", "#a5b4fc", "#dbeafe"],
    minSize: 1.1,
    maxSize: 2.8,
    minVy: 30,
    maxVy: 85,
    count: 95,
    petals: false,
  },
  blossom: {
    colors: ["#fbcfe8", "#f9a8d4", "#fda4af", "#f472b6", "#fecdd3"],
    minSize: 1.4,
    maxSize: 3.1,
    minVy: 26,
    maxVy: 72,
    count: 70,
    petals: true,
  },
  off: {
    colors: [],
    minSize: 1,
    maxSize: 2,
    minVy: 30,
    maxVy: 70,
    count: 0,
    petals: false,
  },
};

// blue palette for the click starburst (matches the reference image)
const SPARK_COLORS = ["#2563eb", "#3b82f6", "#60a5fa", "#1d4ed8"];

export function BackgroundCanvas() {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("off");

  useEffect(() => {
    const handler = (e) => {
      if (e.detail && e.detail.mode !== undefined) setMode(e.detail.mode);
    };
    window.addEventListener("bgmodechange", handler);
    return () => window.removeEventListener("bgmodechange", handler);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width, height;
    let ambient = [];
    let sparks = [];
    let animId = null;
    let last = performance.now();

    const conf = CONFIG[mode] || CONFIG.off;
    const rr = (a, b) => Math.random() * (b - a) + a;
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function makeAmbient() {
      const p = {
        x: rr(0, width),
        y: rr(-height, 0),
        vx: rr(-6, 6),
        vy: rr(conf.minVy, conf.maxVy),
        size: rr(conf.minSize, conf.maxSize),
        angle: rr(0, Math.PI * 2),
        va: rr(-0.35, 0.35),
        life: rr(0.55, 1),
        alpha: 0,
        color: pick(conf.colors),
        shape: conf.petals ? "petal" : "circle",
        wobble: rr(0.15, 0.6),
        phase: rr(0, Math.PI * 2),
      };
      p.alpha = p.life;
      return p;
    }

    function initAmbient() {
      ambient = [];
      for (let i = 0; i < conf.count; i++) {
        const p = makeAmbient();
        // Distribute particles across the viewport so the flow
        // is continuous and infinite rather than one clustered wave.
        p.y = rr(-height, 0);
        p.alpha = p.life;
        ambient.push(p);
      }
    }

    // Blue radial starburst from a click point
    function spawnSpark(x, y) {
      // cap total sparks to avoid unbounded growth / lag
      if (sparks.length > 180) return;
      const rays = 12;
      for (let i = 0; i < rays; i++) {
        const angle = (Math.PI * 2 * i) / rays + rr(-0.07, 0.07);
        sparks.push({
          type: "ray",
          x,
          y,
          angle,
          r: rr(2, 6),
          speed: rr(60, 145),
          length: rr(7, 17),
          width: rr(1.6, 3.2),
          life: 1,
          decay: rr(1.3, 2.2),
          color: pick(SPARK_COLORS),
        });
      }
      const dots = 7;
      for (let i = 0; i < dots; i++) {
        sparks.push({
          type: "dot",
          x,
          y,
          angle: rr(0, Math.PI * 2),
          r: rr(8, 26),
          speed: rr(25, 70),
          size: rr(1, 2.4),
          life: 1,
          decay: rr(1.2, 2.1),
          color: pick(SPARK_COLORS),
        });
      }
    }

    function update(dt) {
      // falling ambient particles
      for (let i = 0; i < ambient.length; i++) {
        const p = ambient[i];
        p.phase += 1.5 * dt;
        p.y += p.vy * dt;
        p.x += (Math.sin(p.phase) * p.wobble * 42 + p.vx) * dt;
        p.angle += p.va * dt;
        const fade = Math.max(0, (p.y - height * 0.62) / (height * 0.38));
        p.alpha = p.life * (1 - fade);
        if (p.y > height + 30 || p.alpha <= 0) {
          ambient[i] = makeAmbient();
          ambient[i].y = rr(-height, 0);
        }
      }
      // click starbursts
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.r += s.speed * dt;
        s.life -= s.decay * dt;
        if (s.life <= 0) sparks.splice(i, 1);
      }
    }

    function drawShape(p, alpha) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle || 0);
      ctx.fillStyle = p.color;
      if (p.shape === "petal") {
        const s = p.size;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-s, -s, -s * 2, s, 0, s * 1.5);
        ctx.bezierCurveTo(s * 2, s, s, -s, 0, 0);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawSparks() {
      ctx.save();
      ctx.lineCap = "round";
      for (const s of sparks) {
        const a = Math.max(0, Math.min(1, s.life));
        ctx.globalAlpha = a;
        const cos = Math.cos(s.angle);
        const sin = Math.sin(s.angle);
        const x1 = s.x + cos * s.r;
        const y1 = s.y + sin * s.r;
        if (s.type === "ray") {
          const x2 = s.x + cos * (s.r + s.length);
          const y2 = s.y + sin * (s.r + s.length);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.width;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        } else {
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(x1, y1, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of ambient) drawShape(p, p.alpha);
      drawSparks();
    }

    function loop(now) {
      const sec = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      update(sec);
      draw();
      if (mode === "off" && sparks.length === 0) {
        animId = null;
        return;
      }
      animId = requestAnimationFrame(loop);
    }

    function ensureLoop() {
      if (!animId) {
        last = performance.now();
        animId = requestAnimationFrame(loop);
      }
    }

    function handleClick(e) {
      const target = e.target;
      if (target && typeof target.closest === "function") {
        // don't spawn sparks when interacting with the navbar or any control
        if (target.closest("header, nav, button, a, input, textarea, select")) {
          return;
        }
      }
      spawnSpark(e.clientX, e.clientY);
      ensureLoop();
    }
    window.addEventListener("click", handleClick);

    function handleRouteChange() {
      sparks = [];
    }
    window.addEventListener("hashchange", handleRouteChange);

    if (mode !== "off") {
      initAmbient();
      ensureLoop();
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("hashchange", handleRouteChange);
      if (animId) cancelAnimationFrame(animId);
      animId = null;
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ opacity: 0.9 }}
    />
  );
}
