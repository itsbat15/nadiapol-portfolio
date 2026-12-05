// Original procedural CRT. No downloaded model, video, or reference-site assets.
import * as THREE from './vendor/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';

const host = document.querySelector('#tv-scene');
const intro = document.querySelector('.intro');
const heading = document.querySelector('.hero-heading');
const transition = document.querySelector('.transition-copy');
const sticker = document.querySelector('.stage-sticker');
const prompt = document.querySelector('.hero-bottom');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
} catch {
  // The complete HTML/CSS poster stays visible when WebGL is unavailable.
}
if (renderer) initialize();

function initialize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, .1, 50);
  camera.position.set(0, .2, 10);
  const tv = new THREE.Group();
  scene.add(tv);
  scene.add(new THREE.HemisphereLight(0xfff2d5, 0x562712, 3.2));
  const key = new THREE.DirectionalLight(0xffe8bd, 4.8);
  key.position.set(-3, 5, 6);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xe88b51, 2);
  fill.position.set(4, 1, -2);
  scene.add(fill);
  const cream = new THREE.MeshStandardMaterial({ color: 0xd3a976, roughness: .52, metalness: .15 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x282621, roughness: .65 });
  const trim = new THREE.MeshStandardMaterial({ color: 0x544336, roughness: .35, metalness: .45 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xb99865, roughness: .4, metalness: .6 });
  function box(w, h, d, radius, material, x, y, z) {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, radius), material);
    mesh.position.set(x, y, z);
    tv.add(mesh);
    return mesh;
  }
  box(4.9, 3.2, 1.7, .24, trim, 0, 0, -.25);
  box(4.85, 3.15, .65, .24, cream, 0, 0, .48);
  box(3.75, 2.72, .18, .24, trim, -.35, .04, .86);
  box(3.53, 2.48, .16, .24, dark, -.35, .04, .97);
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 1024;
  screenCanvas.height = 768;
  const ctx = screenCanvas.getContext('2d');
  const texture = new THREE.CanvasTexture(screenCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const screenMaterial = new THREE.MeshBasicMaterial({ map: texture });
  box(3.28, 2.24, .13, .22, screenMaterial, -.35, .04, 1.055);
  // The controls and grille are real geometry, not a photograph.
  for (const y of [.83, .12]) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(.245, .245, .23, 32), gold);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(1.87, y, .93);
    tv.add(knob);
    const marker = box(.035, .18, .025, .01, dark, 1.87, y + .03, 1.06);
    marker.rotation.z = -.5;
  }
  for (let i = 0; i < 8; i++) box(.42, .028, .03, .009, trim, 1.87, -.43 - i * .075, .86);
  box(.65, .09, .02, .015, trim, -.36, -1.39, .84);
  for (const x of [-1.65, 1.65]) box(.6, .25, .9, .07, dark, x, -1.69, -.1);
  const antennaMaterial = new THREE.MeshStandardMaterial({ color: 0x695a48, roughness: .3, metalness: .8 });
  for (const dir of [-1, 1]) {
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(.025, .035, 1.25, 8), antennaMaterial);
    antenna.position.set(dir * .44, 2.03, -.2);
    antenna.rotation.z = dir * -.65;
    tv.add(antenna);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(.065, 12, 12), gold);
    tip.position.set(dir * .82, 2.53, -.2);
    tv.add(tip);
  }
  const pointer = { x: 0, y: 0 };
  const pose = { progress: 0, x: 0, y: 0 };
  let progress = 0, frame = 0, visible = true, lastPaint = -1000, elapsed = 0, lastTime = 0;
  const paused = () => reducedMotion.matches || document.body.classList.contains('motion-paused');
  function paint(time) {
    ctx.fillStyle = '#243eba'; ctx.fillRect(0, 0, 1024, 768);
    ctx.save(); ctx.translate(512, 384); ctx.rotate(time * .07);
    ctx.strokeStyle = '#ffffff1f'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(0, 0, 200 + i * 80, 130 + i * 65, -.3, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();
    // A slowly orbiting typographic signal, painted at a capped frame rate.
    ctx.fillStyle = '#f1a4ad';
    ctx.beginPath(); ctx.arc(835 + Math.sin(time * .45) * 25, 155, 110, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffdf61'; ctx.textAlign = 'center';
    ctx.font = '144px Anton, Impact, sans-serif';
    ctx.fillText('HELLO,', 492, 273); ctx.fillText('CURIOUS', 492, 421); ctx.fillText('HUMAN.', 492, 569);
    ctx.fillStyle = '#fff1cf'; ctx.font = '20px monospace';
    ctx.textAlign = 'left'; ctx.fillText('● NP / CHANNEL 01', 58, 62);
    ctx.textAlign = 'right'; ctx.fillText('ON AIR', 962, 62);
    ctx.textAlign = 'center'; ctx.font = '18px monospace'; ctx.fillText('IDEAS, IN THEIR OWN FREQUENCY.', 512, 699);
    ctx.fillStyle = '#0d164b28'; for (let y = 0; y < 768; y += 5) ctx.fillRect(0, y, 1024, 1);
    const glow = ctx.createRadialGradient(450, 250, 100, 512, 384, 650);
    glow.addColorStop(0, '#ffffff0a'); glow.addColorStop(1, '#00000065');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, 1024, 768);
    texture.needsUpdate = true;
  }
  function resize() {
    const { width, height } = host.getBoundingClientRect();
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    camera.position.z = camera.aspect < 1.3 ? 11.7 : 10.3;
    requestRender();
  }
  function readScroll() {
    progress = reducedMotion.matches ? 0 : Math.min(1, Math.max(0, -intro.getBoundingClientRect().top / Math.max(1, intro.offsetHeight - innerHeight)));
    requestRender();
  }
  function render(now) {
    frame = 0;
    if (!visible || document.hidden) { lastTime = 0; return; }
    const stopped = paused();
    if (!stopped) elapsed += lastTime ? Math.min((now - lastTime) / 1000, .05) : 0;
    lastTime = now;
    // Pausing motion freezes both the idle animation and scroll-driven camera.
    if (!stopped) { pose.progress = progress; pose.x = pointer.x; pose.y = pointer.y; }
    // A system reduced-motion change restores the simple static composition.
    if (reducedMotion.matches) { pose.progress = 0; pose.x = 0; pose.y = 0; elapsed = 0; }
    const p = pose.progress;
    tv.rotation.set(-.04 + Math.sin(elapsed * .55) * .018 + pose.y * .035, -.19 + pose.x * .10 + p * .45, -.045 + p * .13);
    tv.position.y = -.12 + Math.sin(elapsed * .8) * .045 - p * .35;
    tv.scale.setScalar(1 + p * 1.3);
    heading.style.transform = `translateY(${-p * 100}px) scale(${1 - p * .1})`;
    heading.style.opacity = String(Math.max(0, 1 - p * 2.4));
    sticker.style.opacity = String(Math.max(0, 1 - p * 3));
    const promptOpacity = Math.max(0, 1 - p * 4);
    prompt.style.opacity = String(promptOpacity);
    prompt.style.visibility = promptOpacity < .15 ? 'hidden' : 'visible';
    prompt.inert = promptOpacity < .15;
    transition.style.opacity = String(Math.max(0, Math.min(1, (p - .58) / .25)));
    transition.style.transform = `translateY(${Math.max(0, 1 - (p - .58) / .25) * 30}px)`;
    if (now - lastPaint > 70 || stopped) { paint(elapsed); lastPaint = now; }
    renderer.render(scene, camera);
    host.classList.add('is-ready');
    if (!stopped) frame = requestAnimationFrame(render);
  }
  function requestRender() { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(render); }
  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('resize', () => { resize(); readScroll(); });
  window.addEventListener('pointermove', event => { if (event.pointerType === 'mouse') { pointer.x = event.clientX / innerWidth - .5; pointer.y = event.clientY / innerHeight - .5; } }, { passive: true });
  document.addEventListener('portfolio-motion', requestRender);
  reducedMotion.addEventListener('change', () => { readScroll(); requestRender(); });
  document.addEventListener('visibilitychange', requestRender);
  renderer.domElement.addEventListener('webglcontextlost', event => { event.preventDefault(); cancelAnimationFrame(frame); frame = 0; host.classList.remove('is-ready'); visible = false; });
  const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; if (visible) requestRender(); else { cancelAnimationFrame(frame); frame = 0; lastTime = 0; } });
  observer.observe(intro);
  document.fonts.ready.then(() => { paint(elapsed); requestRender(); });
  resize(); readScroll();
}
