import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js Celestial Bagua Astrolabe & drifting Qi spirit motes.
 * Responds to pointer parallax, continuous vertical scroll, AND click/slide Qi surges.
 */
export default function CelestialAstrolabe3D({ surgeKey = 0 }) {
  const mountRef = useRef(null);
  const boostRef = useRef(0);

  useEffect(() => {
    if (surgeKey > 0) {
      boostRef.current = 1.0;
    }
  }, [surgeKey]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);

    const astrolabe = new THREE.Group();
    astrolabe.position.set(0, 0.2, -2.4);
    scene.add(astrolabe);

    const goldMat = new THREE.MeshBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.36 });
    const brightGoldMat = new THREE.MeshBasicMaterial({ color: 0xf5d061, transparent: true, opacity: 0.5 });
    const jadeMat = new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.36 });
    const crimsonMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.26 });

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(5.35, 0.032, 12, 100), goldMat);
    astrolabe.add(outerRing);

    const outerMeridian = new THREE.Mesh(new THREE.TorusGeometry(4.55, 0.02, 10, 88), crimsonMat);
    outerMeridian.rotation.x = 1.05;
    astrolabe.add(outerMeridian);

    const baguaGroup = new THREE.Group();
    const nodeGeo = new THREE.OctahedronGeometry(0.15, 0);
    for (let i = 0; i < 8; i += 1) {
      const angle = (i / 8) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? brightGoldMat : jadeMat);
      node.position.set(Math.cos(angle) * 5.35, Math.sin(angle) * 5.35, 0);
      baguaGroup.add(node);

      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.04), brightGoldMat);
      bar.position.set(Math.cos(angle) * 5.82, Math.sin(angle) * 5.82, 0);
      bar.rotation.z = angle + Math.PI / 2;
      baguaGroup.add(bar);
    }
    astrolabe.add(baguaGroup);

    const midRing = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.026, 12, 84), jadeMat);
    midRing.rotation.x = 0.65;
    midRing.rotation.y = 0.35;
    astrolabe.add(midRing);

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.024, 10, 72), brightGoldMat);
    innerRing.rotation.x = -0.55;
    innerRing.rotation.y = 0.72;
    astrolabe.add(innerRing);

    const octagonWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.CylinderGeometry(3.3, 3.3, 0.08, 8)),
      new THREE.LineBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.22 })
    );
    octagonWire.rotation.x = Math.PI / 2;
    astrolabe.add(octagonWire);

    const crystalWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.98, 0)),
      new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.56 })
    );
    astrolabe.add(crystalWire);

    const innerSeed = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.36, 0),
      new THREE.MeshBasicMaterial({ color: 0xf5d061, transparent: true, opacity: 0.42 })
    );
    astrolabe.add(innerSeed);

    const particleCount = 85;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const cJade = new THREE.Color(0x34d399);
    const cGold = new THREE.Color(0xf5d061);

    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
      speeds[i] = 0.005 + Math.random() * 0.011;
      const mix = Math.random() > 0.4 ? cJade : cGold;
      colors[i * 3] = mix.r;
      colors[i * 3 + 1] = mix.g;
      colors[i * 3 + 2] = mix.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.095,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollRatio = 0;

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / max));
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let frameId = 0;
    const animate = () => {
      const boost = boostRef.current;
      boostRef.current *= 0.92;
      if (boostRef.current < 0.002) boostRef.current = 0;

      const mult = prefersReducedMotion ? 0.15 : 1 + boost * 4.2;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      astrolabe.rotation.y = pointer.x * 0.28 + scrollRatio * 1.35;
      astrolabe.rotation.x = -pointer.y * 0.2 + Math.sin(scrollRatio * Math.PI) * 0.32;
      astrolabe.position.y = 0.25 - scrollRatio * 0.75;
      const pulseScale = 1 + boost * 0.08;
      astrolabe.scale.set(pulseScale, pulseScale, pulseScale);

      outerRing.rotation.z += 0.0018 * mult;
      outerMeridian.rotation.y += 0.0024 * mult;
      baguaGroup.rotation.z += 0.0018 * mult;
      octagonWire.rotation.y -= 0.0022 * mult;
      midRing.rotation.z -= 0.003 * mult;
      midRing.rotation.y += 0.0016 * mult;
      innerRing.rotation.z += 0.0042 * mult;
      innerRing.rotation.x += 0.0014 * mult;
      crystalWire.rotation.y += 0.006 * mult;
      crystalWire.rotation.x += 0.0024 * mult;
      innerSeed.rotation.y -= 0.009 * mult;

      if (!prefersReducedMotion) {
        const posAttr = particleGeo.attributes.position;
        for (let i = 0; i < particleCount; i += 1) {
          let y = posAttr.getY(i) + speeds[i] * (1 + boost * 2.4);
          if (y > 9) y = -9;
          posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      particleGeo.dispose();
      particleMat.dispose();
      goldMat.dispose();
      brightGoldMat.dispose();
      jadeMat.dispose();
      crimsonMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.92,
      }}
    />
  );
}
