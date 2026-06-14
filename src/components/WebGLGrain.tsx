import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const grainVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const grainFragmentShader = `
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv;
    float grain = random(uv * uTime * 100.0) * 0.08;
    gl_FragColor = vec4(vec3(grain), uOpacity);
  }
`;

function GrainPlane({ opacity = 0.4 }: { opacity?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: opacity },
    }),
    [opacity]
  );

  useFrame((state) => {
    if (meshRef.current) {
      uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={grainVertexShader}
        fragmentShader={grainFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

export default function WebGLGrain({ opacity = 0.4 }: { opacity?: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[85]">
      <Canvas
        style={{ position: "absolute", inset: 0 }}
        camera={{ position: [0, 0, 1] }}
        gl={{ alpha: true, antialias: false }}
      >
        <GrainPlane opacity={opacity} />
      </Canvas>
    </div>
  );
}
