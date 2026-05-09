"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface LoaderProps {
  onComplete: () => void;
}

export function Loader({ onComplete }: LoaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Connecting to Global Network...");
  const [done, setDone] = useState(false);

  const statusMessages = [
    "Connecting to Global Network...",
    "Loading Project Data...",
    "Initializing Infrastructure...",
    "Calibrating Systems...",
    "Establishing Connections...",
    "Almost Ready...",
    "Welcome to Meganuel.",
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // THREE.JS GLOBE
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(300, 300);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 2.8);

    // Ambient light
    scene.add(new THREE.AmbientLight(0xffffff, 0.3));

    // Key light (red tint from front-right)
    const keyLight = new THREE.DirectionalLight(0xff4433, 1.2);
    keyLight.position.set(2, 1, 2);
    scene.add(keyLight);

    // Fill light (cool grey from left)
    const fillLight = new THREE.DirectionalLight(0xaaaacc, 0.6);
    fillLight.position.set(-2, 0, 1);
    scene.add(fillLight);

    // Rim light (from behind)
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.4);
    rimLight.position.set(0, -1, -2);
    scene.add(rimLight);

    // Globe group
    const globe = new THREE.Group();
    scene.add(globe);

    // Solid dark sphere base
    const sphereGeo = new THREE.SphereGeometry(1, 64, 64);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x1e1e1e,
      roughness: 0.85,
      metalness: 0.1,
    });
    globe.add(new THREE.Mesh(sphereGeo, sphereMat));

    // Latitude lines
    const latMat = new THREE.LineBasicMaterial({
      color: 0x333333,
      transparent: true,
      opacity: 0.6,
    });
    for (let lat = -75; lat <= 75; lat += 15) {
      const r = Math.cos(THREE.MathUtils.degToRad(lat));
      const y = Math.sin(THREE.MathUtils.degToRad(lat));
      const pts = [];
      for (let i = 0; i <= 64; i++) {
        const ang = (i / 64) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(ang) * r, y, Math.sin(ang) * r));
      }
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), latMat));
    }

    // Longitude lines
    const lonMat = new THREE.LineBasicMaterial({
      color: 0x333333,
      transparent: true,
      opacity: 0.6,
    });
    for (let lon = 0; lon < 180; lon += 15) {
      const pts = [];
      for (let i = 0; i <= 64; i++) {
        const phi = (i / 64) * Math.PI * 2;
        const lonRad = THREE.MathUtils.degToRad(lon);
        pts.push(
          new THREE.Vector3(
            Math.sin(phi) * Math.cos(lonRad),
            Math.cos(phi),
            Math.sin(phi) * Math.sin(lonRad)
          )
        );
      }
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lonMat));
    }

    // Red highlight on meridian
    const hlMat = new THREE.LineBasicMaterial({
      color: 0xc0392b,
      transparent: true,
      opacity: 0.9,
    });
    const hlPts = [];
    for (let i = 0; i <= 64; i++) {
      const phi = (i / 64) * Math.PI * 2;
      hlPts.push(new THREE.Vector3(0, Math.cos(phi), Math.sin(phi)));
    }
    globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(hlPts), hlMat));

    // Equator in red
    const eqMat = new THREE.LineBasicMaterial({
      color: 0xe74c3c,
      transparent: true,
      opacity: 0.8,
    });
    const eqPts = [];
    for (let i = 0; i <= 64; i++) {
      const ang = (i / 64) * Math.PI * 2;
      eqPts.push(new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang)));
    }
    globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(eqPts), eqMat));

    // Glowing dots (cities / connection nodes)
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xe74c3c });
    const dotGeo = new THREE.SphereGeometry(0.025, 8, 8);
    const dotPositions = [
      [6.5, 3.4], // Nigeria (Lagos)
      [51.5, -0.1], // London
      [40.7, -74], // New York
      [35.7, 139.7], // Tokyo
      [1.3, 103.8], // Singapore
      [25.2, 55.3], // Dubai
      [-33.9, 18.4], // Cape Town
      [48.8, 2.3], // Paris
    ];
    dotPositions.forEach(([lat, lon]) => {
      const phi = THREE.MathUtils.degToRad(90 - lat);
      const theta = THREE.MathUtils.degToRad(lon);
      const dot = new THREE.Mesh(dotGeo, dotMat.clone());
      dot.position.setFromSphericalCoords(1.02, phi, theta);
      globe.add(dot);
    });

    // Atmosphere glow
    const atmGeo = new THREE.SphereGeometry(1.12, 32, 32);
    const atmMat = new THREE.MeshBasicMaterial({
      color: 0xc0392b,
      transparent: true,
      opacity: 0.06,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(atmGeo, atmMat));

    // Outer ring
    const ringGeo = new THREE.RingGeometry(1.18, 1.21, 128);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc0392b,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.2;
    scene.add(ring);

    // Particle field
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({ color: 0x444444, size: 0.015 });
    scene.add(new THREE.Points(particleGeo, particleMat));

    // Animation loop
    let t = 0;
    let animId: number;
    function animate() {
      animId = requestAnimationFrame(animate);
      t += 0.005;
      globe.rotation.y += 0.004;
      globe.rotation.x = Math.sin(t * 0.3) * 0.08;
      ring.rotation.z += 0.002;
      renderer.render(scene, camera);
    }
    animate();

    // Loading bar logic
    let currentProgress = 0;
    const duration = 4000;
    const interval = 40;
    const steps = duration / interval;
    const increment = 100 / steps;
    let msgIdx = 0;

    const timer = setInterval(() => {
      currentProgress = Math.min(
        currentProgress + increment + (Math.random() * 0.3 - 0.15),
        100
      );
      const p = Math.floor(currentProgress);
      setProgress(p);

      const newIdx = Math.floor((p / 100) * (statusMessages.length - 1));
      if (newIdx !== msgIdx) {
        msgIdx = newIdx;
        setStatusText(statusMessages[msgIdx]);
      }

      if (currentProgress >= 100) {
        clearInterval(timer);
        setStatusText("Welcome to Meganuel.");
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 1000);
        }, 600);
      }
    }, interval);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(timer);
      renderer.dispose();
    };
  }, [onComplete]);

  return (
    <div
      ref={wrapRef}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center ${
        done ? "animate-[fadeOut_0.6s_ease-in-out_forwards]" : ""
      }`}
      style={{ background: "var(--meganuel-grey-dark)" }}
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(192,57,43,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(192,57,43,0.04) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow behind globe */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(192,57,43,0.18) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -62%)",
        }}
      />

      {/* Corner accents */}
      <div
        className="fixed top-6 left-6 w-10 h-10 pointer-events-none"
        style={{ border: "1px solid rgba(192,57,43,0.3)", borderWidth: "1px 0 0 1px" }}
      />
      <div
        className="fixed top-6 right-6 w-10 h-10 pointer-events-none"
        style={{ border: "1px solid rgba(192,57,43,0.3)", borderWidth: "1px 1px 0 0" }}
      />
      <div
        className="fixed bottom-6 left-6 w-10 h-10 pointer-events-none"
        style={{ border: "1px solid rgba(192,57,43,0.3)", borderWidth: "0 0 1px 1px" }}
      />
      <div
        className="fixed bottom-6 right-6 w-10 h-10 pointer-events-none"
        style={{ border: "1px solid rgba(192,57,43,0.3)", borderWidth: "0 1px 1px 0" }}
      />

      {/* Globe Canvas */}
      <canvas ref={canvasRef} width={300} height={300} className="block" />

      {/* Logo */}
      <div
        className="mt-[-10px] mb-7"
        style={{ animation: "logoFadeIn 1s ease-out 0.3s both" }}
      >
        <img
          src="/logo.png"
          alt="Meganuel Consortium"
          className="h-20 w-auto"
          style={{ filter: "drop-shadow(0 4px 18px rgba(192,57,43,0.35))" }}
        />
      </div>

      {/* Tagline */}
      <div
        className="font-body font-light text-[11px] tracking-[4px] uppercase mb-9"
        style={{ color: "var(--meganuel-grey-light)", animation: "logoFadeIn 1s ease-out 0.7s both" }}
      >
        Building the Future · <span className="font-medium" style={{ color: "var(--meganuel-red-bright)" }}>Global Reach</span> · Engineering Excellence
      </div>

      {/* Loading bar */}
      <div
        className="w-[340px]"
        style={{ animation: "logoFadeIn 0.8s ease-out 1s both" }}
      >
        <div className="flex justify-between items-center mb-2.5">
          <div
            className="text-[9px] tracking-[3px] uppercase"
            style={{ color: "var(--meganuel-grey-light)" }}
          >
            Initializing Systems
          </div>
          <div className="text-[28px] font-bold text-white leading-none tracking-tight tabular-nums">
            {progress}
            <span className="text-sm font-light" style={{ color: "var(--meganuel-red-bright)" }}>
              %
            </span>
          </div>
        </div>
        <div
          className="w-full h-[3px] rounded-sm overflow-hidden relative"
          style={{ background: "var(--meganuel-white-dim)" }}
        >
          <div
            className="h-full rounded-sm relative transition-[width] duration-75 linear"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, var(--meganuel-red) 0%, var(--meganuel-red-bright) 100%)",
            }}
          >
            <div
              className="absolute -right-px -top-[3px] w-1.5 h-[9px] rounded-full"
              style={{
                background: "#FF6B5B",
                boxShadow: "0 0 10px 4px rgba(231,76,60,0.8)",
              }}
            />
          </div>
        </div>
        {/* Dots */}
        <div className="flex gap-[5px] mt-4 justify-center">
          <div
            className="w-1 h-1 rounded-full animate-[dotPulse_1.4s_ease-in-out_infinite]"
            style={{ background: "var(--meganuel-white-dim)" }}
          />
          <div
            className="w-1 h-1 rounded-full animate-[dotPulse_1.4s_ease-in-out_infinite_0.2s]"
            style={{ background: "var(--meganuel-white-dim)" }}
          />
          <div
            className="w-1 h-1 rounded-full animate-[dotPulse_1.4s_ease-in-out_infinite_0.4s]"
            style={{ background: "var(--meganuel-white-dim)" }}
          />
        </div>
      </div>

      {/* Status text */}
      <div
        className="fixed bottom-9 left-1/2 -translate-x-1/2 text-[9px] tracking-[3px] uppercase whitespace-nowrap"
        style={{ color: "rgba(155,155,155,0.5)" }}
      >
        {statusText}
      </div>

      <style>{`
        @keyframes logoFadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeOut {
          to { opacity: 0; pointer-events: none; }
        }
        @keyframes dotPulse {
          0%, 80%, 100% { background: var(--meganuel-white-dim); transform: scale(1); }
          40% { background: var(--meganuel-red-bright); transform: scale(1.5); }
        }
      `}</style>
    </div>
  );
}
