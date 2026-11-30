'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { EventItem } from '@/data/portfolio';

interface GalleryScene3DProps {
  events: EventItem[];
  scrollProgressRef: React.MutableRefObject<number>;
  hoveredId: string | null;
  onHoverEvent: (event: EventItem | null) => void;
  onSelectEvent: (event: EventItem) => void;
  isSoftwareGl: boolean;
}

const _targetLookAt = new THREE.Vector3();

function createFallbackTexture(title: string, place: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 420;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 640, 420);
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.35)';
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, 604, 384);
    ctx.fillStyle = '#2563eb';
    ctx.font = '600 18px monospace';
    ctx.fillText(place, 42, 185);
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 28px sans-serif';
    ctx.fillText(title.slice(0, 28), 42, 232);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface PhotoPlaneProps {
  event: EventItem;
  index: number;
  basePos: [number, number, number];
  isHovered: boolean;
  onHover: (event: EventItem | null) => void;
  onSelect: (event: EventItem) => void;
}

function PhotoPlane({
  event,
  index,
  basePos,
  isHovered,
  onHover,
  onSelect,
}: PhotoPlaneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  const fallbackTex = useMemo(
    () => createFallbackTexture(event.title, event.place),
    [event.title, event.place]
  );

  const textureRef = useRef<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let cancelled = false;

    loader.load(
      event.coverImage,
      (loaded) => {
        if (cancelled) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.minFilter = THREE.LinearMipmapLinearFilter;
        loaded.magFilter = THREE.LinearFilter;
        loaded.needsUpdate = true;
        textureRef.current = loaded;
        if (matRef.current) {
          matRef.current.map = loaded;
          matRef.current.needsUpdate = true;
        }
      },
      undefined,
      () => {
        // Keep fallback texture on error
      }
    );

    return () => {
      cancelled = true;
      if (textureRef.current) {
        textureRef.current.dispose();
        textureRef.current = null;
      }
      fallbackTex.dispose();
    };
  }, [event.coverImage, fallbackTex]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const mat = matRef.current;
    if (!group || !mat) return;

    const t = state.clock.elapsedTime;
    const phase = index * 0.85;

    // Gentle idle bob & sway
    const floatY = Math.sin(t * 0.9 + phase) * 0.14;
    const floatRotZ = Math.sin(t * 0.65 + phase) * 0.025;
    group.position.y = basePos[1] + floatY;
    group.rotation.z = floatRotZ;

    // Proximity scaling and fade relative to camera Z
    const distZ = group.position.z - state.camera.position.z;
    let targetOpacity = 1;
    if (distZ > -1.2) {
      targetOpacity = THREE.MathUtils.clamp(1 - (distZ + 1.2) / 1.4, 0, 1);
    } else if (distZ < -32) {
      targetOpacity = THREE.MathUtils.clamp(1 - (-32 - distZ) / 10, 0.15, 1);
    }

    const proximityBoost =
      distZ < -1 && distZ > -12
        ? THREE.MathUtils.mapLinear(Math.abs(distZ), 1, 12, 1.07, 0.96)
        : 1;
    const targetScale = (isHovered ? 1.1 : 1) * proximityBoost;
    const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, 8, delta);
    group.scale.set(nextScale, nextScale, 1);

    mat.opacity = THREE.MathUtils.damp(mat.opacity, targetOpacity, 8, delta);
    const brightness = isHovered ? 1.0 : 0.94;
    const nextCol = THREE.MathUtils.damp(mat.color.r, brightness, 10, delta);
    mat.color.setRGB(nextCol, nextCol, nextCol);
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(event);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(event);
  };

  return (
    <group
      ref={groupRef}
      position={basePos}
      rotation={[0, basePos[0] > 0 ? -0.14 : 0.14, 0]}
    >
      {/* Borderless photograph plane */}
      <mesh
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <planeGeometry args={[3.8, 2.46]} />
        <meshBasicMaterial
          ref={matRef}
          map={fallbackTex}
          color="#ffffff"
          transparent
          opacity={1}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function CorridorRig({
  events,
  scrollProgressRef,
  hoveredId,
  onHoverEvent,
  onSelectEvent,
}: Omit<GalleryScene3DProps, 'isSoftwareGl'>) {
  const layout = useMemo(() => {
    const offsets: Array<[number, number]> = [
      [-3.1, 0.85],
      [3.1, -0.65],
      [-2.7, -1.15],
      [2.85, 1.05],
      [0.15, 1.55],
      [-3.35, 0.1],
      [3.2, -0.35],
      [-2.4, 1.15],
      [2.5, -1.2],
      [-3.0, -0.4],
      [2.9, 0.9],
      [0.0, -0.9],
    ];

    return events.map((event, i) => {
      const [x, y] = offsets[i % offsets.length];
      const z = 1.5 - i * 4.1;
      return { event, pos: [x, y, z] as [number, number, number] };
    });
  }, [events]);

  const maxDepthZ = useMemo(() => {
    return -(Math.max(1, events.length - 1) * 4.1) + 4.5;
  }, [events.length]);

  useFrame((state, delta) => {
    const progress = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    const targetZ = THREE.MathUtils.lerp(7.5, maxDepthZ, progress);

    const targetX = state.pointer.x * 1.45;
    const targetY = state.pointer.y * 0.95;

    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      targetZ,
      5.5,
      delta
    );
    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      targetX,
      4.5,
      delta
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      targetY,
      4.5,
      delta
    );

    _targetLookAt.set(
      state.pointer.x * 0.8,
      state.pointer.y * 0.5,
      state.camera.position.z - 10
    );
    state.camera.lookAt(_targetLookAt);
  });

  return (
    <>
      <fog attach="fog" args={['#ffffff', 12, 40]} />
      {layout.map(({ event, pos }, idx) => (
        <PhotoPlane
          key={event.id}
          event={event}
          index={idx}
          basePos={pos}
          isHovered={hoveredId === event.id}
          onHover={onHoverEvent}
          onSelect={onSelectEvent}
        />
      ))}
    </>
  );
}

export default function GalleryScene3D({
  events,
  scrollProgressRef,
  hoveredId,
  onHoverEvent,
  onSelectEvent,
  isSoftwareGl,
}: GalleryScene3DProps) {
  return (
    <Canvas
      dpr={isSoftwareGl ? 1 : [1, 2]}
      camera={{ position: [0, 0, 7.5], fov: 56, near: 0.1, far: 80 }}
      gl={{
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      }}
      className="h-full w-full"
    >
      <CorridorRig
        events={events}
        scrollProgressRef={scrollProgressRef}
        hoveredId={hoveredId}
        onHoverEvent={onHoverEvent}
        onSelectEvent={onSelectEvent}
      />
    </Canvas>
  );
}
