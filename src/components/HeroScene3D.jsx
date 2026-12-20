import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Custom GLSL Liquid Chrome + Neon Aurora Iridescent Sphere Shader
const SPHERE_VERTEX = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplace;

  // Smooth organic harmonic displacement
  float harmonic(vec3 p, float t) {
    float d = sin(p.x * 2.6 + t * 1.15) * cos(p.y * 2.4 - t * 0.85) * sin(p.z * 2.8 + t * 0.95);
    d += 0.45 * sin(p.x * 4.8 - t * 1.4 + p.y * 3.1);
    d += 0.22 * cos(p.z * 5.6 + t * 1.8 - p.x * 2.4);
    return d;
  }

  void main() {
    float disp = harmonic(normal, uTime) * 0.14;
    // Subtle magnetic pull toward cursor direction
    vec3 displaced = position + normal * disp;
    vDisplace = disp;

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPos;
  }
`;

const SPHERE_FRAGMENT = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplace;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);

    // Fresnel edge glow for futuristic liquid chrome glass
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.8);

    // Palette
    vec3 deepCore = vec3(0.08, 0.04, 0.18);
    vec3 violet = vec3(0.545, 0.208, 1.0);   // #8B35FF
    vec3 cyan = vec3(0.0, 0.961, 1.0);       // #00F5FF
    vec3 green = vec3(0.486, 1.0, 0.698);    // #7CFFB2
    vec3 magenta = vec3(1.0, 0.235, 0.675);  // #FF3CAC
    vec3 silver = vec3(0.867, 0.898, 0.941); // #DDE5F0

    // Specular lighting rigs
    vec3 lightA = normalize(vec3(1.0, 1.2, 1.1));
    vec3 lightB = normalize(vec3(-1.3, -0.7, 0.8));
    vec3 halfA = normalize(lightA + v);
    vec3 halfB = normalize(lightB + v);

    float specA = pow(max(dot(n, halfA), 0.0), 44.0);
    float specB = pow(max(dot(n, halfB), 0.0), 28.0);
    float diffA = max(dot(n, lightA), 0.0);
    float diffB = max(dot(n, lightB), 0.0);

    // Dynamic iridescent phase blending
    float phase = n.y * 1.4 + n.x * 0.9 + vDisplace * 5.0 + uTime * 0.35;
    vec3 auroraMix = mix(violet, cyan, 0.5 + 0.5 * sin(phase));
    auroraMix = mix(auroraMix, magenta, 0.5 + 0.5 * cos(phase * 0.8 + 1.2));
    auroraMix = mix(auroraMix, green, smoothstep(0.3, 0.95, sin(phase * 1.1 - 0.8)) * 0.65);

    vec3 color = deepCore;
    color += auroraMix * (diffA * 0.42 + diffB * 0.32);
    color += mix(cyan, violet, 0.5 + 0.5 * sin(uTime * 0.6 + n.y * 2.0)) * fresnel * 1.45;
    color += silver * specA * 0.95;
    color += magenta * specB * 0.7;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function HeroScene3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.7);

    const root = new THREE.Group();
    scene.add(root);

    // 1. Custom Iridescent Liquid Chrome Core Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(1.38, 48);
    const sphereMat = new THREE.ShaderMaterial({
      vertexShader: SPHERE_VERTEX,
      fragmentShader: SPHERE_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
      },
    });
    const coreMesh = new THREE.Mesh(sphereGeo, sphereMat);
    root.add(coreMesh);

    // 2. Holographic Wireframe Shell
    const wireGeo = new THREE.IcosahedronGeometry(1.76, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#00F5FF',
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    root.add(wireMesh);

    // 3. Orbital Neon Energy Rings
    const ring1Geo = new THREE.TorusGeometry(2.02, 0.015, 16, 128);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: '#00F5FF',
      transparent: true,
      opacity: 0.85,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    root.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.28, 0.012, 16, 128);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: '#FF3CAC',
      transparent: true,
      opacity: 0.62,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(Math.PI / 3.2, 0.45, 0);
    root.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(2.54, 0.009, 16, 128);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: '#7CFFB2',
      transparent: true,
      opacity: 0.45,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(-Math.PI / 4, -0.5, 0.25);
    root.add(ring3);

    // 4. Orbiting Geometric Satellites
    const sat1 = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 16, 16),
      new THREE.MeshBasicMaterial({ color: '#7CFFB2' })
    );
    sat1.position.set(2.02, 0, 0);
    ring1.add(sat1);

    const sat2 = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11, 0),
      new THREE.MeshBasicMaterial({ color: '#00F5FF' })
    );
    sat2.position.set(-2.28, 0, 0);
    ring2.add(sat2);

    const sat3 = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.095, 0),
      new THREE.MeshBasicMaterial({ color: '#FF3CAC' })
    );
    sat3.position.set(0, 2.54, 0);
    ring3.add(sat3);

    // 5. Floating 3D Aurora Sparkles Cloud
    const sparkCount = 120;
    const positions = new Float32Array(sparkCount * 3);
    const colors = new Float32Array(sparkCount * 3);
    const palette = [
      new THREE.Color('#00F5FF'),
      new THREE.Color('#8B35FF'),
      new THREE.Color('#7CFFB2'),
      new THREE.Color('#FF3CAC'),
    ];
    for (let i = 0; i < sparkCount; i++) {
      const r = 2.0 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const sparkMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sparkles = new THREE.Points(sparkGeo, sparkMat);
    root.add(sparkles);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointer.ty = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      sphereMat.uniforms.uTime.value = elapsed;
      sphereMat.uniforms.uMouse.value.set(pointer.x, pointer.y);

      root.rotation.y = elapsed * 0.16 + pointer.x * 0.52;
      root.rotation.x = Math.sin(elapsed * 0.4) * 0.1 + -pointer.y * 0.34;
      root.position.y = Math.sin(elapsed * 0.9) * 0.14;

      wireMesh.rotation.y = -elapsed * 0.22;
      wireMesh.rotation.z = elapsed * 0.12;

      ring1.rotation.x = Math.PI / 2.5 + Math.sin(elapsed * 0.55) * 0.14;
      ring1.rotation.z = elapsed * 0.34;

      ring2.rotation.y = elapsed * 0.24;
      ring2.rotation.z = -elapsed * 0.22;

      ring3.rotation.x = -Math.PI / 4 + elapsed * 0.18;
      ring3.rotation.y = -0.5 - elapsed * 0.12;

      sparkles.rotation.y = elapsed * 0.09;
      sparkles.rotation.x = Math.sin(elapsed * 0.25) * 0.08;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      sphereGeo.dispose();
      sphereMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="hero-visual-stage"
      aria-label="Interactive 3D Aurora Liquid Chrome Sphere"
    >
      <div className="hero-visual-aura" />
      <div
        ref={containerRef}
        style={{ width: '100%', height: '100%', position: 'relative', zIndex: 2 }}
      />
    </div>
  );
}
