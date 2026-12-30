import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import type * as THREE from "three";
import {
  BrownieStackModel,
  DreamCakeModel,
  HeartCakeModel,
  JarCakeModel,
} from "./DessertModels";

export type Active3DTreat = "heart-cake" | "brownies" | "jar-cake" | "dream-cake";

function ResponsiveStageCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    let dist = 5.2;
    let y = 2.1;
    if (aspect < 0.8) {
      dist = 6.8;
      y = 2.6;
    } else if (aspect < 1.0) {
      dist = 6.0;
      y = 2.35;
    } else if (aspect < 1.25) {
      dist = 5.55;
      y = 2.2;
    }
    camera.position.set(0, y, dist);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

function PedestalAndDessert({ active }: { active: Active3DTreat }) {
  const spinRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!spinRef.current) return;
    spinRef.current.rotation.y = clock.getElapsedTime() * 0.22;
  });

  return (
    <group>
      {/* Rotating Warm Champagne Marble & Gold Tasting Pedestal */}
      <group position={[0, -1.06, 0]}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[1.95, 2.02, 0.16, 64]} />
          <meshStandardMaterial color="#EFE2D0" roughness={0.28} metalness={0.08} />
        </mesh>
        <mesh position={[0, 0.085, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.94, 0.028, 12, 64]} />
          <meshStandardMaterial color="#C99442" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.26, 0]} receiveShadow>
          <cylinderGeometry args={[1.05, 1.25, 0.42, 48]} />
          <meshStandardMaterial color="#DFCBB3" roughness={0.42} metalness={0.08} />
        </mesh>
      </group>

      {/* Active Dessert Model */}
      <Float speed={1.4} rotationIntensity={0.04} floatIntensity={0.14}>
        <group ref={spinRef} position={[0, -0.28, 0]}>
          {active === "heart-cake" && <HeartCakeModel showOrbitButterflies={false} />}
          {active === "brownies" && <BrownieStackModel />}
          {active === "jar-cake" && <JarCakeModel />}
          {active === "dream-cake" && <DreamCakeModel />}
        </group>
      </Float>
    </group>
  );
}

const FALLBACK_IMAGES: Record<Active3DTreat, string> = {
  "heart-cake": "/images/heart-cake.jpg",
  brownies: "/images/brownies.jpg",
  "jar-cake": "/images/jar-cake.jpg",
  "dream-cake": "/images/dream-cake.jpg",
};

export function TastingStage3D({ active }: { active: Active3DTreat }) {
  const [webglError, setWebglError] = useState(false);

  if (webglError) {
    return (
      <div className="flex h-full w-full items-center justify-center p-6">
        <img
          src={FALLBACK_IMAGES[active]}
          alt={active}
          className="h-full max-h-[380px] w-auto rounded-3xl object-cover border border-[#E2B978]/30 shadow-2xl"
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 2.1, 5.2], fov: 35 }}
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
          position={[4.5, 6.5, 4.5]}
          angle={0.44}
          penumbra={0.8}
          intensity={3.4}
          color="#FFD89C"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-4.5, 2.5, 2]} intensity={1.7} color="#E4A6A3" />
        <pointLight position={[0, 1.5, -4]} intensity={1.2} color="#E2B978" />

        <Environment resolution={256} frames={1}>
          <Lightformer
            form="ring"
            intensity={2.0}
            color="#FFE2AD"
            position={[0, 5, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={6}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#E8B0AD"
            position={[-5, 2, -2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[6, 3, 1]}
          />
        </Environment>

        <Suspense fallback={null}>
          <ResponsiveStageCamera />
          <PedestalAndDessert active={active} />
          <ContactShadows
            position={[0, -0.97, 0]}
            opacity={0.32}
            scale={4.8}
            blur={2.2}
            far={2.5}
            color="#5C3A28"
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI * 0.2}
          maxPolarAngle={Math.PI * 0.46}
          dampingFactor={0.07}
        />
      </Canvas>
    </div>
  );
}
