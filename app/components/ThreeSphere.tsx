'use client';

import { useEffect, useRef } from 'react';
import type * as THREE from 'three';

export default function ThreeSphere() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    let rafId = 0;
    let disposed = false;
    let teardown: (() => void) | null = null;

    (async () => {
      const THREE = await import('three');
      if (disposed || !mountRef.current) return;

      const w = el.offsetWidth || 210;
      const h = el.offsetHeight || 210;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(56, w / h, 0.1, 100);
      camera.position.z = 3.4;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      // Outer wireframe shell
      const outer = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.2, 1),
        new THREE.MeshBasicMaterial({
          color: 0xd4ff00,
          wireframe: true,
          transparent: true,
          opacity: 0.26,
        }),
      );
      group.add(outer);

      // Vertex points on the same shell — reads as a constellation
      const points = new THREE.Points(
        new THREE.IcosahedronGeometry(1.2, 2),
        new THREE.PointsMaterial({
          color: 0xd4ff00,
          size: 0.032,
          transparent: true,
          opacity: 0.75,
        }),
      );
      group.add(points);

      // Inner core, counter-rotating for depth
      const inner = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.58, 0),
        new THREE.MeshBasicMaterial({
          color: 0xd4ff00,
          wireframe: true,
          transparent: true,
          opacity: 0.12,
        }),
      );
      scene.add(inner);

      // Pointer parallax
      let targetX = 0;
      let targetY = 0;
      const onPointer = (e: MouseEvent) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.4;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.4;
      };
      window.addEventListener('mousemove', onPointer, { passive: true });

      // Don't burn frames while scrolled away or on a hidden tab
      let visible = true;
      const observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
        },
        { threshold: 0 },
      );
      observer.observe(el);

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (!visible || document.hidden) return;

        group.rotation.x += 0.0028;
        group.rotation.y += 0.0045;
        inner.rotation.x -= 0.005;
        inner.rotation.y -= 0.007;

        group.position.x += (targetX - group.position.x) * 0.05;
        group.position.y += (-targetY - group.position.y) * 0.05;

        renderer.render(scene, camera);
      };
      animate();

      teardown = () => {
        window.removeEventListener('mousemove', onPointer);
        observer.disconnect();
        scene.traverse((obj) => {
          const node = obj as Partial<THREE.Mesh>;
          node.geometry?.dispose?.();
          const material = node.material;
          if (Array.isArray(material)) material.forEach((m) => m.dispose());
          else material?.dispose?.();
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      teardown?.();
    };
  }, []);

  return <div ref={mountRef} className="three-sphere" aria-hidden="true" />;
}
