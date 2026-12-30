import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Creates a lush, symmetrical heart shape centered near origin */
function createHeartShape(scale = 1): THREE.Shape {
  const s = scale;
  const shape = new THREE.Shape();
  shape.moveTo(0, -1.05 * s);
  shape.bezierCurveTo(0.18 * s, -0.92 * s, 1.38 * s, -0.15 * s, 1.38 * s, 0.56 * s);
  shape.bezierCurveTo(1.38 * s, 1.15 * s, 0.78 * s, 1.48 * s, 0.25 * s, 1.14 * s);
  shape.bezierCurveTo(0.08 * s, 1.02 * s, 0.02 * s, 0.88 * s, 0, 0.76 * s);
  shape.bezierCurveTo(-0.02 * s, 0.88 * s, -0.08 * s, 1.02 * s, -0.25 * s, 1.14 * s);
  shape.bezierCurveTo(-0.78 * s, 1.48 * s, -1.38 * s, 1.15 * s, -1.38 * s, 0.56 * s);
  shape.bezierCurveTo(-1.38 * s, -0.15 * s, -0.18 * s, -0.92 * s, 0, -1.05 * s);
  return shape;
}

/** Sample evenly-spaced points along the heart curve for piping & pearls */
function getHeartRimPoints(scale: number, count: number): THREE.Vector2[] {
  const shape = createHeartShape(scale);
  return shape.getSpacedPoints(count).slice(0, count);
}

/** Delicate animated 3D butterfly inspired by Isa's Heart Celebration Cake */
function Butterfly({
  position,
  rotation = [0, 0, 0],
  wingColor = "#A75EB8",
  edgeColor = "#E2B978",
  scale = 1,
  phase = 0,
  orbitRadius = 0,
  orbitSpeed = 0.45,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  wingColor?: string;
  edgeColor?: string;
  scale?: number;
  phase?: number;
  orbitRadius?: number;
  orbitSpeed?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Mesh>(null);
  const rightWingRef = useRef<THREE.Mesh>(null);

  const wingGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.14, 0.24, 0.34, 0.28, 0.28, 0.08);
    s.bezierCurveTo(0.24, -0.02, 0.14, -0.03, 0.08, -0.04);
    s.bezierCurveTo(0.22, -0.1, 0.22, -0.26, 0.08, -0.22);
    s.bezierCurveTo(0.02, -0.18, 0, -0.08, 0, 0);
    return new THREE.ShapeGeometry(s, 14);
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const flap = Math.sin(t * 7.2 + phase) * 0.62 + 0.32;
    if (leftWingRef.current) leftWingRef.current.rotation.y = flap;
    if (rightWingRef.current) rightWingRef.current.rotation.y = -flap;

    if (groupRef.current) {
      if (orbitRadius > 0) {
        const angle = t * orbitSpeed + phase;
        groupRef.current.position.x = position[0] + Math.cos(angle) * orbitRadius;
        groupRef.current.position.z = position[2] + Math.sin(angle) * orbitRadius;
        groupRef.current.position.y = position[1] + Math.sin(t * 2.1 + phase) * 0.09;
        groupRef.current.rotation.y = -angle + Math.PI * 0.5;
      } else {
        groupRef.current.position.y = position[1] + Math.sin(t * 1.8 + phase) * 0.015;
      }
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Body */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.02, 0.18, 4, 8]} />
        <meshStandardMaterial color={edgeColor} metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Left wing */}
      <mesh ref={leftWingRef} geometry={wingGeo} rotation={[Math.PI / 2.2, 0, 0]}>
        <meshStandardMaterial
          color={wingColor}
          emissive={wingColor}
          emissiveIntensity={0.22}
          roughness={0.32}
          metalness={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Right wing */}
      <mesh ref={rightWingRef} geometry={wingGeo} scale={[-1, 1, 1]} rotation={[Math.PI / 2.2, 0, 0]}>
        <meshStandardMaterial
          color={wingColor}
          emissive={wingColor}
          emissiveIntensity={0.22}
          roughness={0.32}
          metalness={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/** 1. SIGNATURE HEART CELEBRATION CAKE — directly inspired by Isa's real IG photo */
export function HeartCakeModel({ showOrbitButterflies = true }: { showOrbitButterflies?: boolean }) {
  const { cakeGeo, centerOffset } = useMemo(() => {
    const shape = createHeartShape(1.0);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.72,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.055,
      bevelSegments: 5,
      curveSegments: 36,
    });
    geo.rotateX(-Math.PI / 2);
    geo.computeBoundingBox();
    const offset = new THREE.Vector3();
    geo.boundingBox?.getCenter(offset);
    geo.translate(-offset.x, -offset.y, -offset.z);
    return { cakeGeo: geo, centerOffset: offset };
  }, []);

  const topGlossGeo = useMemo(() => {
    const shape = createHeartShape(0.95);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.03,
      bevelSegments: 3,
      curveSegments: 32,
    });
    geo.rotateX(-Math.PI / 2);
    geo.center();
    return geo;
  }, []);

  const rimPoints = useMemo(() => getHeartRimPoints(0.94, 40), []);

  const truffles = useMemo(
    () => [
      { pos: [-0.62, 0.56, -0.32] as [number, number, number], r: 0.14 },
      { pos: [0.58, 0.56, -0.28] as [number, number, number], r: 0.13 },
      { pos: [-0.15, 0.57, 0.44] as [number, number, number], r: 0.125 },
      { pos: [0.34, 0.56, 0.28] as [number, number, number], r: 0.135 },
      { pos: [-0.46, 0.55, 0.18] as [number, number, number], r: 0.11 },
      { pos: [0.82, 0.54, -0.62] as [number, number, number], r: 0.105 },
    ],
    []
  );

  const goldPearls = useMemo(
    () => [
      { pos: [-0.74, 0.57, -0.58] as [number, number, number], r: 0.09 },
      { pos: [0.76, 0.57, -0.18] as [number, number, number], r: 0.085 },
      { pos: [0.02, 0.56, 0.62] as [number, number, number], r: 0.075 },
      { pos: [-0.36, 0.55, -0.66] as [number, number, number], r: 0.068 },
      { pos: [0.48, 0.55, -0.78] as [number, number, number], r: 0.06 },
      { pos: [-0.88, 0.54, -0.22] as [number, number, number], r: 0.055 },
      { pos: [0.22, 0.55, 0.06] as [number, number, number], r: 0.048 },
      { pos: [-0.22, 0.56, -0.08] as [number, number, number], r: 0.045 },
    ],
    []
  );

  const wafers = useMemo(
    () => [
      { pos: [-0.45, 0.63, -0.45] as [number, number, number], rot: [0.55, 0.4, 0.45] as [number, number, number] },
      { pos: [0.42, 0.63, -0.52] as [number, number, number], rot: [-0.35, -0.6, -0.5] as [number, number, number] },
      { pos: [0.16, 0.62, 0.48] as [number, number, number], rot: [0.48, -0.35, 0.7] as [number, number, number] },
      { pos: [-0.58, 0.61, 0.04] as [number, number, number], rot: [-0.4, 0.8, 0.3] as [number, number, number] },
    ],
    []
  );

  return (
    <group position={[0, -0.08, 0]}>
      {/* Brushed Metallic Gold Square Cake Board (matches actual IG photo!) */}
      <mesh position={[0, -0.49, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.15, 0.075, 3.0]} />
        <meshStandardMaterial color="#D9AE62" metalness={0.86} roughness={0.26} />
      </mesh>
      {/* Subtle bevel trim under board */}
      <mesh position={[0, -0.55, 0]} receiveShadow>
        <boxGeometry args={[2.95, 0.04, 2.8]} />
        <meshStandardMaterial color="#8B6329" metalness={0.75} roughness={0.42} />
      </mesh>

      {/* Main Dark Chocolate Heart Sponge & Ganache Body */}
      <mesh geometry={cakeGeo} position={[0, -0.02, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#2E170F" roughness={0.44} metalness={0.08} />
      </mesh>

      {/* Glossy Ganache Mirror Top Layer */}
      <mesh geometry={topGlossGeo} position={[0, 0.42, 0]} receiveShadow>
        <meshPhysicalMaterial
          color="#1D0D08"
          roughness={0.14}
          metalness={0.06}
          clearcoat={0.95}
          clearcoatRoughness={0.12}
        />
      </mesh>

      {/* Piped Ganache & Blush Cream Rosettes around the Heart Rim */}
      {rimPoints.map((pt, idx) => {
        const isGoldAccent = idx % 5 === 0;
        const isBlush = idx % 4 === 2;
        return (
          <mesh
            key={idx}
            position={[pt.x - centerOffset.x, 0.455, -pt.y - centerOffset.z]}
            castShadow
            scale={[1, 0.72, 1]}
          >
            <sphereGeometry args={[isGoldAccent ? 0.092 : 0.085, 14, 12]} />
            <meshStandardMaterial
              color={isGoldAccent ? "#4A2719" : isBlush ? "#D99A96" : "#3B1E14"}
              roughness={isBlush ? 0.55 : 0.35}
              metalness={0.08}
            />
          </mesh>
        );
      })}

      {/* Sculpted Golden Disc Topper ("Happy Birthday" style centerpiece) */}
      <group position={[0, 0.56, -0.14]}>
        <mesh castShadow receiveShadow rotation={[0.04, 0, -0.02]}>
          <cylinderGeometry args={[0.36, 0.36, 0.025, 42]} />
          <meshStandardMaterial color="#E6BE73" metalness={0.94} roughness={0.16} />
        </mesh>
        {/* Inner engraved ring detail */}
        <mesh rotation={[Math.PI / 2 + 0.04, 0, -0.02]} position={[0, 0.015, 0]}>
          <ringGeometry args={[0.29, 0.315, 42]} />
          <meshStandardMaterial color="#A97932" metalness={0.85} roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Chocolate Truffles */}
      {truffles.map((t, i) => (
        <mesh key={i} position={t.pos} castShadow>
          <sphereGeometry args={[t.r, 20, 18]} />
          <meshStandardMaterial color="#4B2819" roughness={0.48} metalness={0.05} />
        </mesh>
      ))}

      {/* Metallic Gold Sugar Pearls */}
      {goldPearls.map((p, i) => (
        <mesh key={i} position={p.pos} castShadow>
          <sphereGeometry args={[p.r, 22, 20]} />
          <meshStandardMaterial color="#F2CC82" metalness={0.96} roughness={0.14} />
        </mesh>
      ))}

      {/* Wafer Chocolate Rolls */}
      {wafers.map((w, i) => (
        <mesh key={i} position={w.pos} rotation={w.rot} castShadow>
          <cylinderGeometry args={[0.068, 0.068, 0.44, 18]} />
          <meshStandardMaterial color="#653723" roughness={0.55} metalness={0.05} />
        </mesh>
      ))}

      {/* Resting Edible Butterflies (purple & amber-gold echoing Isa's photo) */}
      <Butterfly
        position={[0.72, 0.62, -0.56]}
        rotation={[0.25, -0.7, 0.2]}
        wingColor="#B35DC4"
        scale={0.78}
        phase={0.3}
      />
      <Butterfly
        position={[-0.78, 0.62, -0.05]}
        rotation={[0.3, 0.9, -0.2]}
        wingColor="#EB8A3E"
        scale={0.85}
        phase={1.8}
      />
      <Butterfly
        position={[0.32, 0.61, 0.56]}
        rotation={[0.15, -2.1, 0.15]}
        wingColor="#E4A6A3"
        scale={0.68}
        phase={3.1}
      />

      {/* Orbiting delicate butterflies in hero scene */}
      {showOrbitButterflies && (
        <>
          <Butterfly
            position={[0, 1.38, 0]}
            wingColor="#E2B978"
            scale={0.82}
            phase={0.4}
            orbitRadius={1.65}
            orbitSpeed={0.36}
          />
          <Butterfly
            position={[0, 1.05, 0]}
            wingColor="#E4A6A3"
            scale={0.68}
            phase={3.5}
            orbitRadius={1.92}
            orbitSpeed={-0.28}
          />
        </>
      )}
    </group>
  );
}

/** 2. FUDGE BROWNIE STACK — Pure & Homemade signature bake */
export function BrownieStackModel() {
  const drizzleCurve = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      pts.push(
        new THREE.Vector3(
          (t - 0.5) * 1.45,
          0.56 + Math.sin(t * Math.PI * 5) * 0.025,
          Math.cos(t * Math.PI * 3) * 0.28
        )
      );
    }
    return new THREE.CatmullRomCurve3(pts);
  }, []);

  const walnuts = useMemo(
    () => [
      [-0.38, 0.56, 0.22],
      [0.34, 0.56, -0.26],
      [-0.1, 0.56, -0.35],
      [0.42, 0.56, 0.28],
      [-0.45, 0.16, 0.42],
      [0.52, -0.24, 0.36],
    ],
    []
  );

  return (
    <group position={[0, -0.15, 0]}>
      {/* Dark Ceramic Dessert Plate with Gold Rim */}
      <mesh position={[0, -0.56, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.65, 1.38, 0.12, 48]} />
        <meshStandardMaterial color="#23140E" roughness={0.34} metalness={0.18} />
      </mesh>
      <mesh position={[0, -0.495, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.63, 0.022, 12, 64]} />
        <meshStandardMaterial color="#E2B978" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Bottom Brownie Layer */}
      <mesh position={[-0.08, -0.3, 0.06]} rotation={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.38, 1.55]} />
        <meshStandardMaterial color="#2A140C" roughness={0.78} metalness={0.04} />
      </mesh>
      {/* Middle Brownie Layer */}
      <mesh position={[0.08, 0.08, -0.05]} rotation={[0, -0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.48, 0.36, 1.48]} />
        <meshStandardMaterial color="#34190F" roughness={0.72} metalness={0.05} />
      </mesh>
      {/* Top Crinkle-Top Brownie */}
      <mesh position={[-0.02, 0.42, 0.02]} rotation={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.38, 0.28, 1.38]} />
        <meshStandardMaterial color="#25110A" roughness={0.62} metalness={0.08} />
      </mesh>
      {/* Subtle glossy baked crust sheen */}
      <mesh position={[-0.02, 0.562, 0.02]} rotation={[0, 0.08, 0]}>
        <boxGeometry args={[1.34, 0.015, 1.34]} />
        <meshPhysicalMaterial
          color="#3A1D12"
          roughness={0.28}
          clearcoat={0.7}
          clearcoatRoughness={0.22}
        />
      </mesh>

      {/* Glossy Chocolate Drizzle Ribbon */}
      <mesh castShadow>
        <tubeGeometry args={[drizzleCurve, 48, 0.036, 10, false]} />
        <meshPhysicalMaterial color="#180A05" roughness={0.12} clearcoat={1} />
      </mesh>

      {/* Roasted Walnut Chunks */}
      {walnuts.map((pos, i) => (
        <mesh
          key={i}
          position={pos as [number, number, number]}
          rotation={[i * 0.6, i * 1.1, 0.2]}
          scale={[1.2, 0.72, 0.9]}
          castShadow
        >
          <dodecahedronGeometry args={[0.095, 1]} />
          <meshStandardMaterial color="#A97C50" roughness={0.72} />
        </mesh>
      ))}
    </group>
  );
}

/** 3. LAYERED CHOCOLATE JAR CAKE — Glass cylinder showing sponge & cream layers */
export function JarCakeModel() {
  const curls = useMemo(
    () => [
      [-0.22, 0.88, 0.14, 0.4],
      [0.24, 0.89, -0.18, -0.6],
      [0.05, 0.9, 0.28, 1.1],
      [-0.18, 0.89, -0.24, 0.9],
      [0.28, 0.87, 0.18, -0.3],
    ],
    []
  );

  return (
    <group position={[0, -0.22, 0]}>
      {/* Gold coaster base */}
      <mesh position={[0, -0.82, 0]} receiveShadow>
        <cylinderGeometry args={[1.18, 1.24, 0.08, 48]} />
        <meshStandardMaterial color="#D6AC60" metalness={0.86} roughness={0.25} />
      </mesh>

      {/* Alternating sponge, cream & ganache layers */}
      <mesh position={[0, -0.58, 0]} castShadow>
        <cylinderGeometry args={[0.78, 0.74, 0.36, 40]} />
        <meshStandardMaterial color="#2C150C" roughness={0.82} />
      </mesh>
      <mesh position={[0, -0.26, 0]} castShadow>
        <cylinderGeometry args={[0.79, 0.78, 0.28, 40]} />
        <meshStandardMaterial color="#F2E4D1" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.04, 0]} castShadow>
        <cylinderGeometry args={[0.79, 0.79, 0.32, 40]} />
        <meshStandardMaterial color="#2D160D" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.34, 0]} castShadow>
        <cylinderGeometry args={[0.79, 0.79, 0.28, 40]} />
        <meshStandardMaterial color="#EFE0CB" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.62, 0]} castShadow>
        <cylinderGeometry args={[0.79, 0.79, 0.28, 40]} />
        <meshPhysicalMaterial color="#1E0E08" roughness={0.18} clearcoat={0.9} />
      </mesh>
      {/* Cream rosette crown */}
      <mesh position={[0, 0.79, 0]}>
        <cylinderGeometry args={[0.74, 0.78, 0.08, 36]} />
        <meshStandardMaterial color="#F6ECE0" roughness={0.6} />
      </mesh>

      {/* Shaved Chocolate Curls on top */}
      {curls.map(([x, y, z, r], idx) => (
        <mesh key={idx} position={[x, y, z]} rotation={[0.45, r, 0.35]} castShadow>
          <torusGeometry args={[0.14, 0.042, 8, 18, Math.PI * 1.15]} />
          <meshStandardMaterial color="#3A1C11" roughness={0.35} />
        </mesh>
      ))}

      {/* Clear Glass Jar Shell */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.85, 0.81, 1.72, 48, 1, true]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.28}
          roughness={0.08}
          metalness={0.1}
          transmission={0.72}
          thickness={0.12}
          clearcoat={1}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Jar glass lip rim */}
      <mesh position={[0, 0.92, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.85, 0.036, 12, 48]} />
        <meshPhysicalMaterial color="#F8F4EE" transparent opacity={0.55} roughness={0.1} clearcoat={1} />
      </mesh>
      {/* Blush ribbon tied gently around jar neck */}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.865, 0.865, 0.12, 48, 1, true]} />
        <meshStandardMaterial color="#E4A6A3" roughness={0.45} side={THREE.DoubleSide} />
      </mesh>

      {/* Wooden / Gold Tasting Spoon resting beside jar */}
      <group position={[0.92, -0.05, 0.35]} rotation={[0.12, -0.4, -0.28]}>
        <mesh castShadow>
          <boxGeometry args={[0.08, 1.55, 0.025]} />
          <meshStandardMaterial color="#CFA163" roughness={0.45} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.82, 0]} scale={[1.15, 1.65, 0.45]} castShadow>
          <sphereGeometry args={[0.11, 16, 12]} />
          <meshStandardMaterial color="#CFA163" roughness={0.42} metalness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

/** 4. DREAM CAKE TIN — Signature round tin with cracked chocolate top shell */
export function DreamCakeModel() {
  return (
    <group position={[0, -0.15, 0]}>
      {/* Keepsake Round Matte Cocoa-Copper Tin */}
      <mesh position={[0, -0.08, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.28, 1.18, 0.92, 56]} />
        <meshStandardMaterial color="#593122" metalness={0.55} roughness={0.32} />
      </mesh>
      {/* Gold decorative band wrapping tin */}
      <mesh position={[0, -0.18, 0]}>
        <cylinderGeometry args={[1.265, 1.24, 0.11, 56, 1, true]} />
        <meshStandardMaterial color="#E2B978" metalness={0.94} roughness={0.18} side={THREE.DoubleSide} />
      </mesh>
      {/* Rolled Gold Lip */}
      <mesh position={[0, 0.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.28, 0.04, 14, 56]} />
        <meshStandardMaterial color="#E2B978" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Velvety Chocolate Mousse Layer visible beneath snap top */}
      <mesh position={[0, 0.38, 0]} receiveShadow>
        <cylinderGeometry args={[1.23, 1.23, 0.06, 48]} />
        <meshStandardMaterial color="#3A1C12" roughness={0.78} />
      </mesh>

      {/* Tempered Chocolate Snap Shell Shards (signature dream cake crack!) */}
      {[
        { pos: [-0.28, 0.43, -0.18], rot: [0.06, 0.4, -0.08], r: 0.72, theta: Math.PI * 1.1 },
        { pos: [0.34, 0.45, 0.24], rot: [-0.14, 2.2, 0.12], r: 0.68, theta: Math.PI * 0.95 },
        { pos: [-0.12, 0.49, 0.42], rot: [0.24, -0.5, 0.18], r: 0.42, theta: Math.PI * 1.3 },
      ].map((shard, idx) => (
        <mesh
          key={idx}
          position={shard.pos as [number, number, number]}
          rotation={shard.rot as [number, number, number]}
          castShadow
        >
          <cylinderGeometry args={[shard.r, shard.r * 1.03, 0.045, 16, 1, false, 0, shard.theta]} />
          <meshPhysicalMaterial
            color="#200E07"
            roughness={0.22}
            clearcoat={0.85}
            clearcoatRoughness={0.2}
          />
        </mesh>
      ))}

      {/* Sculptural Gold-Dusted Chocolate Curl Crown */}
      <mesh position={[0, 0.6, 0]} rotation={[0.45, 0.8, 0.2]} castShadow>
        <torusKnotGeometry args={[0.18, 0.045, 48, 12, 2, 3]} />
        <meshStandardMaterial color="#C99A4E" metalness={0.88} roughness={0.24} />
      </mesh>

      {/* Gold sugar pearls */}
      {[
        [0.52, 0.44, -0.45],
        [-0.64, 0.43, 0.28],
        [0.24, 0.43, -0.68],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} castShadow>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#F2CC82" metalness={0.96} roughness={0.14} />
        </mesh>
      ))}
    </group>
  );
}
