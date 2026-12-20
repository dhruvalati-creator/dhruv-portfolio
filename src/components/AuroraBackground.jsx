import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

// Volumetric Neon Aurora GLSL Fragment Shader
const FRAGMENT_SHADER = `
  precision mediump float;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform float u_scroll;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + vec2(0.12, -0.09);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_resolution.x / max(u_resolution.y, 1.0);

    vec2 mouseShift = (u_mouse - 0.5) * 0.45;
    float t = u_time * 0.14;
    float scrollShift = u_scroll * 0.55;

    vec2 q = vec2(
      fbm(p * 1.15 + vec2(t, -t * 0.4) + mouseShift * 0.5),
      fbm(p * 1.15 + vec2(-t * 0.6, scrollShift + t * 0.35))
    );

    float waveA = fbm(p * 1.45 + 1.8 * q + vec2(t * 0.8, scrollShift * 0.6));
    float waveB = sin((p.x + q.x * 1.35 + mouseShift.x) * 1.8 + t * 2.1) * 0.5 + 0.5;
    float curtain = smoothstep(0.18, 0.86, waveA) * smoothstep(-1.1, 0.55, p.y + 0.25 * waveB);

    vec3 bgDeep = vec3(0.031, 0.024, 0.063);      // #080610
    vec3 cosmicPurple = vec3(0.063, 0.031, 0.125); // #100820
    vec3 violet = vec3(0.545, 0.208, 1.0);         // #8B35FF
    vec3 cyan = vec3(0.0, 0.961, 1.0);             // #00F5FF
    vec3 green = vec3(0.486, 1.0, 0.698);          // #7CFFB2
    vec3 magenta = vec3(1.0, 0.235, 0.675);        // #FF3CAC

    vec3 col = mix(bgDeep, cosmicPurple, smoothstep(-1.0, 0.9, uv.y));

    float band1 = smoothstep(0.26, 0.92, sin(p.x * 1.2 + q.x * 2.4 + t * 1.6) * 0.5 + 0.5);
    float band2 = smoothstep(0.32, 0.95, cos(p.y * 1.4 - q.y * 2.2 - t * 1.2 + scrollShift) * 0.5 + 0.5);

    vec3 auroraA = mix(violet, cyan, band1);
    vec3 auroraB = mix(magenta, green, band2);
    vec3 aurora = mix(auroraA, auroraB, smoothstep(0.2, 0.8, q.y));

    col += aurora * curtain * 0.24;

    // Subtle pointer glow inside shader
    float dMouse = length(uv - u_mouse);
    col += mix(cyan, violet, 0.5) * exp(-dMouse * 4.2) * 0.09;

    // Soft top cosmic horizon glow
    col += violet * exp(-abs(uv.y - 0.88) * 3.8) * 0.08;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function AuroraBackground() {
  const shaderCanvasRef = useRef(null);
  const particleCanvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, px: -999, py: -999 };
    let scrollNorm = 0;

    const onPointerMove = (e) => {
      mouse.tx = e.clientX / Math.max(window.innerWidth, 1);
      mouse.ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      mouse.px = e.clientX;
      mouse.py = e.clientY;
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollNorm = window.scrollY / maxScroll;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    // --- 1. WebGL Aurora Shader ---
    let shaderRaf = 0;
    let gl = null;
    const shaderCanvas = shaderCanvasRef.current;

    if (shaderCanvas) {
      try {
        gl =
          shaderCanvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }) ||
          shaderCanvas.getContext('experimental-webgl');
      } catch {
        gl = null;
      }
    }

    if (gl && shaderCanvas) {
      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          gl.deleteShader(s);
          return null;
        }
        return s;
      };

      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

      if (vs && fs) {
        const program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);
          const buffer = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          );
          const posLoc = gl.getAttribLocation(program, 'position');
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

          const uTime = gl.getUniformLocation(program, 'u_time');
          const uRes = gl.getUniformLocation(program, 'u_resolution');
          const uMouse = gl.getUniformLocation(program, 'u_mouse');
          const uScroll = gl.getUniformLocation(program, 'u_scroll');

          const resizeShader = () => {
            // Render shader at crisp scaled resolution for silky 60fps
            const scale = isMobile ? 0.35 : 0.48;
            shaderCanvas.width = Math.max(1, Math.floor(window.innerWidth * scale));
            shaderCanvas.height = Math.max(1, Math.floor(window.innerHeight * scale));
            gl.viewport(0, 0, shaderCanvas.width, shaderCanvas.height);
          };

          resizeShader();
          window.addEventListener('resize', resizeShader);

          const startTime = performance.now();
          const renderShader = (now) => {
            mouse.x += (mouse.tx - mouse.x) * 0.04;
            mouse.y += (mouse.ty - mouse.y) * 0.04;
            const elapsed = prefersReduced ? 4.0 : (now - startTime) * 0.001;
            gl.uniform1f(uTime, elapsed);
            gl.uniform2f(uRes, shaderCanvas.width, shaderCanvas.height);
            gl.uniform2f(uMouse, mouse.x, mouse.y);
            gl.uniform1f(uScroll, scrollNorm);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
            if (!prefersReduced) {
              shaderRaf = requestAnimationFrame(renderShader);
            }
          };

          shaderRaf = requestAnimationFrame(renderShader);

          const origCleanup = () => window.removeEventListener('resize', resizeShader);
          shaderCanvas._cleanup = origCleanup;
        }
      }
    }

    // --- 2. Interactive Floating Particles Canvas ---
    let particleRaf = 0;
    const pCanvas = particleCanvasRef.current;
    const ctx = pCanvas?.getContext('2d');
    const palette = ['#00F5FF', '#8B35FF', '#7CFFB2', '#FF3CAC', '#DDE5F0'];
    let particles = [];

    const resizeParticles = () => {
      if (!pCanvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      pCanvas.width = window.innerWidth * dpr;
      pCanvas.height = window.innerHeight * dpr;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = isMobile ? 38 : 78;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28 - 0.06,
        r: Math.random() * 1.9 + 0.6,
        alpha: Math.random() * 0.55 + 0.2,
        color: palette[Math.floor(Math.random() * palette.length)],
        phase: Math.random() * Math.PI * 2,
      }));
    };

    if (pCanvas && ctx) {
      resizeParticles();
      window.addEventListener('resize', resizeParticles);

      const drawParticles = (now) => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        ctx.clearRect(0, 0, w, h);

        const t = now * 0.001;

        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          if (!prefersReduced) {
            pt.x += pt.vx;
            pt.y += pt.vy;

            // Gentle mouse repulsion
            const dx = pt.x - mouse.px;
            const dy = pt.y - mouse.py;
            const dist = Math.hypot(dx, dy);
            if (dist < 130 && dist > 1) {
              const force = (130 - dist) / 130;
              pt.x += (dx / dist) * force * 1.1;
              pt.y += (dy / dist) * force * 1.1;
            }

            if (pt.x < -10) pt.x = w + 10;
            if (pt.x > w + 10) pt.x = -10;
            if (pt.y < -10) pt.y = h + 10;
            if (pt.y > h + 10) pt.y = -10;
          }

          const twinkle = 0.7 + 0.3 * Math.sin(t * 1.8 + pt.phase);
          ctx.beginPath();
          ctx.globalAlpha = pt.alpha * twinkle;
          ctx.fillStyle = pt.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = pt.color;
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();

          // Subtle constellation lines for nearby particles on desktop
          if (!isMobile) {
            for (let j = i + 1; j < particles.length; j++) {
              const other = particles[j];
              const d = Math.hypot(pt.x - other.x, pt.y - other.y);
              if (d < 105) {
                ctx.beginPath();
                ctx.globalAlpha = ((105 - d) / 105) * 0.085;
                ctx.shadowBlur = 0;
                ctx.strokeStyle = pt.color;
                ctx.lineWidth = 0.6;
                ctx.moveTo(pt.x, pt.y);
                ctx.lineTo(other.x, other.y);
                ctx.stroke();
              }
            }
          }
        }

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        if (!prefersReduced) {
          particleRaf = requestAnimationFrame(drawParticles);
        }
      };

      particleRaf = requestAnimationFrame(drawParticles);
    }

    return () => {
      cancelAnimationFrame(shaderRaf);
      cancelAnimationFrame(particleRaf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resizeParticles);
      shaderCanvas?._cleanup?.();
    };
  }, []);

  return (
    <div className="aurora-bg-root" aria-hidden="true">
      <canvas ref={shaderCanvasRef} className="aurora-canvas-shader" />
      <div className="aurora-fog-orb aurora-fog-orb--violet" />
      <div className="aurora-fog-orb aurora-fog-orb--cyan" />
      <div className="aurora-fog-orb aurora-fog-orb--green" />
      <div className="aurora-fog-orb aurora-fog-orb--magenta" />
      <canvas ref={particleCanvasRef} className="aurora-canvas-particles" />
      <div className="floating-geo floating-geo--1" />
      <div className="floating-geo floating-geo--2" />
      <div className="floating-geo floating-geo--3" />
      <div className="light-streak light-streak--1" />
      <div className="light-streak light-streak--2" />
      <div className="aurora-vignette" />
    </div>
  );
}
