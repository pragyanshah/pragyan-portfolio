import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Compact Three.js telemetry core with counter-rotating orbital rings and orbiting beacon node
 * styled in Signal Tangerine, Warm Gold, and Emerald.
 */
export default function Hero3DCore({ theme = 'dark' }) {
  const mountRef = useRef(null);
  const colorsRef = useRef({ primary: 0xff6b35, secondary: 0xf5c27a, beacon: 0x22c55e });

  useEffect(() => {
    colorsRef.current =
      theme === 'light'
        ? { primary: 0xe14d2a, secondary: 0xb4761c, beacon: 0x059669 }
        : { primary: 0xff6b35, secondary: 0xf5c27a, beacon: 0x22c55e };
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

    const size = Math.min(290, container.clientWidth || 270);
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
    camera.position.z = 5.8;

    const group = new THREE.Group();
    scene.add(group);

    const icoMat = new THREE.LineBasicMaterial({ color: colorsRef.current.primary, transparent: true, opacity: 0.85 });
    const ico = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.32, 1)), icoMat);
    group.add(ico);

    const innerMat = new THREE.LineBasicMaterial({ color: colorsRef.current.secondary, transparent: true, opacity: 0.9 });
    const inner = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.64, 0)), innerMat);
    group.add(inner);

    const ringMat = new THREE.MeshBasicMaterial({ color: colorsRef.current.secondary, transparent: true, opacity: 0.45 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.018, 10, 64), ringMat);
    ring.rotation.x = 1.05;
    ring.rotation.y = 0.35;
    group.add(ring);

    const ring2Mat = new THREE.MeshBasicMaterial({ color: colorsRef.current.primary, transparent: true, opacity: 0.34 });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.14, 0.014, 10, 64), ring2Mat);
    ring2.rotation.x = -0.85;
    ring2.rotation.y = -0.5;
    group.add(ring2);

    const beaconMat = new THREE.MeshBasicMaterial({ color: colorsRef.current.beacon });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), beaconMat);
    ring.add(beacon);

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

    let angle = 0;
    let rafId = 0;
    const animate = () => {
      icoMat.color.setHex(colorsRef.current.primary);
      ring2Mat.color.setHex(colorsRef.current.primary);
      innerMat.color.setHex(colorsRef.current.secondary);
      ringMat.color.setHex(colorsRef.current.secondary);
      beaconMat.color.setHex(colorsRef.current.beacon);

      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      angle += 0.022;
      beacon.position.set(Math.cos(angle) * 1.88, Math.sin(angle) * 1.88, 0);

      group.rotation.y += 0.0055;
      group.rotation.x = -pointer.y * 0.35;
      group.rotation.z = pointer.x * 0.25;
      inner.rotation.y -= 0.012;
      ring.rotation.z += 0.004;
      ring2.rotation.z -= 0.0035;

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
      ring2Mat.dispose();
      beaconMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="hero-3d-canvas" aria-hidden="true" />;
}
