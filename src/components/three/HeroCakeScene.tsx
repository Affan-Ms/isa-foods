import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import { HeartCakeModel } from "./DessertModels";

/** Soft floating gold-leaf and cocoa sparkle motes */
function GoldDust({ count = 48 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const goldenAngle = 2.399963229728653;
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const r = 1.85 + ((i * 37) % 100) * 0.022;
      const theta = i * goldenAngle;
      arr[i * 3] = Math.cos(theta) * r;
      arr[i * 3 + 1] = (t - 0.35) * 3.1;
      arr[i * 3 + 2] = Math.sin(theta) * r;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.045;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#C9923E"
        size={0.05}
        transparent
        opacity={0.78}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function ResponsiveHeroCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    let dist = 5.4;
    let y = 2.35;
    if (aspect < 0.8) {
      dist = 6.9;
      y = 2.8;
    } else if (aspect < 1.0) {
      dist = 6.2;
      y = 2.55;
    } else if (aspect < 1.25) {
      dist = 5.75;
      y = 2.4;
    }
    camera.position.set(0, y, dist);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

function HeroCakeRig() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    // Gentle inviting presentation rotation + subtle pointer parallax tilt
    groupRef.current.rotation.y = t * 0.18 + pointer.x * 0.25;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.18 - pointer.y * 0.12,
      0.06
    );
  });

  return (
    <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.28}>
      <group ref={groupRef} scale={1.06}>
        <HeartCakeModel showOrbitButterflies />
      </group>
    </Float>
  );
}

export function HeroCakeScene() {
  const [webglError, setWebglError] = useState(false);

  if (webglError) {
    return (
      <div className="relative h-full w-full flex items-center justify-center p-8">
        <img
          src="/images/heart-cake.jpg"
          alt="Isa's Food Signature Heart Celebration Cake"
          className="h-full max-h-[480px] w-auto rounded-full object-cover shadow-2xl border border-[#E2B978]/30"
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 2.35, 5.4], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setWebglError(true);
          });
        }}
      >
        <ambientLight intensity={0.62} color="#FFF8EE" />
        <spotLight
          position={[4, 6.5, 4]}
          angle={0.48}
          penumbra={0.75}
          intensity={3.2}
          color="#FFDCA2"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-4, 2.5, 2]} intensity={1.8} color="#E4A6A3" />
        <pointLight position={[0, 1.5, -4]} intensity={1.4} color="#E2B978" />

        <Environment resolution={256} frames={1}>
          <Lightformer
            form="ring"
            intensity={2.2}
            color="#FFE2AD"
            position={[0, 5, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={6}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#F2B8B5"
            position={[-5, 2, -2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[6, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#FFFFFF"
            position={[5, 3, 2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[5, 4, 1]}
          />
        </Environment>

        <Suspense fallback={null}>
          <ResponsiveHeroCamera />
          <HeroCakeRig />
          <GoldDust count={52} />
          <ContactShadows
            position={[0, -1.28, 0]}
            opacity={0.34}
            scale={6.5}
            blur={2.6}
            far={4}
            color="#5C3A28"
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI * 0.22}
          maxPolarAngle={Math.PI * 0.48}
          dampingFactor={0.06}
        />
      </Canvas>
    </div>
  );
}
