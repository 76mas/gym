"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useTheme } from "./ThemeProvider";

const vertexShader = `
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
precision highp float;

uniform float uTime, uAttenuation, uLineThickness;
uniform float uBaseRadius, uRadiusStep, uScaleRate;
uniform float uOpacity, uNoiseAmount, uRotation, uRingGap;
uniform float uFadeIn, uFadeOut;
uniform float uMouseInfluence, uHoverAmount, uHoverScale, uParallax, uBurst;
uniform vec2 uResolution, uMouse;
uniform vec3 uColor, uColorTwo;
uniform int uRingCount;

const float HP = 1.5707963;
const float CYCLE = 3.45;

float fade(float t) {
  return t < uFadeIn
    ? smoothstep(0.0, uFadeIn, t)
    : 1.0 - smoothstep(uFadeOut, CYCLE - 0.2, t);
}

float ring(vec2 p, float ri, float cut, float t0, float px) {
  float t = mod(uTime + t0, CYCLE);
  float progress = t / CYCLE;

  // Graceful bloom & dispersion:
  // Concentrated near center during logo appearance (progress < 0.28),
  // then smoothly blooms outwards into an expansive ripple as logo fades
  float bloom = progress < 0.28
    ? progress * 0.45
    : 0.126 + pow((progress - 0.28) / 0.72, 1.35) * 1.85;

  float r = ri + bloom * uScaleRate;
  float d = abs(length(p) - r);
  float a = atan(abs(p.y), abs(p.x)) / HP;
  float th = max(1.0 - a, 0.5) * px * uLineThickness;
  float h = (1.0 - smoothstep(th, th * 1.5, d)) + 1.0;
  d += pow(cut * a, 2.8) * r;
  return h * exp(-uAttenuation * d) * fade(t);
}

void main() {
  float px = 1.0 / min(uResolution.x, uResolution.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * uResolution.xy) * px;
  float cr = cos(uRotation), sr = sin(uRotation);
  p = mat2(cr, -sr, sr, cr) * p;
  p -= uMouse * uMouseInfluence;
  float sc = mix(1.0, uHoverScale, uHoverAmount) + uBurst * 0.3;
  p /= sc;

  vec3 c = vec3(0.0);
  float maxVal = 0.0;
  float rcf = max(float(uRingCount) - 1.0, 1.0);

  for (int i = 0; i < 10; i++) {
    if (i >= uRingCount) break;
    float fi = float(i);
    vec2 pr = p - fi * uParallax * uMouse;
    vec3 rc = mix(uColor, uColorTwo, fi / rcf);
    float rVal = ring(pr, uBaseRadius + fi * uRadiusStep, pow(uRingGap, fi), i == 0 ? 0.0 : 2.95 * fi, px);
    c = mix(c, rc, vec3(rVal));
    maxVal = max(maxVal, rVal);
  }

  c *= 1.0 + uBurst * 2.0;
  float n = fract(sin(dot(gl_FragCoord.xy + uTime * 100.0, vec2(12.9898, 78.233))) * 43758.5453);
  c += (n - 0.5) * uNoiseAmount;

  // Balanced alpha: handles both bright neon/white themes and dark charcoal (#232323) in light mode
  float colorBri = max(c.r, max(c.g, c.b));
  float alpha = clamp(max(colorBri, maxVal), 0.0, 1.0) * uOpacity;
  gl_FragColor = vec4(c, alpha);
}
`;

export default function MagicRings({
  color,
  colorTwo,
  speed = 0.45,
  ringCount = 7,
  attenuation = 6.0,
  lineThickness = 2.2,
  baseRadius = 0.38,
  radiusStep = 0.12,
  scaleRate = 0.28,
  opacity,
  blur = 0,
  noiseAmount = 0.1,
  rotation = 0,
  ringGap = 1.5,
  fadeIn = 0.35,
  fadeOut = 1.2,
  followMouse = true,
  mouseInfluence = 0.05,
  hoverScale = 1.08,
  parallax = 0.05,
  clickBurst = true,
}) {
  const mountRef = useRef(null);
  let themeContext;
  try {
    themeContext = useTheme();
  } catch {
    themeContext = null;
  }
  const isDarkMode = themeContext?.isDarkMode ?? true;
  const currentTheme =
    themeContext?.themes?.[themeContext?.colorTheme] ||
    themeContext?.themes?.monochrome ||
    themeContext?.themes?.indigo;

  // Resolve primary theme colors
  const themePrimary = isDarkMode
    ? currentTheme?.primary?.dark || currentTheme?.waveColors?.dark?.primary
    : currentTheme?.primary?.light || currentTheme?.waveColors?.light?.primary;

  const themeSecondary = isDarkMode
    ? currentTheme?.waveColors?.dark?.secondary || themePrimary
    : currentTheme?.waveColors?.light?.secondary || themePrimary;

  const activeColor = color || themePrimary || (isDarkMode ? "#e1e1e1" : "#232323");
  const activeColorTwo = colorTwo || themeSecondary || activeColor;

  // Soft, balanced opacity so the animation is clearly visible but gentle and not overpowering
  const activeOpacity =
    opacity !== undefined
      ? opacity
      : (isDarkMode ? 0.35 : 0.45);

  const activeThickness =
    lineThickness !== undefined
      ? lineThickness
      : 2.2;

  const activeAttenuation =
    attenuation !== undefined
      ? attenuation
      : 6.0;

  const propsRef = useRef(null);
  const mouseRef = useRef([0, 0]);
  const smoothMouseRef = useRef([0, 0]);
  const hoverAmountRef = useRef(0);
  const isHoveredRef = useRef(false);
  const burstRef = useRef(0);

  propsRef.current = {
    color: activeColor,
    colorTwo: activeColorTwo,
    speed,
    ringCount,
    attenuation: activeAttenuation,
    lineThickness: activeThickness,
    baseRadius,
    radiusStep,
    scaleRate,
    opacity: activeOpacity,
    noiseAmount,
    rotation,
    ringGap,
    fadeIn,
    fadeOut,
    followMouse,
    mouseInfluence,
    hoverScale,
    parallax,
    clickBurst,
  };

  const [gymInfo, setGymInfo] = useState({
    name: "الخشن",
    managerName: "الكابتن محمود",
    logoUrl: "/images/logo.png",
  });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true });
    } catch {
      return;
    }

    if (!renderer.capabilities.isWebGL2) {
      renderer.dispose();
      return;
    }

    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.1, 10);
    camera.position.z = 1;

    const uniforms = {
      uTime: { value: 0 },
      uAttenuation: { value: 0 },
      uResolution: { value: new THREE.Vector2() },
      uColor: { value: new THREE.Color() },
      uColorTwo: { value: new THREE.Color() },
      uLineThickness: { value: 0 },
      uBaseRadius: { value: 0 },
      uRadiusStep: { value: 0 },
      uScaleRate: { value: 0 },
      uRingCount: { value: 0 },
      uOpacity: { value: 1 },
      uNoiseAmount: { value: 0 },
      uRotation: { value: 0 },
      uRingGap: { value: 1.6 },
      uFadeIn: { value: 0.5 },
      uFadeOut: { value: 0.75 },
      uMouse: { value: new THREE.Vector2() },
      uMouseInfluence: { value: 0 },
      uHoverAmount: { value: 0 },
      uHoverScale: { value: 1 },
      uParallax: { value: 0 },
      uBurst: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
    scene.add(quad);

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      const dpr = Math.min(window.devicePixelRatio, 2);
      renderer.setSize(w, h);
      renderer.setPixelRatio(dpr);
      uniforms.uResolution.value.set(w * dpr, h * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const onMouseMove = (e) => {
      const rect = mount.getBoundingClientRect();
      mouseRef.current[0] = (e.clientX - rect.left) / rect.width - 0.5;
      mouseRef.current[1] = -((e.clientY - rect.top) / rect.height - 0.5);
    };
    const onMouseEnter = () => {
      isHoveredRef.current = true;
    };
    const onMouseLeave = () => {
      isHoveredRef.current = false;
      mouseRef.current[0] = 0;
      mouseRef.current[1] = 0;
    };
    const onClick = () => {
      burstRef.current = 1;
    };

    const targetEl = mount.parentElement || mount;

    targetEl.addEventListener("mousemove", onMouseMove);
    targetEl.addEventListener("mouseenter", onMouseEnter);
    targetEl.addEventListener("mouseleave", onMouseLeave);
    targetEl.addEventListener("click", onClick);

    let frameId;
    const animate = (t) => {
      frameId = requestAnimationFrame(animate);
      const p = propsRef.current;

      smoothMouseRef.current[0] +=
        (mouseRef.current[0] - smoothMouseRef.current[0]) * 0.08;
      smoothMouseRef.current[1] +=
        (mouseRef.current[1] - smoothMouseRef.current[1]) * 0.08;
      hoverAmountRef.current +=
        ((isHoveredRef.current ? 1 : 0) - hoverAmountRef.current) * 0.08;
      burstRef.current *= 0.95;
      if (burstRef.current < 0.001) burstRef.current = 0;

      uniforms.uTime.value = t * 0.001 * p.speed;
      uniforms.uAttenuation.value = p.attenuation;
      uniforms.uColor.value.set(p.color);
      uniforms.uColorTwo.value.set(p.colorTwo);
      uniforms.uLineThickness.value = p.lineThickness;
      uniforms.uBaseRadius.value = p.baseRadius;
      uniforms.uRadiusStep.value = p.radiusStep;
      uniforms.uScaleRate.value = p.scaleRate;
      uniforms.uRingCount.value = p.ringCount;
      uniforms.uOpacity.value = p.opacity;
      uniforms.uNoiseAmount.value = p.noiseAmount;
      uniforms.uRotation.value = (p.rotation * Math.PI) / 180;
      uniforms.uRingGap.value = p.ringGap;
      uniforms.uFadeIn.value = p.fadeIn;
      uniforms.uFadeOut.value = p.fadeOut;
      uniforms.uMouse.value.set(
        smoothMouseRef.current[0],
        smoothMouseRef.current[1]
      );
      uniforms.uMouseInfluence.value = p.followMouse ? p.mouseInfluence : 0;
      uniforms.uHoverAmount.value = hoverAmountRef.current;
      uniforms.uHoverScale.value = p.hoverScale;
      uniforms.uParallax.value = p.parallax;
      uniforms.uBurst.value = p.clickBurst ? burstRef.current : 0;

      renderer.render(scene, camera);
    };
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      ro.disconnect();
      targetEl.removeEventListener("mousemove", onMouseMove);
      targetEl.removeEventListener("mouseenter", onMouseEnter);
      targetEl.removeEventListener("mouseleave", onMouseLeave);
      targetEl.removeEventListener("click", onClick);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      material.dispose();
    };
  }, []);

  useEffect(() => {
    const loadGymInfo = () => {
      const saved = localStorage.getItem("gym-settings");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setGymInfo({
            name: parsed.name || "الخشن",
            managerName: parsed.managerName || "الكابتن محمود",
            logoUrl: parsed.logoUrl || "/images/logo.png",
          });
        } catch (e) {
          console.error(e);
        }
      }
    };

    loadGymInfo();
    window.addEventListener("gymSettingsUpdated", loadGymInfo);
    return () => {
      window.removeEventListener("gymSettingsUpdated", loadGymInfo);
    };
  }, []);

  const duration = (3.45 / speed).toFixed(2);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div
        ref={mountRef}
        className="w-full h-full"
        style={blur > 0 ? { filter: `blur(${blur}px)` } : undefined}
      />
      {/* Floating pulsing logo in sync with shader cycle */}
      {gymInfo.logoUrl && (
        <img
          src={gymInfo.logoUrl}
          alt="شعار مائي نابض"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            margin: "auto",
            width: "14vw",
            height: "14vw",
            maxWidth: "180px",
            maxHeight: "180px",
            minWidth: "90px",
            minHeight: "90px",
            objectFit: "contain",
            animation: `logoPulse ${duration}s infinite linear`,
            pointerEvents: "none",
            userSelect: "none",
          }}
          className="rounded-full border border-[var(--accent-violet)] border-[4px]"
        />
      )}
    </div>
  );
}
