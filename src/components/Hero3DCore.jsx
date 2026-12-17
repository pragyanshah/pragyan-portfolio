import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Compact, zero-lag Three.js wireframe telemetry core inside the Hero showcase card.
 * Responds smoothly to pointer hover without full-screen GPU overhead.
 */
export default function Hero3DCore({ theme = 'dark' }) {
  const mountRef = useRef(null);
  const colorsRef = useRef({ primary: 0x38bdf8, secondary: 0x10b981 });

  useEffect(() => {
    colorsRef.current =
      theme === 'light'
        ? { primary: 0x2563eb, secondary: 0x059669 }
        : { primary: 0x38bdf8, secondary: 0x10b981 };
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return undefined;
    }

    const size = Math.min(300, container.clientWidth || 280);
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
    camera.position.z = 5.6;

    const group = new THREE.Group();
    scene.add(group);

    const icoMat = new THREE.LineBasicMaterial({ color: colorsRef.current.primary, transparent: true, opacity: 0.78 });
    const ico = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.38, 1)), icoMat);
    group.add(ico);

    const innerMat = new THREE.LineBasicMaterial({ color: colorsRef.current.secondary, transparent: true, opacity: 0.85 });
    const inner = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.68, 0)), innerMat);
    group.add(inner);

    const ringMat = new THREE.MeshBasicMaterial({ color: colorsRef.current.primary, transparent: true, opacity: 0.4 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.018, 10, 64), ringMat);
    ring.rotation.x = 1.1;
    ring.rotation.y = 0.35;
    group.add(ring);

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    const onMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);

    let rafId = 0;
    const animate = () => {
      icoMat.color.setHex(colorsRef.current.primary);
      ringMat.color.setHex(colorsRef.current.primary);
      innerMat.color.setHex(colorsRef.current.secondary);

      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      group.rotation.y += 0.0055;
      group.rotation.x = -pointer.y * 0.35;
      group.rotation.z = pointer.x * 0.25;
      inner.rotation.y -= 0.012;
      ring.rotation.z += 0.004;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      icoMat.dispose();
      innerMat.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="hero-3d-canvas" aria-hidden="true" />;
}
