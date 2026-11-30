'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

type CursorVariant = 'default' | 'pointer' | 'view';
type WeaponMode = 'shuriken' | 'katana';

interface TrailNode {
  x: number;
  y: number;
  life: number;
  speed: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  color: string;
}

interface CrescentSlash {
  x: number;
  y: number;
  angle: number;
  radius: number;
  life: number;
  flip: number;
  primaryColor: string;
  secondaryColor: string;
}

function shortestAngleLerp(current: number, target: number, factor: number): number {
  let diff = ((target - current + 180) % 360) - 180;
  if (diff < -180) diff += 360;
  return current + diff * factor;
}

export default function FilmGrainAndCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia('(pointer: fine)');
      mql.addEventListener('change', onStoreChange);
      return () => mql.removeEventListener('change', onStoreChange);
    },
    () => window.matchMedia('(pointer: fine)').matches,
    () => false
  );

  const enabled = finePointer && !reducedMotion;

  const weaponAnchorRef = useRef<HTMLDivElement>(null);
  const shurikenWrapRef = useRef<HTMLDivElement>(null);
  const shurikenSpinRef = useRef<SVGSVGElement>(null);
  const katanaWrapRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [variant, setVariant] = useState<CursorVariant>('default');
  const [weaponMode, setWeaponMode] = useState<WeaponMode>('shuriken');

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add('custom-cursor-active');

    const anchor = weaponAnchorRef.current;
    const shurikenWrap = shurikenWrapRef.current;
    const shurikenSpin = shurikenSpinRef.current;
    const katanaWrap = katanaWrapRef.current;
    const reticle = reticleRef.current;
    const canvas = canvasRef.current;
    if (!anchor || !shurikenWrap || !shurikenSpin || !katanaWrap || !reticle || !canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    const resizeCanvas = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resizeCanvas();

    const moveAnchorX = gsap.quickTo(anchor, 'x', { duration: 0.035, ease: 'power3.out' });
    const moveAnchorY = gsap.quickTo(anchor, 'y', { duration: 0.035, ease: 'power3.out' });
    const moveReticleX = gsap.quickTo(reticle, 'x', { duration: 0.14, ease: 'power3.out' });
    const moveReticleY = gsap.quickTo(reticle, 'y', { duration: 0.14, ease: 'power3.out' });

    // Idle levitating + spinning animation for the resting Shuriken
    const spinTween = gsap.to(shurikenSpin, {
      rotation: 360,
      duration: 2.8,
      repeat: -1,
      ease: 'none',
    });

    const floatTween = gsap.to(shurikenWrap, {
      y: -3.5,
      duration: 1.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    const trail: TrailNode[] = [];
    const sparks: SparkParticle[] = [];
    const slashes: CrescentSlash[] = [];

    let rafId: number | null = null;
    let lastX = -999;
    let lastY = -999;
    let bladeAngle = -35;
    let currentVariant: CursorVariant = 'default';
    let currentMode: WeaponMode = 'shuriken';
    let comboIndex = 0;
    let retractTimer: ReturnType<typeof setTimeout> | null = null;

    const spawnSparks = (
      x: number,
      y: number,
      count: number,
      baseSpeed: number,
      dirAngle?: number
    ) => {
      const palette = ['#2563eb', '#10b981', '#ffffff', '#60a5fa'];
      for (let i = 0; i < count; i++) {
        const spread =
          dirAngle !== undefined
            ? dirAngle + Math.PI + (Math.random() - 0.5) * 1.4
            : Math.random() * Math.PI * 2;
        const spd = baseSpeed * (0.45 + Math.random() * 0.95);
        sparks.push({
          x,
          y,
          vx: Math.cos(spread) * spd,
          vy: Math.sin(spread) * spd,
          life: 1,
          decay: 0.035 + Math.random() * 0.03,
          size: 1.4 + Math.random() * 2.2,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
      if (sparks.length > 90) {
        sparks.splice(0, sparks.length - 90);
      }
    };

    const renderVfx = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // 1. Wide multi-stop sword swing smear ribbon
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.068;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      if (trail.length >= 2) {
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const t = i / trail.length;
          const alpha = Math.max(0, p1.life) * t;
          const speedBoost = Math.min(1.6, 0.7 + p1.speed / 36);

          // Outer cobalt slash smear
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineCap = 'round';
          ctx.lineWidth = Math.max(1.5, t * 13 * p1.life * speedBoost);
          ctx.strokeStyle = `rgba(37, 99, 235, ${alpha * 0.28})`;
          ctx.stroke();

          // Mid emerald energy arc
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineCap = 'round';
          ctx.lineWidth = Math.max(1, t * 6.5 * p1.life * speedBoost);
          ctx.strokeStyle = `rgba(16, 185, 129, ${alpha * 0.58})`;
          ctx.stroke();

          // Razor white core gleam
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineCap = 'round';
          ctx.lineWidth = Math.max(0.6, t * 2.2 * p1.life);
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.92})`;
          ctx.stroke();
        }
      }

      // 2. Crescent Anime Click-Slash Combos
      for (let i = slashes.length - 1; i >= 0; i--) {
        const s = slashes[i];
        s.life -= 0.055;
        if (s.life <= 0) {
          slashes.splice(i, 1);
          continue;
        }

        const progress = 1 - s.life;
        const r = s.radius * (0.55 + progress * 0.75);
        const sweepStart = -Math.PI * 0.44;
        const sweepEnd = Math.PI * 0.44;

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.angle);
        ctx.scale(1, s.flip);

        // Outer glowing crescent arc
        ctx.beginPath();
        ctx.arc(-r * 0.35, 0, r, sweepStart, sweepEnd);
        ctx.arc(-r * 0.52, 0, r * 1.06, sweepEnd, sweepStart, true);
        ctx.closePath();
        ctx.fillStyle = s.primaryColor.replace('ALPHA', (s.life * 0.42).toFixed(3));
        ctx.fill();

        // Sharp inner blade flash arc
        ctx.beginPath();
        ctx.arc(-r * 0.32, 0, r * 0.98, sweepStart * 0.88, sweepEnd * 0.88);
        ctx.lineWidth = Math.max(1, s.life * 4.2);
        ctx.lineCap = 'round';
        ctx.strokeStyle = s.secondaryColor.replace('ALPHA', (s.life * 0.95).toFixed(3));
        ctx.stroke();

        // Crisp shockwave ring at impact center
        if (progress < 0.7) {
          ctx.beginPath();
          ctx.arc(0, 0, 14 + progress * 46, 0, Math.PI * 2);
          ctx.lineWidth = Math.max(0.8, (1 - progress) * 2.2);
          ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - progress) * 0.55})`;
          ctx.stroke();
        }

        ctx.restore();
      }

      // 3. Flying Metal Sparks with Drag + Gravity
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.94;
        sp.vy = sp.vy * 0.94 + 0.14;
        sp.life -= sp.decay;

        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, sp.life);
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(sp.x - sp.vx * 1.75, sp.y - sp.vy * 1.75);
        ctx.lineCap = 'round';
        ctx.lineWidth = sp.size * sp.life;
        ctx.strokeStyle = sp.color;
        ctx.stroke();
        ctx.restore();
      }

      if (trail.length > 0 || sparks.length > 0 || slashes.length > 0) {
        rafId = window.requestAnimationFrame(renderVfx);
      } else {
        rafId = null;
      }
    };

    const kickVfxLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(renderVfx);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const cx = e.clientX;
      const cy = e.clientY;

      moveAnchorX(cx);
      moveAnchorY(cy);
      moveReticleX(cx);
      moveReticleY(cy);

      const target = e.target as HTMLElement | null;
      let nextVariant: CursorVariant = 'default';
      if (target) {
        if (target.closest('[data-cursor="view"]')) {
          nextVariant = 'view';
        } else if (
          target.closest('[data-cursor="pointer"], a, button, [role="button"], input, summary')
        ) {
          nextVariant = 'pointer';
        }
      }
      if (nextVariant !== currentVariant) {
        currentVariant = nextVariant;
        setVariant(nextVariant);
        gsap.to(spinTween, {
          timeScale: nextVariant === 'pointer' ? 2.4 : 1,
          duration: 0.25,
        });
      }

      if (lastX > -900) {
        const dx = cx - lastX;
        const dy = cy - lastY;
        const speed = Math.hypot(dx, dy);

        if (speed > 2.2) {
          trail.push({ x: cx, y: cy, life: 1, speed });
          if (trail.length > 26) trail.shift();

          const moveRad = Math.atan2(dy, dx);
          const moveDeg = (moveRad * 180) / Math.PI;
          bladeAngle = shortestAngleLerp(bladeAngle, moveDeg, 0.36);

          gsap.set(katanaWrap, { rotation: bladeAngle });

          if (speed > 13 && currentVariant !== 'view') {
            spawnSparks(cx, cy, speed > 28 ? 3 : 1, Math.min(8, speed * 0.22), moveRad);
          }

          // Unfold into Drawn Katana when moving actively
          if (speed > 7 && currentMode !== 'katana') {
            currentMode = 'katana';
            setWeaponMode('katana');
          }

          if (retractTimer) clearTimeout(retractTimer);
          retractTimer = setTimeout(() => {
            currentMode = 'shuriken';
            setWeaponMode('shuriken');
          }, 220);

          kickVfxLoop();
        }
      }

      lastX = cx;
      lastY = cy;
    };

    const onPointerDown = (e: PointerEvent) => {
      const comboAngles = [-0.62, 0.62, 0.04];
      const angle = comboAngles[comboIndex % comboAngles.length];
      const flip = comboIndex % 2 === 0 ? 1 : -1;
      const isFinisher = comboIndex % 3 === 2;
      comboIndex += 1;

      slashes.push({
        x: e.clientX,
        y: e.clientY,
        angle,
        radius: isFinisher ? 86 : 66,
        life: 1,
        flip,
        primaryColor: isFinisher
          ? 'rgba(16, 185, 129, ALPHA)'
          : 'rgba(37, 99, 235, ALPHA)',
        secondaryColor: 'rgba(255, 255, 255, ALPHA)',
      });

      spawnSparks(e.clientX, e.clientY, isFinisher ? 18 : 12, isFinisher ? 8.5 : 6.2);
      kickVfxLoop();

      // Snap blade forward on attack click
      currentMode = 'katana';
      setWeaponMode('katana');
      gsap.fromTo(
        katanaWrap,
        { scale: 1.24 },
        { scale: 1, duration: 0.26, ease: 'back.out(2.2)' }
      );
      gsap.fromTo(
        shurikenWrap,
        { scale: 0.78 },
        { scale: 1, duration: 0.28, ease: 'elastic.out(1, 0.45)' }
      );

      if (retractTimer) clearTimeout(retractTimer);
      retractTimer = setTimeout(() => {
        currentMode = 'shuriken';
        setWeaponMode('shuriken');
      }, 260);
    };

    const onPointerLeave = () => {
      gsap.to([anchor, reticle], { opacity: 0, duration: 0.18 });
    };

    const onPointerEnter = () => {
      gsap.to([anchor, reticle], { opacity: 1, duration: 0.18 });
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    document.addEventListener('mouseenter', onPointerEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      spinTween.kill();
      floatTween.kill();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (retractTimer) clearTimeout(retractTimer);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onPointerLeave);
      document.removeEventListener('mouseenter', onPointerEnter);
    };
  }, [enabled]);

  return (
    <>
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed -inset-4 z-[70] opacity-[0.022] mix-blend-multiply"
      />

      {enabled ? (
        <>
          {/* Game VFX Engine: Sword Smear Ribbons, Crescent Slash Combos & Flying Sparks */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[94]"
          />

          {/* Sharp 4-Corner Tactical Reticle (View Mode over Photos) */}
          <div
            ref={reticleRef}
            aria-hidden="true"
            className={`pointer-events-none fixed left-0 top-0 z-[95] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-200 ease-out will-change-transform ${
              variant === 'view'
                ? 'h-[68px] w-[68px] scale-100 opacity-100'
                : 'h-9 w-9 scale-50 opacity-0'
            }`}
          >
            <div className="relative flex h-full w-full items-center justify-center bg-slate-950/85 text-white shadow-lg shadow-blue-600/25">
              <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-[#2563eb]" />
              <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 border-[#10b981]" />
              <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-[#10b981]" />
              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b-2 border-r-2 border-[#2563eb]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest">
                View
              </span>
            </div>
          </div>

          {/* Weapon Anchor Pinned Exactly at Cursor Hotspot (0, 0) */}
          <div
            ref={weaponAnchorRef}
            aria-hidden="true"
            className={`pointer-events-none fixed left-0 top-0 z-[96] transition-opacity duration-150 will-change-transform ${
              variant === 'view' ? 'opacity-0 scale-50' : 'opacity-100'
            }`}
          >
            {/* Precision Hotspot Pin */}
            <span
              className={`absolute -left-[2.5px] -top-[2.5px] h-[5px] w-[5px] rounded-full transition-colors duration-150 ${
                variant === 'pointer'
                  ? 'bg-[#10b981] shadow-[0_0_8px_#10b981]'
                  : 'bg-[#2563eb] shadow-[0_0_6px_#2563eb]'
              }`}
            />

            {/* STATE 1: Floating Spinning Metallic 4-Point Fuuma Shuriken */}
            <div
              ref={shurikenWrapRef}
              className={`absolute -left-[22px] -top-[22px] h-[44px] w-[44px] transition-all duration-200 ease-out will-change-transform ${
                weaponMode === 'shuriken'
                  ? variant === 'pointer'
                    ? 'scale-115 opacity-100'
                    : 'scale-100 opacity-100'
                  : 'scale-50 opacity-0'
              }`}
            >
              <svg
                ref={shurikenSpinRef}
                width="44"
                height="44"
                viewBox="0 0 48 48"
                fill="none"
                className="drop-shadow-[0_4px_10px_rgba(15,23,42,0.28)]"
              >
                <defs>
                  <linearGradient id="shurikenSteel" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#f8fafc" />
                    <stop offset="48%" stopColor="#94a3b8" />
                    <stop offset="100%" stopColor="#1e293b" />
                  </linearGradient>
                  <linearGradient id="shurikenEdge" x1="0" y1="48" x2="48" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>

                {/* 4 Swept Fuuma Shuriken Blades */}
                <path
                  d="M24 2 L28.5 16.5 L46 24 L31.5 28.5 L24 46 L19.5 31.5 L2 24 L16.5 19.5 Z"
                  fill="url(#shurikenSteel)"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                  strokeLinejoin="miter"
                />
                {/* Beveled Dark Ink Shadow Facets */}
                <path
                  d="M24 2 L24 24 L28.5 16.5 Z M46 24 L24 24 L31.5 28.5 Z M24 46 L24 24 L19.5 31.5 Z M2 24 L24 24 L16.5 19.5 Z"
                  fill="#0f172a"
                  fillOpacity="0.82"
                />
                {/* Glowing Edge Runes */}
                <path
                  d="M24 5.5 L26.5 14 M42.5 24 L34 26.5 M24 42.5 L21.5 34 M5.5 24 L14 21.5"
                  stroke={variant === 'pointer' ? '#10b981' : 'url(#shurikenEdge)'}
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                {/* Forged Center Ring */}
                <circle
                  cx="24"
                  cy="24"
                  r="5.2"
                  fill="#0f172a"
                  stroke={variant === 'pointer' ? '#10b981' : '#2563eb'}
                  strokeWidth="1.6"
                />
                <circle cx="24" cy="24" r="2.1" fill="#ffffff" />
              </svg>
            </div>

            {/* STATE 2: Drawn Metallic Anime Katana Aligned Along Swing Vector */}
            <div
              ref={katanaWrapRef}
              style={{ transformOrigin: '60px 12px' }}
              className={`absolute -left-[60px] -top-[12px] h-[24px] w-[66px] transition-opacity duration-150 will-change-transform ${
                weaponMode === 'katana' ? 'opacity-100' : 'opacity-0 scale-75'
              }`}
            >
              <svg
                width="66"
                height="24"
                viewBox="0 0 66 24"
                fill="none"
                className="drop-shadow-[0_4px_12px_rgba(37,99,235,0.32)]"
              >
                <defs>
                  <linearGradient id="katanaBladeSteel" x1="16" y1="6" x2="62" y2="14" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#cbd5e1" />
                    <stop offset="55%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#e2e8f0" />
                  </linearGradient>
                  <linearGradient id="katanaEnergyEdge" x1="18" y1="12" x2="62" y2="12" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="65%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#ffffff" />
                  </linearGradient>
                </defs>

                {/* Curved Forged Katana Blade Body */}
                <path
                  d="M17 9.2 Q38 8.2 54.5 9.4 L62 12 L52.5 14.5 Q36 14 17 13.8 Z"
                  fill="url(#katanaBladeSteel)"
                  stroke="#0f172a"
                  strokeWidth="1.1"
                />
                {/* Dark Spine (Mune) */}
                <path
                  d="M17 9.2 Q38 8.2 54.5 9.4 L60.5 11.4 L17 11.1 Z"
                  fill="#0f172a"
                />
                {/* Glowing Hamon / Energy Cutting Edge */}
                <path
                  d="M18 13.6 Q36 13.8 52.5 14.2 L61.5 12"
                  stroke={variant === 'pointer' ? '#10b981' : 'url(#katanaEnergyEdge)'}
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                {/* Forged Tsuba Guard */}
                <rect
                  x="14.2"
                  y="5.5"
                  width="3.2"
                  height="13"
                  rx="0.8"
                  fill={variant === 'pointer' ? '#10b981' : '#2563eb'}
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                {/* Braided Tsuka Hilt */}
                <path
                  d="M2.5 10.2 L14.2 10 L14.2 13.8 L2.5 13.6 Z"
                  fill="#0f172a"
                />
                {/* Diamond Tsuka-ito Wrap Accents */}
                <path
                  d="M5 10.8 L7 12.9 M9 10.8 L11 12.9 M5 12.9 L7 10.8 M9 12.9 L11 10.8"
                  stroke={variant === 'pointer' ? '#10b981' : '#38bdf8'}
                  strokeWidth="1.1"
                />
                {/* Kashira Pommel Cap */}
                <circle
                  cx="2.2"
                  cy="11.9"
                  r="1.9"
                  fill={variant === 'pointer' ? '#10b981' : '#2563eb'}
                />
              </svg>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
