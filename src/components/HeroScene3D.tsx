"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type HeroSceneMode = "signal" | "architecture" | "devops";

interface HeroScene3DProps {
  mode: HeroSceneMode;
  reducedMotion: boolean;
  isVisible: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uDistortion;
  uniform float uFrequency;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;

  // Compact 3D harmonic wave + pseudo-simplex turbulence
  float harmonicField(vec3 p, float t) {
    float w1 = sin(p.x * uFrequency + t * 1.35) * cos(p.y * uFrequency - t * 1.1);
    float w2 = sin(p.z * (uFrequency * 1.4) + t * 0.9) * 0.55;
    float ripple = sin(length(p.xy - uPointer * 0.7) * 5.0 - t * 2.2) * 0.35;
    return (w1 + w2 + ripple) * 0.45;
  }

  void main() {
    float disp = harmonicField(position, uTime) * uDistortion;
    vDisplacement = disp;

    vec3 displaced = position + normal * disp;
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;

  void main() {
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.4);

    float waveMix = clamp(vDisplacement * 2.2 + 0.5, 0.0, 1.0);
    vec3 coreColor = mix(uColorA, uColorB, waveMix);
    vec3 finalColor = mix(coreColor * 0.42, uColorC, fresnel);
    finalColor += uColorA * fresnel * 0.65;

    gl_FragColor = vec4(finalColor, 0.92);
  }
`;

const MODE_PARAMS: Record<
  HeroSceneMode,
  { distortion: number; frequency: number; colorA: string; colorB: string; colorC: string }
> = {
  signal: {
    distortion: 0.32,
    frequency: 3.1,
    colorA: "#38bdf8",
    colorB: "#818cf8",
    colorC: "#c084fc",
  },
  architecture: {
    distortion: 0.16,
    frequency: 2.0,
    colorA: "#818cf8",
    colorB: "#38bdf8",
    colorC: "#38bdf8",
  },
  devops: {
    distortion: 0.24,
    frequency: 4.2,
    colorA: "#22c55e",
    colorB: "#38bdf8",
    colorC: "#818cf8",
  },
};

function AcousticCore({ mode, reducedMotion }: { mode: HeroSceneMode; reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);

  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistortion: { value: 0.3 },
      uFrequency: { value: 3.1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color("#38bdf8") },
      uColorB: { value: new THREE.Color("#818cf8") },
      uColorC: { value: new THREE.Color("#c084fc") },
    }),
    [],
  );

  const particlePositions = useMemo(() => {
    const count = 48;
    const items: Array<{ radius: number; angle: number; y: number; speed: number; scale: number }> = [];
    for (let i = 0; i < count; i++) {
      const t = i / count;
      items.push({
        radius: 1.95 + (i % 4) * 0.22,
        angle: t * Math.PI * 2,
        y: Math.sin(t * Math.PI * 6) * 0.65,
        speed: 0.25 + (i % 5) * 0.08,
        scale: 0.025 + (i % 3) * 0.012,
      });
    }
    return items;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const targetColors = useMemo(
    () => ({
      a: new THREE.Color(MODE_PARAMS[mode].colorA),
      b: new THREE.Color(MODE_PARAMS[mode].colorB),
      c: new THREE.Color(MODE_PARAMS[mode].colorC),
    }),
    [mode],
  );

  useEffect(() => {
    if (!particlesRef.current) return;
    particlePositions.forEach((p, idx) => {
      dummy.position.set(Math.cos(p.angle) * p.radius, p.y, Math.sin(p.angle) * p.radius);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      particlesRef.current!.setMatrixAt(idx, dummy.matrix);
    });
    particlesRef.current.instanceMatrix.needsUpdate = true;
  }, [dummy, particlePositions]);

  useFrame((state, delta) => {
    const params = MODE_PARAMS[mode];
    const dt = Math.min(delta, 0.05);
    const mat = shaderRef.current;

    if (mat) {
      if (!reducedMotion) {
        mat.uniforms.uTime.value += dt;
      }

      mat.uniforms.uDistortion.value = THREE.MathUtils.lerp(
        mat.uniforms.uDistortion.value,
        reducedMotion ? params.distortion * 0.35 : params.distortion,
        0.08,
      );
      mat.uniforms.uFrequency.value = THREE.MathUtils.lerp(
        mat.uniforms.uFrequency.value,
        params.frequency,
        0.08,
      );
      mat.uniforms.uPointer.value.lerp(state.pointer, 0.08);

      mat.uniforms.uColorA.value.lerp(targetColors.a, 0.08);
      mat.uniforms.uColorB.value.lerp(targetColors.b, 0.08);
      mat.uniforms.uColorC.value.lerp(targetColors.c, 0.08);
    }

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += dt * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.22,
        0.05,
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.18,
        0.05,
      );
    }

    if (ring1Ref.current && !reducedMotion) {
      ring1Ref.current.rotation.z += dt * 0.35;
    }
    if (ring2Ref.current && !reducedMotion) {
      ring2Ref.current.rotation.x -= dt * 0.28;
    }

    if (particlesRef.current && !reducedMotion) {
      const elapsed = state.clock.elapsedTime;
      for (let i = 0; i < particlePositions.length; i++) {
        const p = particlePositions[i];
        const theta = p.angle + elapsed * p.speed;
        dummy.position.set(
          Math.cos(theta) * p.radius,
          p.y + Math.sin(elapsed * 1.4 + i) * 0.08,
          Math.sin(theta) * p.radius,
        );
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        particlesRef.current.setMatrixAt(i, dummy.matrix);
      }
      particlesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.18, 28]} />
        <shaderMaterial
          ref={shaderRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={initialUniforms}
          transparent
        />
      </mesh>

      <mesh scale={1.23}>
        <icosahedronGeometry args={[1.18, 3]} />
        <meshBasicMaterial
          color={MODE_PARAMS[mode].colorA}
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>

      <mesh ref={ring1Ref} rotation={[Math.PI / 2.4, 0.35, 0]}>
        <torusGeometry args={[1.76, 0.008, 12, 96]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.2, -0.5, 0.4]}>
        <torusGeometry args={[2.08, 0.006, 12, 96]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.32} />
      </mesh>

      <instancedMesh ref={particlesRef} args={[undefined, undefined, particlePositions.length]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.8} />
      </instancedMesh>
    </group>
  );
}

export default function HeroScene3D({ mode, reducedMotion, isVisible }: HeroScene3DProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      frameloop={isVisible && !reducedMotion ? "always" : "demand"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <AcousticCore mode={mode} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
