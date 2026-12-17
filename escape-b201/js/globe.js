// Drehbarer Globus (three.js) für die Nahaufnahme.
// Ziehen dreht den Globus. Steht Lappland (Finnland) ruhig vorne, meldet onAligned().
import * as THREE from 'three';

const TARGET = { lat: 68, lon: 26 }; // Lappland

export function createGlobe(canvas, { texture, onAligned }) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 4.2);

  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const sun = new THREE.DirectionalLight(0xfff1d6, 1.1); sun.position.set(-2, 2, 3); scene.add(sun);

  const tilt = new THREE.Group(); scene.add(tilt);
  const globe = new THREE.Group(); tilt.add(globe);
  const tex = new THREE.TextureLoader().load(texture);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, metalness: 0.05 }));
  globe.add(ball);

  // Messingring (Meridian) als Rahmen
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.025, 12, 96), new THREE.MeshStandardMaterial({ color: 0xc9a14a, metalness: 0.7, roughness: 0.35 }));
  scene.add(ring); // bleibt als Rahmen stehen

  // Startlage: Afrika/Südamerika vorne, damit man suchen muss
  let rotX = 0.15, rotY = 1.6, velX = 0, velY = 0;
  let dragging = false, lastX = 0, lastY = 0, alignedFired = false, glow = 0;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true; lastX = e.clientX; lastY = e.clientY; velX = velY = 0;
    canvas.setPointerCapture(e.pointerId); e.stopPropagation();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const r = canvas.getBoundingClientRect();
    const dx = (e.clientX - lastX) / r.width * 4, dy = (e.clientY - lastY) / r.height * 4;
    lastX = e.clientX; lastY = e.clientY;
    rotY += dx; rotX += dy; velY = dx; velX = dy;
  });
  const up = () => { dragging = false; };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('click', (e) => e.stopPropagation());

  // Richtung eines Punktes (lat/lon) auf der Kugel im lokalen System von three.js
  const local = (() => {
    const phi = (90 - TARGET.lat) * Math.PI / 180, theta = (TARGET.lon + 180) * Math.PI / 180;
    return new THREE.Vector3(-Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta));
  })();
  const v = new THREE.Vector3();
  function facing() {
    v.copy(local).applyMatrix4(ball.matrixWorld).normalize();
    return v.z; // 1 = genau zur Kamera
  }

  let running = true, last = performance.now();
  const tick = (now) => {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!dragging) {
      rotY += velY; rotX += velX; velY *= 0.92; velX *= 0.92;
    }
    rotX = Math.max(-1.3, Math.min(1.3, rotX));
    globe.rotation.y = rotY; tilt.rotation.x = rotX;
    scene.updateMatrixWorld();
    const f = facing(), still = !dragging && Math.abs(velX) + Math.abs(velY) < 0.002;
    if (!alignedFired && f > 0.95 && still) { alignedFired = true; onAligned?.(); }
    glow = alignedFired ? Math.min(1, glow + dt) : 0;
    ring.material.emissive.setRGB(glow * 0.6, glow * 0.45, glow * 0.1);
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  return {
    pause() { running = false; },
    resume() { resize(); if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); } },
    reset() { alignedFired = false; },
    // für den automatischen Test
    _faceTarget() { rotY = -(TARGET.lon + 90) * Math.PI / 180; rotX = TARGET.lat * Math.PI / 180; velX = velY = 0; },
    _facing: facing,
  };
}
