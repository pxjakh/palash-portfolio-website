"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Theme } from "@/lib/hooks";

const COLS = 110;
const ROWS = 64;
const WIDTH = 17;
const DEPTH = 10;

const heightChunk = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uPull;
  uniform float uScroll;
  varying float vHeight;
  varying float vPull;
  varying float vFade;

  vec3 displace(vec3 p) {
    float x = p.x / ${(WIDTH / 2).toFixed(2)};
    float z = p.z / ${(DEPTH / 2).toFixed(2)};
    float near = (z + 1.0) * 0.5;
    float smile = x * x * (0.7 + near * 1.3);
    float swell = sin(x * 4.0 + z * 3.0 + uTime * 0.45) * 0.2
                + cos(z * 5.0 - x * 2.2 + uTime * 0.32) * 0.14
                + sin((x + z) * 9.0 - uTime * 0.6) * 0.04;
    float d = distance(p.xz, uPointer);
    float bump = exp(-d * d * 0.42) * uPull;
    float ring = sin(d * 3.2 - uTime * 2.6) * exp(-d * 0.75) * 0.12 * uPull;
    float h = smile + swell + bump * 1.05 + ring;
    vHeight = h;
    vPull = bump;
    vFade = smoothstep(1.0, 0.72, abs(x)) * smoothstep(-1.0, -0.55, z);
    return vec3(p.x, h * (1.0 - uScroll * 0.65), p.z);
  }
`;

const lineVertex = /* glsl */ `
  ${heightChunk}
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displace(position), 1.0);
  }
`;

const pointVertex = /* glsl */ `
  ${heightChunk}
  uniform float uPixelRatio;
  void main() {
    vec4 view = modelViewMatrix * vec4(displace(position), 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = (1.4 + vPull * 4.0) * uPixelRatio * (8.0 / -view.z);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uCool;
  uniform vec3 uWarm;
  uniform float uOpacity;
  varying float vHeight;
  varying float vPull;
  varying float vFade;
  void main() {
    float heat = clamp(smoothstep(0.55, 1.7, vHeight) + vPull * 1.1, 0.0, 1.0);
    float alpha = uOpacity * vFade * (0.55 + heat * 0.65);
    gl_FragColor = vec4(mix(uCool, uWarm, heat), alpha);
    #include <colorspace_fragment>
  }
`;

const palette: Record<Theme, { cool: string; warm: string; line: number }> = {
  dark: { cool: "#1f9e94", warm: "#f08a4b", line: 0.8 },
  light: { cool: "#008a7a", warm: "#b8561f", line: 0.6 },
};

function createUniforms(opacity: number) {
  return {
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(3, 0) },
    uPull: { value: 0 },
    uScroll: { value: 0 },
    uPixelRatio: { value: 1 },
    uOpacity: { value: opacity },
    uCool: { value: new THREE.Color() },
    uWarm: { value: new THREE.Color() },
  };
}

function createGeometry(): THREE.BufferGeometry {
  const positions = new Float32Array(COLS * ROWS * 3);
  const indices: number[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const i = r * COLS + c;
      positions[i * 3] = (c / (COLS - 1) - 0.5) * WIDTH;
      positions[i * 3 + 2] = (r / (ROWS - 1) - 0.5) * DEPTH;
      if (c < COLS - 1 && r % 2 === 0) indices.push(i, i + 1);
      if (r < ROWS - 1 && c % 3 === 0) indices.push(i, i + COLS);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  return geometry;
}

interface SceneProps {
  theme: Theme;
  progress: MotionValue<number>;
  onReady: () => void;
}

function Surface({ theme, progress, onReady }: SceneProps) {
  const linesRef = useRef<THREE.ShaderMaterial>(null);
  const pointsRef = useRef<THREE.ShaderMaterial>(null);
  const groupRef = useRef<THREE.Group>(null);
  const cursor = useRef({ x: 0, y: 0, inside: false });
  const elapsed = useRef(0);
  const started = useRef(false);
  const invalidate = useThree((state) => state.invalidate);

  const geometry = useMemo(() => createGeometry(), []);
  const lineUniforms = useMemo(() => createUniforms(0.42), []);
  const pointUniforms = useMemo(() => createUniforms(0.9), []);
  const helpers = useMemo(
    () => ({
      raycaster: new THREE.Raycaster(),
      plane: new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.4),
      ndc: new THREE.Vector2(),
      hit: new THREE.Vector3(),
    }),
    [],
  );

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      cursor.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: 1 - (event.clientY / window.innerHeight) * 2,
        inside: true,
      };
    };
    const onLeave = () => {
      cursor.current.inside = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const colors = palette[theme];
    for (const material of [linesRef.current, pointsRef.current]) {
      material?.uniforms.uCool?.value.set(colors.cool);
      material?.uniforms.uWarm?.value.set(colors.warm);
    }
    if (linesRef.current?.uniforms.uOpacity) {
      linesRef.current.uniforms.uOpacity.value = colors.line;
    }
    invalidate();
  }, [theme, invalidate]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    elapsed.current += delta;
    const { raycaster, plane, ndc, hit } = helpers;
    ndc.set(cursor.current.x, cursor.current.y);
    raycaster.setFromCamera(ndc, state.camera);
    const touching =
      cursor.current.inside && raycaster.ray.intersectPlane(plane, hit) !== null;

    for (const material of [linesRef.current, pointsRef.current]) {
      if (!material) continue;
      const uniforms = material.uniforms as ReturnType<typeof createUniforms>;
      const damp = THREE.MathUtils.damp;
      uniforms.uTime.value = elapsed.current;
      uniforms.uScroll.value = progress.get();
      uniforms.uPixelRatio.value = state.viewport.dpr;
      uniforms.uPull.value = damp(uniforms.uPull.value, touching ? 1 : 0, 3, delta);
      if (touching) {
        const point = uniforms.uPointer.value;
        point.x = damp(point.x, hit.x, 5, delta);
        point.y = damp(point.y, hit.z, 5, delta);
      }
    }

    if (groupRef.current) {
      const { rotation, position } = groupRef.current;
      const damp = THREE.MathUtils.damp;
      rotation.y = damp(rotation.y, cursor.current.x * 0.09, 2.5, delta);
      rotation.x = damp(rotation.x, progress.get() * 0.35, 6, delta);
      position.y = progress.get() * 1.4;
    }

    if (!started.current) {
      started.current = true;
      onReady();
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={linesRef}
          uniforms={lineUniforms}
          vertexShader={lineVertex}
          fragmentShader={fragment}
          transparent
          depthWrite={false}
        />
      </lineSegments>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={pointsRef}
          uniforms={pointUniforms}
          vertexShader={pointVertex}
          fragmentShader={fragment}
          transparent
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function SurfaceScene({
  active,
  onTooSlow,
  ...scene
}: SceneProps & { active: boolean; onTooSlow: () => void }) {
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 4.1, 8.4], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ camera }) => camera.lookAt(0, -0.3, 0)}
    >
      <PerformanceMonitor
        flipflops={3}
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(Math.min(window.devicePixelRatio, 1.75))}
        onFallback={onTooSlow}
      />
      <Surface {...scene} />
    </Canvas>
  );
}
