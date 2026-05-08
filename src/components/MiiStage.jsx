import React, { memo, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Text } from '@react-three/drei';
import { AdditiveBlending, FrontSide, MathUtils } from 'three';

function dampTuple(current, target, delta, speed) {
  current.x = MathUtils.damp(current.x, target[0], speed, delta);
  current.y = MathUtils.damp(current.y, target[1], speed, delta);
  current.z = MathUtils.damp(current.z, target[2], speed, delta);
}

function dampNode(node, target, delta, speed = 8) {
  if (!node) return;
  if (target.position) dampTuple(node.position, target.position, delta, speed);
  if (target.rotation) dampTuple(node.rotation, target.rotation, delta, speed);
  if (target.scale) dampTuple(node.scale, target.scale, delta, speed);
}

function MonitorLogs({ lines }) {
  const entries = useMemo(() => lines.slice(0, 10), [lines]);
  const colorFor = (line) => {
    if (line.includes('ALERT')) return '#ff4f5e';
    if (line.includes('WARN')) return '#c8a66a';
    if (line.includes('OK')) return '#8fbf7f';
    if (line.includes('TRACE')) return '#7f9fce';
    return '#bfffd0';
  };

  return (
    <group position={[0, 0, 0.082]}>
      {entries.map((line, index) => (
        <group key={`${line}-${index}`} position={[0, 0.27 - index * 0.058, 0]}>
          <mesh position={[-0.55, 0, 0.002]}>
            <boxGeometry args={[0.018, 0.018, 0.004]} />
            <meshBasicMaterial color={colorFor(line)} transparent opacity={0.85} depthWrite={false} />
          </mesh>
          <Text
            position={[-0.52, 0, 0.004]}
            anchorX="left"
            anchorY="middle"
            color={colorFor(line)}
            fontSize={0.022}
            maxWidth={1.02}
            textAlign="left"
            toneMapped={false}
            material-depthTest
            material-side={FrontSide}
          >
            {line}
          </Text>
        </group>
      ))}
      <mesh position={[0, -0.325, 0.002]}>
        <boxGeometry args={[1.08, 0.014, 0.004]} />
        <meshBasicMaterial color="#8fbf7f" transparent opacity={0.18} depthWrite={false} />
      </mesh>
    </group>
  );
}

function MonitorScreen({ position, rotation = [0, 0, 0], lines }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[1.42, 0.86, 0.08]} />
        <meshStandardMaterial color="#020504" emissive="#8fbf7f" emissiveIntensity={0.9} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0, 0.045]}>
        <boxGeometry args={[1.27, 0.72, 0.012]} />
        <meshBasicMaterial color="#07100d" />
      </mesh>
      <mesh position={[0, 0.31, 0.092]}>
        <boxGeometry args={[1.18, 0.055, 0.004]} />
        <meshBasicMaterial color="#8fbf7f" transparent opacity={0.16} depthWrite={false} />
      </mesh>
      {Array.from({ length: 9 }).map((_, index) => {
        const y = -0.28 + index * 0.07;
        return (
        <mesh key={y} position={[0, y, 0.088]}>
          <boxGeometry args={[1.19, 0.006, 0.004]} />
          <meshBasicMaterial color="#8fbf7f" transparent opacity={0.16} depthWrite={false} />
        </mesh>
        );
      })}
      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[1.18, 0.64]} />
        <meshBasicMaterial color="#8fbf7f" transparent opacity={0.055} depthWrite={false} blending={AdditiveBlending} />
      </mesh>
      <mesh position={[0.42, 0, 0.096]}>
        <boxGeometry args={[0.008, 0.58, 0.004]} />
        <meshBasicMaterial color="#7f9fce" transparent opacity={0.18} depthWrite={false} />
      </mesh>
      {[-0.36, -0.2, -0.04, 0.12, 0.28].map((x, index) => (
        <mesh key={x} position={[0.52 + index * 0.025, -0.22 + index * 0.08, 0.098]}>
          <boxGeometry args={[0.018, 0.055 + index * 0.025, 0.004]} />
          <meshBasicMaterial color={index % 2 ? '#7f9fce' : '#8fbf7f'} transparent opacity={0.36} depthWrite={false} />
        </mesh>
      ))}
      {[-0.52, -0.26, 0, 0.26, 0.52].map((x, index) => (
        <mesh key={`tab-${x}`} position={[x, -0.32, 0.098]}>
          <boxGeometry args={[0.16, 0.012, 0.004]} />
          <meshBasicMaterial color={index === 2 ? '#c8a66a' : '#8fbf7f'} transparent opacity={0.24} depthWrite={false} />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.14]}>
        <planeGeometry args={[1.74, 1.06]} />
        <meshBasicMaterial color="#8fbf7f" transparent opacity={0.035} depthWrite={false} blending={AdditiveBlending} />
      </mesh>
      <mesh position={[0, -0.56, 0]} castShadow>
        <boxGeometry args={[0.16, 0.34, 0.11]} />
        <meshStandardMaterial color="#1c2730" roughness={0.72} />
      </mesh>
      <mesh position={[0, -0.74, 0]} castShadow>
        <boxGeometry args={[0.78, 0.08, 0.3]} />
        <meshStandardMaterial color="#1c2730" roughness={0.72} />
      </mesh>
      <mesh position={[0.55, 0.31, 0.1]}>
        <sphereGeometry args={[0.018, 10, 10]} />
        <meshBasicMaterial color="#8fbf7f" />
      </mesh>
      <MonitorLogs lines={lines} />
    </group>
  );
}

function StaticCoffeeStation() {
  return (
    <group position={[1.46, 0.23, 0.5]} rotation={[0, -0.18, 0]}>
      <mesh position={[0, -0.105, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <cylinderGeometry args={[0.19, 0.19, 0.016, 40]} />
        <meshStandardMaterial color="#071109" emissive="#003d10" emissiveIntensity={0.16} roughness={0.74} />
      </mesh>
      <mesh castShadow>
        <cylinderGeometry args={[0.1, 0.095, 0.2, 28]} />
        <meshStandardMaterial color="#bac5bc" roughness={0.46} />
      </mesh>
      <mesh position={[0.12, 0.01, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.058, 0.012, 8, 18]} />
        <meshStandardMaterial color="#bac5bc" roughness={0.46} />
      </mesh>
      <mesh position={[0, 0.105, 0]}>
        <cylinderGeometry args={[0.082, 0.082, 0.01, 28]} />
        <meshStandardMaterial color="#2b180d" roughness={0.55} />
      </mesh>
      <mesh position={[-0.18, -0.05, 0.06]} rotation={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[0.22, 0.018, 0.045]} />
        <meshStandardMaterial color="#c8a66a" emissive="#4a2b00" emissiveIntensity={0.18} roughness={0.48} />
      </mesh>
    </group>
  );
}

function Keyboard({ action }) {
  const keys = useRef([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const fast = action === 'fast' || action === 'file';
    const rate = fast ? 28 : 9;

    keys.current.forEach((key, index) => {
      if (!key) return;
      key.position.y = 0.055 + Math.max(0, Math.sin(t * rate + index * 0.9)) * 0.012;
    });
  });

  return (
    <group position={[0, 0.14, 0.17]} rotation={[-0.08, 0, 0]}>
      <mesh castShadow>
        <boxGeometry args={[1.24, 0.08, 0.42]} />
        <meshStandardMaterial color="#050808" emissive="#003d10" emissiveIntensity={0.08} roughness={0.68} />
      </mesh>
      {Array.from({ length: 30 }).map((_, index) => {
        const col = index % 10;
        const row = Math.floor(index / 10);
        return (
          <mesh
            key={index}
            ref={(node) => {
              keys.current[index] = node;
            }}
            position={[-0.54 + col * 0.12, 0.055, -0.13 + row * 0.12]}
          >
            <boxGeometry args={[0.072, 0.018, 0.05]} />
            <meshStandardMaterial color="#101820" emissive="#8fbf7f" emissiveIntensity={0.06} roughness={0.58} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.06, 0.2]}>
        <boxGeometry args={[0.56, 0.018, 0.052]} />
        <meshStandardMaterial color="#101820" emissive="#7f9fce" emissiveIntensity={0.045} roughness={0.58} />
      </mesh>
      {[-0.55, -0.49, 0.49, 0.55].map((x) => (
        <mesh key={x} position={[x, 0.071, 0.2]}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshBasicMaterial color={x < 0 ? '#8fbf7f' : '#7f9fce'} transparent opacity={0.85} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function MousePad() {
  return (
    <group position={[1.02, 0.15, 0.18]} rotation={[-0.08, 0, 0]}>
      <mesh receiveShadow>
        <boxGeometry args={[0.48, 0.025, 0.34]} />
        <meshStandardMaterial color="#050808" roughness={0.82} />
      </mesh>
      <mesh position={[0.06, 0.04, 0.02]} castShadow>
        <sphereGeometry args={[0.09, 20, 12]} />
        <meshStandardMaterial color="#111820" emissive="#003d10" emissiveIntensity={0.12} roughness={0.5} />
      </mesh>
    </group>
  );
}

function DeskLamp() {
  return (
    <group position={[-1.9, 0.22, 0.46]}>
      <mesh position={[0, -0.07, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.17, 0.17, 0.03, 32]} />
        <meshStandardMaterial color="#151f29" roughness={0.68} />
      </mesh>
      <mesh position={[0.05, 0.2, -0.05]} rotation={[0.42, 0, -0.28]} castShadow>
        <capsuleGeometry args={[0.025, 0.52, 8, 12]} />
        <meshStandardMaterial color="#263541" roughness={0.58} />
      </mesh>
      <mesh position={[0.24, 0.44, -0.18]} rotation={[0.35, 0.18, -0.18]} castShadow>
        <coneGeometry args={[0.16, 0.22, 24]} />
        <meshStandardMaterial color="#0d141b" emissive="#7f9fce" emissiveIntensity={0.12} roughness={0.54} />
      </mesh>
      <pointLight position={[0.28, 0.33, -0.06]} color="#d9faff" intensity={0.45} distance={1.35} />
      <mesh position={[0.32, 0.23, -0.02]} rotation={[-Math.PI / 2, 0, 0.08]}>
        <coneGeometry args={[0.32, 0.72, 32, 1, true]} />
        <meshBasicMaterial color="#7f9fce" transparent opacity={0.045} depthWrite={false} blending={AdditiveBlending} />
      </mesh>
    </group>
  );
}

function HeadsetStand() {
  return (
    <group position={[-1.26, 0.2, 0.42]}>
      <mesh position={[0, -0.07, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.02, 24]} />
        <meshStandardMaterial color="#111820" roughness={0.74} />
      </mesh>
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.34, 12]} />
        <meshStandardMaterial color="#202b35" roughness={0.64} />
      </mesh>
      <mesh position={[0, 0.31, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.16, 0.014, 10, 32, Math.PI]} />
        <meshStandardMaterial color="#050808" roughness={0.62} />
      </mesh>
      {[-0.13, 0.13].map((x) => (
        <mesh key={x} position={[x, 0.19, 0.02]} castShadow>
          <boxGeometry args={[0.055, 0.13, 0.08]} />
          <meshStandardMaterial color="#101820" emissive="#003d10" emissiveIntensity={0.08} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function AccessBadge() {
  return (
    <group position={[0.78, 0.19, 0.52]} rotation={[-0.08, -0.22, 0.04]}>
      <mesh castShadow>
        <boxGeometry args={[0.28, 0.018, 0.18]} />
        <meshStandardMaterial color="#101820" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.012, 0.02]}>
        <boxGeometry args={[0.22, 0.006, 0.035]} />
        <meshBasicMaterial color="#8fbf7f" transparent opacity={0.58} depthWrite={false} />
      </mesh>
      <mesh position={[-0.09, 0.014, -0.045]}>
        <boxGeometry args={[0.045, 0.006, 0.045]} />
        <meshBasicMaterial color="#7f9fce" transparent opacity={0.5} depthWrite={false} />
      </mesh>
    </group>
  );
}

function StickyNotes() {
  return (
    <group position={[-0.92, 0.18, 0.5]} rotation={[-0.08, 0.2, 0]}>
      {[
        ['#c8a66a', -0.11, 0.02],
        ['#7f9fce', 0.03, -0.015],
        ['#8fbf7f', 0.16, 0.015]
      ].map(([color, x, z], index) => (
        <mesh key={color} position={[x, 0.006 + index * 0.004, z]} castShadow>
          <boxGeometry args={[0.13, 0.01, 0.11]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.04} roughness={0.82} />
        </mesh>
      ))}
    </group>
  );
}

function StatusTower() {
  return (
    <group position={[-1.88, -0.24, -0.18]}>
      <mesh castShadow>
        <boxGeometry args={[0.28, 0.52, 0.34]} />
        <meshStandardMaterial color="#080d12" roughness={0.7} />
      </mesh>
      {['#8fbf7f', '#7f9fce', '#c8a66a'].map((color, index) => (
        <mesh key={color} position={[0, 0.16 - index * 0.14, 0.18]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
    </group>
  );
}

function CableBundle() {
  return (
    <group>
      {[-0.42, -0.18, 0.16, 0.42].map((x, index) => (
        <mesh
          key={x}
          position={[x, -0.47, -0.16 + index * 0.045]}
          rotation={[Math.PI / 2, 0, 0.08 * index - 0.12]}
          castShadow
        >
          <capsuleGeometry args={[0.012, 0.92, 5, 8]} />
          <meshStandardMaterial color={index % 2 ? '#101820' : '#050607'} roughness={0.88} />
        </mesh>
      ))}
    </group>
  );
}

function FootRest() {
  return (
    <group position={[0, -1.22, 0.18]} rotation={[-0.22, 0, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.0, 0.08, 0.28]} />
        <meshStandardMaterial color="#111923" roughness={0.76} />
      </mesh>
      <mesh position={[0, 0.055, 0.13]}>
        <boxGeometry args={[0.9, 0.01, 0.018]} />
        <meshBasicMaterial color="#8fbf7f" transparent opacity={0.12} depthWrite={false} />
      </mesh>
    </group>
  );
}

function SideServerRack() {
  return (
    <group position={[-2.28, -0.72, -0.12]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.42, 1.02, 0.52]} />
        <meshStandardMaterial color="#080d12" roughness={0.78} />
      </mesh>
      {[-0.3, -0.1, 0.1, 0.3].map((y, index) => (
        <mesh key={y} position={[0, y, 0.27]}>
          <boxGeometry args={[0.34, 0.08, 0.012]} />
          <meshBasicMaterial color={index === 1 ? '#7f9fce' : '#8fbf7f'} transparent opacity={0.18} />
        </mesh>
      ))}
      {[0.14, -0.02, -0.18].map((y) => (
        <mesh key={y} position={[0.16, y, 0.29]}>
          <sphereGeometry args={[0.018, 10, 10]} />
          <meshBasicMaterial color="#8fbf7f" />
        </mesh>
      ))}
    </group>
  );
}

function AmbientParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 28 }).map((_, index) => ({
        x: -2.2 + (index % 7) * 0.72,
        y: -0.22 + (index % 4) * 0.22,
        z: -1.08 + Math.floor(index / 7) * 0.34,
        scale: 0.008 + (index % 3) * 0.004
      })),
    []
  );

  return (
    <group>
      {particles.map((particle, index) => (
        <mesh key={index} position={[particle.x, particle.y, particle.z]}>
          <sphereGeometry args={[particle.scale, 6, 6]} />
          <meshBasicMaterial color="#8fbf7f" transparent opacity={0.24} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function CeilingStrip() {
  return (
    <group position={[0, 1.38, -0.38]}>
      <mesh>
        <boxGeometry args={[2.8, 0.025, 0.04]} />
        <meshBasicMaterial color="#8fbf7f" transparent opacity={0.18} depthWrite={false} />
      </mesh>
      <mesh position={[0, -0.035, 0]}>
        <planeGeometry args={[3.0, 0.3]} />
        <meshBasicMaterial color="#8fbf7f" transparent opacity={0.035} depthWrite={false} blending={AdditiveBlending} />
      </mesh>
    </group>
  );
}

function WallDisplays() {
  return (
    <group>
      <mesh position={[-1.48, 0.78, -1.27]}>
        <boxGeometry args={[0.82, 0.42, 0.014]} />
        <meshStandardMaterial color="#06100a" emissive="#003d10" emissiveIntensity={0.25} roughness={0.7} />
      </mesh>
      {[-1.78, -1.63, -1.48, -1.33].map((x, index) => (
        <mesh key={x} position={[x, 0.89 - index * 0.018, -1.247]}>
          <boxGeometry args={[0.1, 0.012, 0.004]} />
          <meshBasicMaterial color={index === 1 ? '#7f9fce' : '#8fbf7f'} transparent opacity={0.52} />
        </mesh>
      ))}
      {[-1.72, -1.52, -1.32].map((x, index) => (
        <mesh key={x} position={[x, 0.71 + index * 0.05, -1.247]}>
          <sphereGeometry args={[0.026, 10, 10]} />
          <meshBasicMaterial color={index === 1 ? '#c8a66a' : '#8fbf7f'} />
        </mesh>
      ))}
      <mesh position={[1.48, 0.78, -1.27]}>
        <boxGeometry args={[0.86, 0.42, 0.014]} />
        <meshStandardMaterial color="#06100a" emissive="#003d10" emissiveIntensity={0.2} roughness={0.7} />
      </mesh>
      {Array.from({ length: 5 }).map((_, index) => (
        <mesh key={index} position={[1.15 + index * 0.12, 0.86 - index * 0.025, -1.247]}>
          <boxGeometry args={[0.07, 0.012 + index * 0.008, 0.004]} />
          <meshBasicMaterial color={index % 2 ? '#8fbf7f' : '#7f9fce'} transparent opacity={0.5} />
        </mesh>
      ))}
      {[-0.13, 0, 0.13].map((y, index) => (
        <mesh key={y} position={[1.36 + index * 0.09, 0.71 + y, -1.247]}>
          <ringGeometry args={[0.025, 0.034, 18]} />
          <meshBasicMaterial color={index === 1 ? '#c8a66a' : '#8fbf7f'} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function SecurityCamera() {
  return (
    <group position={[2.22, 1.18, -1.22]} rotation={[0, -0.42, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.28, 0.16, 0.16]} />
        <meshStandardMaterial color="#141d25" roughness={0.62} />
      </mesh>
      <mesh position={[-0.16, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.12, 16]} />
        <meshStandardMaterial color="#070b0f" roughness={0.55} />
      </mesh>
      <mesh position={[-0.23, 0, 0]}>
        <sphereGeometry args={[0.028, 12, 12]} />
        <meshBasicMaterial color="#8fbf7f" />
      </mesh>
    </group>
  );
}

function BackShelf() {
  return (
    <group position={[0, 0.03, -1.18]}>
      <mesh position={[0, -0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.07, 0.24]} />
        <meshStandardMaterial color="#101820" roughness={0.76} />
      </mesh>
      {[-1.2, -0.55, 0.18, 0.92].map((x, index) => (
        <mesh key={x} position={[x, 0.03, 0.08]} castShadow>
          <boxGeometry args={[0.26, 0.18 + index * 0.035, 0.14]} />
          <meshStandardMaterial
            color={index % 2 ? '#182431' : '#101820'}
            emissive={index === 2 ? '#003d10' : '#000000'}
            emissiveIntensity={index === 2 ? 0.12 : 0}
            roughness={0.7}
          />
        </mesh>
      ))}
      {[-0.9, -0.2, 0.55, 1.28].map((x) => (
        <mesh key={x} position={[x, 0.2, 0.16]}>
          <sphereGeometry args={[0.018, 10, 10]} />
          <meshBasicMaterial color="#8fbf7f" transparent opacity={0.7} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function AcousticPanels() {
  return (
    <group>
      {[-2.45, 2.45].map((x) => (
        <group key={x} position={[x, 0.38, -1.29]}>
          {[-0.48, -0.22, 0.04, 0.3, 0.56].map((y, index) => (
            <mesh key={y} position={[0, y, 0.018]} castShadow>
              <boxGeometry args={[0.34, 0.18, 0.024]} />
              <meshStandardMaterial color={index % 2 ? '#101820' : '#0c131a'} roughness={0.86} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function FloorTiles() {
  return (
    <group position={[0, -1.895, 0.02]}>
      {[-2.4, -1.2, 0, 1.2, 2.4].map((x) => (
        <mesh key={`x-${x}`} position={[x, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.012, 4.4, 0.004]} />
          <meshBasicMaterial color="#8fbf7f" transparent opacity={0.055} />
        </mesh>
      ))}
      {[-1.6, -0.8, 0, 0.8, 1.6].map((z) => (
        <mesh key={`z-${z}`} position={[0, 0.004, z]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
          <boxGeometry args={[0.012, 5.6, 0.004]} />
          <meshBasicMaterial color="#7f9fce" transparent opacity={0.04} />
        </mesh>
      ))}
    </group>
  );
}

function DeskAccessories() {
  return (
    <group>
      <mesh position={[-1.45, 0.15, 0.34]} rotation={[-0.08, 0.12, 0]} castShadow>
        <boxGeometry args={[0.52, 0.035, 0.32]} />
        <meshStandardMaterial color="#18202a" roughness={0.78} />
      </mesh>
      <Text
        position={[-1.62, 0.18, 0.46]}
        rotation={[-0.08, 0.12, 0]}
        anchorX="left"
        anchorY="middle"
        color="#7f9fce"
        fontSize={0.035}
        maxWidth={0.42}
        toneMapped={false}
      >
        RUNBOOK
      </Text>
      <mesh position={[-1.52, 0.18, -0.12]} castShadow>
        <boxGeometry args={[0.38, 0.16, 0.28]} />
        <meshStandardMaterial color="#0a1016" roughness={0.68} />
      </mesh>
      <mesh position={[-1.52, 0.2, 0.035]}>
        <sphereGeometry args={[0.028, 12, 12]} />
        <meshBasicMaterial color="#8fbf7f" />
      </mesh>
      <mesh position={[-1.52, 0.12, 0.035]}>
        <sphereGeometry args={[0.02, 12, 12]} />
        <meshBasicMaterial color="#7f9fce" />
      </mesh>
      {[-0.75, 0.75].map((x) => (
        <mesh key={x} position={[x, 0.02, -0.27]} rotation={[Math.PI / 2, 0, x > 0 ? -0.45 : 0.45]} castShadow>
          <capsuleGeometry args={[0.018, 0.9, 6, 10]} />
          <meshStandardMaterial color="#050607" roughness={0.86} />
        </mesh>
      ))}
      <mesh position={[0, 0.17, -0.12]} castShadow>
        <boxGeometry args={[1.72, 0.018, 0.58]} />
        <meshStandardMaterial color="#050808" roughness={0.9} />
      </mesh>
      <mesh position={[0.58, 0.18, 0.5]} rotation={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[0.34, 0.018, 0.12]} />
        <meshStandardMaterial color="#8fbf7f" emissive="#8fbf7f" emissiveIntensity={0.12} roughness={0.5} />
      </mesh>
      <Text
        position={[0.45, 0.205, 0.55]}
        rotation={[-0.08, 0.25, 0]}
        anchorX="left"
        anchorY="middle"
        color="#071109"
        fontSize={0.026}
        maxWidth={0.3}
      >
        HOT IOC
      </Text>
    </group>
  );
}

function EnvironmentDetails() {
  return (
    <group>
      <mesh position={[0, 0.25, -1.35]} receiveShadow>
        <boxGeometry args={[5.6, 2.2, 0.05]} />
        <meshStandardMaterial color="#090d13" roughness={0.92} />
      </mesh>
      {[-2.2, -1.1, 0, 1.1, 2.2].map((x) => (
        <mesh key={x} position={[x, 0.25, -1.315]}>
          <boxGeometry args={[0.01, 2.0, 0.012]} />
          <meshBasicMaterial color="#8fbf7f" transparent opacity={0.08} />
        </mesh>
      ))}
      {[-0.55, 0.05, 0.65].map((y) => (
        <mesh key={y} position={[0, y, -1.31]}>
          <boxGeometry args={[5.2, 0.01, 0.012]} />
          <meshBasicMaterial color="#8fbf7f" transparent opacity={0.06} />
        </mesh>
      ))}
      <mesh position={[0, -0.52, 0.28]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[0.82, 0.86, 48]} />
        <meshBasicMaterial color="#8fbf7f" transparent opacity={0.12} />
      </mesh>
      <WallDisplays />
      <SecurityCamera />
      <SideServerRack />
      <BackShelf />
      <AcousticPanels />
      <FloorTiles />
      <AmbientParticles />
      <CeilingStrip />
    </group>
  );
}

function Chair() {
  return (
    <group position={[0, -1.05, 1.03]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.46, 0.43, 0.16, 32]} />
        <meshStandardMaterial color="#111923" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.47, 0.16]} rotation={[-0.24, 0, 0]} castShadow>
        <boxGeometry args={[0.82, 0.88, 0.13]} />
        <meshStandardMaterial color="#0f171f" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.42, 0.235]} rotation={[-0.24, 0, 0]} castShadow>
        <boxGeometry args={[0.58, 0.22, 0.045]} />
        <meshStandardMaterial color="#182431" roughness={0.74} />
      </mesh>
      {[-0.56, 0.56].map((x) => (
        <mesh key={x} position={[x, 0.05, 0.2]} rotation={[0, 0, 0.12 * Math.sign(x)]} castShadow>
          <boxGeometry args={[0.08, 0.1, 0.5]} />
          <meshStandardMaterial color="#15202a" roughness={0.74} />
        </mesh>
      ))}
      {[-0.5, 0.5].map((x) => (
        <mesh key={x} position={[x, -0.18, 0.08]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.46, 12]} />
          <meshStandardMaterial color="#202b35" roughness={0.72} />
        </mesh>
      ))}
      <mesh position={[0, -0.5, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.95, 16]} />
        <meshStandardMaterial color="#202b35" roughness={0.72} />
      </mesh>
      {[
        [-0.4, -0.94, -0.34],
        [0.4, -0.94, -0.34],
        [-0.4, -0.94, 0.34],
        [0.4, -0.94, 0.34]
      ].map((position) => (
        <mesh key={position.join('-')} position={position} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.7, 12]} />
          <meshStandardMaterial color="#202b35" roughness={0.72} />
        </mesh>
      ))}
      {[
        [-0.62, -0.98, -0.42],
        [0.62, -0.98, -0.42],
        [-0.62, -0.98, 0.42],
        [0.62, -0.98, 0.42]
      ].map((position) => (
        <mesh key={`wheel-${position.join('-')}`} position={position} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.065, 0.014, 8, 18]} />
          <meshStandardMaterial color="#080d12" roughness={0.64} />
        </mesh>
      ))}
    </group>
  );
}

function Workstation({ action }) {
  const leftLogs = useMemo(
    () => [
      '14:32:07 ALERT auth fail src=185.22.41.9',
      '14:32:10 INFO vpn geo mismatch user=admin',
      '14:32:14 WARN brute force threshold hit',
      '14:32:19 TRACE sigma rule T1110 matched',
      '14:32:22 INFO endpoint iso host=WS-17',
      '14:32:29 OK tls sensor heartbeat 200',
      '14:32:34 ALERT impossible travel event',
      '14:32:39 INFO ticket INC-047 enriched',
      '14:32:44 WARN privilege escalation path',
      '14:32:51 TRACE pcap stream indexed'
    ],
    []
  );
  const rightLogs = useMemo(
    () => [
      '14:33:02 INFO firewall deny added',
      '14:33:05 ALERT lateral movement risk',
      '14:33:11 OK mqtt cert fp=7A:91 valid',
      '14:33:16 WARN powershell encoded cmd',
      '14:33:20 TRACE zeek dns beacon score=82',
      '14:33:27 INFO case evidence synced',
      '14:33:33 ALERT new IOC hash match',
      '14:33:40 OK yara scan clean 438 files',
      '14:33:46 INFO soc2 control mapped',
      '14:33:52 WARN rdp spray contained'
    ],
    []
  );

  return (
    <group>
      <Chair />
      <group position={[0, -0.58, -0.34]}>
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.9, 0.2, 1.58]} />
        <meshStandardMaterial color="#0f161d" roughness={0.76} />
      </mesh>
        <mesh position={[0, -0.12, 0.69]}>
          <boxGeometry args={[4.5, 0.025, 0.035]} />
          <meshBasicMaterial color="#8fbf7f" transparent opacity={0.16} depthWrite={false} />
        </mesh>
        {[-0.58, 0.58].map((x) => (
          <mesh key={x} position={[x, 0.115, -0.18]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.055, 0.073, 24]} />
            <meshStandardMaterial color="#050808" roughness={0.82} />
          </mesh>
        ))}
        {[-1.92, 1.92].map((x) => (
          <mesh key={x} position={[x, -0.72, 0.46]} castShadow receiveShadow>
            <boxGeometry args={[0.19, 1.44, 0.22]} />
            <meshStandardMaterial color="#1b2630" roughness={0.72} />
          </mesh>
        ))}
        <mesh position={[0, 0.13, 0.82]} castShadow>
          <boxGeometry args={[1.48, 0.1, 0.08]} />
          <meshStandardMaterial color="#071109" emissive="#003d10" emissiveIntensity={0.4} roughness={0.55} />
        </mesh>
        <Html position={[-0.62, 0.14, 0.87]} transform distanceFactor={8.2} className="pointer-events-none">
          <div className="desk-nameplate">ANALYST: G. PIERRE</div>
        </Html>
        <Keyboard action={action} />
        <MousePad />
        <StaticCoffeeStation />
        <DeskLamp />
        <HeadsetStand />
        <AccessBadge />
        <StickyNotes />
        <StatusTower />
        <DeskAccessories />
        <CableBundle />
        <FootRest />
        <MonitorScreen position={[-0.82, 0.72, -0.8]} rotation={[0, 0.16, 0]} lines={leftLogs} />
        <MonitorScreen position={[0.82, 0.72, -0.8]} rotation={[0, -0.16, 0]} lines={rightLogs} />
      </group>
    </group>
  );
}

function AnalystFromBehind({ action }) {
  const root = useRef();
  const torso = useRef();
  const head = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const leftHand = useRef();
  const rightHand = useRef();

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const fast = action === 'fast' || action === 'file';
    const rate = fast ? 28 : 11;
    const leftTap = Math.sin(t * rate);
    const rightTap = Math.cos(t * (rate + 1.8));
    const focus = Math.sin(t * 2.2) * 0.006;

    const pose = {
      rootPosition: [0, -0.56, 0.72],
      rootRotation: [0, 0, 0],
      torsoRotation: [-0.015, 0, 0],
      headPosition: [0, 0.64 + focus, 0.13],
      headRotation: [-0.25 + focus, 0, 0],
      leftArmRotation: [1.2 + leftTap * 0.055, 0.03, -0.44 + leftTap * 0.025],
      rightArmRotation: [1.2 + rightTap * 0.055, -0.03, 0.44 + rightTap * 0.025],
      leftHandPosition: [0, -0.76 + Math.max(0, leftTap) * 0.026, -0.42],
      rightHandPosition: [0, -0.76 + Math.max(0, rightTap) * 0.026, -0.42]
    };

    dampNode(root.current, { position: pose.rootPosition, rotation: pose.rootRotation }, delta, 5.8);
    dampNode(torso.current, { rotation: pose.torsoRotation }, delta, 6.2);
    dampNode(head.current, { position: pose.headPosition, rotation: pose.headRotation }, delta, 6.8);
    dampNode(leftArm.current, { rotation: pose.leftArmRotation }, delta, 8.2);
    dampNode(rightArm.current, { rotation: pose.rightArmRotation }, delta, 8.2);
    dampNode(leftHand.current, { position: pose.leftHandPosition }, delta, 8.2);
    dampNode(rightHand.current, { position: pose.rightHandPosition }, delta, 8.2);
  });

  return (
    <group ref={root} position={[0, -0.54, 0.72]}>
      <group position={[0, -0.36, 0]}>
        <mesh position={[-0.26, -0.18, 0.1]} rotation={[0.35, 0, 0.24]} castShadow>
          <capsuleGeometry args={[0.07, 0.5, 10, 16]} />
          <meshStandardMaterial color="#141518" roughness={0.68} />
        </mesh>
        <mesh position={[0.26, -0.18, 0.1]} rotation={[0.35, 0, -0.24]} castShadow>
          <capsuleGeometry args={[0.07, 0.5, 10, 16]} />
          <meshStandardMaterial color="#141518" roughness={0.68} />
        </mesh>
      </group>

      <group ref={torso} position={[0, 0.08, 0]} rotation={[0, 0, 0]}>
        <mesh position={[0, 0.18, 0.02]} scale={[0.9, 0.32, 0.5]} castShadow>
          <sphereGeometry args={[0.38, 28, 18]} />
          <meshStandardMaterial color="#aebbad" roughness={0.68} />
        </mesh>
        <mesh position={[0, -0.12, 0.02]} scale={[0.82, 0.98, 0.72]} castShadow>
          <capsuleGeometry args={[0.31, 0.46, 18, 32]} />
          <meshStandardMaterial color="#aebbad" roughness={0.68} />
        </mesh>
        <mesh position={[0, -0.5, 0.03]} scale={[0.82, 0.56, 0.68]} castShadow>
          <sphereGeometry args={[0.29, 32, 32]} />
          <meshStandardMaterial color="#141518" roughness={0.72} />
        </mesh>
        {[-0.13, 0.13].map((x) => (
          <mesh key={x} position={[x, 0.04, 0.33]} rotation={[0.04, 0, 0]} castShadow>
            <boxGeometry args={[0.018, 0.42, 0.012]} />
            <meshStandardMaterial color="#728971" roughness={0.72} />
          </mesh>
        ))}
        <mesh position={[0, 0.29, 0.31]} rotation={[0.12, 0, 0]}>
          <torusGeometry args={[0.22, 0.012, 8, 24, Math.PI]} />
          <meshStandardMaterial color="#728971" roughness={0.72} />
        </mesh>
      </group>

      <group position={[-0.34, 0.16, 0.02]} ref={leftArm}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <capsuleGeometry args={[0.058, 0.62, 12, 18]} />
          <meshStandardMaterial color="#aebbad" roughness={0.68} />
        </mesh>
        <group ref={leftHand} position={[0, -0.76, -0.42]}>
          <mesh castShadow>
            <sphereGeometry args={[0.096, 20, 20]} />
            <meshStandardMaterial color="#caa68d" roughness={0.54} />
          </mesh>
        </group>
      </group>

      <group position={[0.34, 0.16, 0.02]} ref={rightArm}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <capsuleGeometry args={[0.058, 0.62, 12, 18]} />
          <meshStandardMaterial color="#aebbad" roughness={0.68} />
        </mesh>
        <group ref={rightHand} position={[0, -0.76, -0.42]}>
          <mesh castShadow>
            <sphereGeometry args={[0.096, 20, 20]} />
            <meshStandardMaterial color="#caa68d" roughness={0.54} />
          </mesh>
        </group>
      </group>

      <group ref={head} position={[0, 0.64, 0.13]} rotation={[-0.25, 0, 0]}>
        <mesh position={[0, -0.31, -0.01]} castShadow>
          <cylinderGeometry args={[0.12, 0.14, 0.22, 24]} />
          <meshStandardMaterial color="#caa68d" roughness={0.6} />
        </mesh>
        <mesh castShadow>
          <sphereGeometry args={[0.45, 56, 56]} />
          <meshStandardMaterial color="#caa68d" roughness={0.6} />
        </mesh>
        <mesh position={[-0.405, -0.035, 0.02]} scale={[0.56, 0.8, 0.42]} castShadow>
          <sphereGeometry args={[0.078, 18, 12]} />
          <meshStandardMaterial color="#b98f77" roughness={0.62} />
        </mesh>
        <mesh position={[0.405, -0.035, 0.02]} scale={[0.56, 0.8, 0.42]} castShadow>
          <sphereGeometry args={[0.078, 18, 12]} />
          <meshStandardMaterial color="#b98f77" roughness={0.62} />
        </mesh>
      </group>
    </group>
  );
}

function MiiStage({ action = 'active' }) {
  return (
    <div className="h-full min-h-[220px] w-full">
      <Canvas shadows camera={{ position: [0, 1.35, 3.85], fov: 39 }}>
        <color attach="background" args={['#090d13']} />
        <fog attach="fog" args={['#090d13', 2.4, 5.9]} />
        <ambientLight intensity={0.2} />
        <pointLight position={[-0.82, 0.72, -0.62]} color="#7f9fce" intensity={2.15} distance={4.2} castShadow />
        <pointLight position={[0.82, 0.72, -0.62]} color="#8fbf7f" intensity={2.15} distance={4.2} castShadow />
        <pointLight position={[0, 0.64, -0.76]} color="#8fbf7f" intensity={1.1} distance={3.1} />
        <pointLight position={[0, 0.18, 1.95]} color="#7f9fce" intensity={0.38} distance={3.8} />
        <group position={[0, 0.18, 0]} scale={[0.8, 0.94, 0.94]}>
          <EnvironmentDetails />
          <AnalystFromBehind action={action} />
          <Workstation action={action} />
        </group>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.9, 0]} receiveShadow>
          <planeGeometry args={[8, 5]} />
          <meshStandardMaterial color="#090d13" roughness={0.9} />
        </mesh>
      </Canvas>
    </div>
  );
}

export default memo(MiiStage);

