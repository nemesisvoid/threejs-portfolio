import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Classic colour scheme: each sticker is placed on the outward face of a cubie.
const FACES = [
  { axis: 'x', side: 1, color: '#b71234', rotation: [0, Math.PI / 2, 0] }, // right  - red
  { axis: 'x', side: -1, color: '#ff5800', rotation: [0, -Math.PI / 2, 0] }, // left   - orange
  { axis: 'y', side: 1, color: '#ffffff', rotation: [-Math.PI / 2, 0, 0] }, // top    - white
  { axis: 'y', side: -1, color: '#ffd500', rotation: [Math.PI / 2, 0, 0] }, // bottom - yellow
  { axis: 'z', side: 1, color: '#009b48', rotation: [0, 0, 0] }, // front  - green
  { axis: 'z', side: -1, color: '#0046ad', rotation: [0, Math.PI, 0] }, // back   - blue
];

const AXES = {
  x: new THREE.Vector3(1, 0, 0),
  y: new THREE.Vector3(0, 1, 0),
  z: new THREE.Vector3(0, 0, 1),
};

const CUBIE_SIZE = 0.94;
const STICKER_SIZE = 0.8;
const STICKER_OFFSET = CUBIE_SIZE / 2 + 0.002;
const TURN_DURATION = 0.45; // seconds per quarter turn
const MOVE_GAP = 0.08; // pause between turns
const SCRAMBLE_LENGTH = 12;
const PAUSE = 'pause';

const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Random scramble followed by its exact inverse, so the cube solves itself every loop.
const buildSequence = () => {
  const axes = ['x', 'y', 'z'];
  const scramble = [];
  let last = null;

  while (scramble.length < SCRAMBLE_LENGTH) {
    const move = {
      axis: axes[Math.floor(Math.random() * 3)],
      layer: Math.floor(Math.random() * 3) - 1,
      dir: Math.random() < 0.5 ? 1 : -1,
    };
    // Skip moves that would just undo the previous one.
    if (last && last.axis === move.axis && last.layer === move.layer) continue;
    scramble.push(move);
    last = move;
  }

  const solve = [...scramble].reverse().map(m => ({ ...m, dir: -m.dir }));
  return [...scramble, PAUSE, ...solve, PAUSE];
};

const createStickerGeometry = () => {
  const s = STICKER_SIZE / 2;
  const r = 0.1;
  const shape = new THREE.Shape();
  shape.moveTo(-s + r, -s);
  shape.lineTo(s - r, -s);
  shape.quadraticCurveTo(s, -s, s, -s + r);
  shape.lineTo(s, s - r);
  shape.quadraticCurveTo(s, s, s - r, s);
  shape.lineTo(-s + r, s);
  shape.quadraticCurveTo(-s, s, -s, s - r);
  shape.lineTo(-s, -s + r);
  shape.quadraticCurveTo(-s, -s, -s + r, -s);
  return new THREE.ShapeGeometry(shape, 6);
};

const tmpQuat = new THREE.Quaternion();
const tmpMatrix = new THREE.Matrix4();

// Removes floating-point drift so cubies stay on the grid after many turns.
const snapCubie = group => {
  group.position.set(Math.round(group.position.x), Math.round(group.position.y), Math.round(group.position.z));
  tmpMatrix.makeRotationFromQuaternion(group.quaternion);
  const e = tmpMatrix.elements;
  for (const i of [0, 1, 2, 4, 5, 6, 8, 9, 10]) e[i] = Math.round(e[i]);
  group.quaternion.setFromRotationMatrix(tmpMatrix);
};

const RubiksCube = ({ position = [0, 0, 0], scale = 1, ...props }) => {
  const spinRef = useRef();
  const cubieRefs = useRef([]);
  const hovered = useRef(false);
  const anim = useRef({ queue: [], current: null, wait: 1 });

  const { bodyGeometry, bodyMaterial, stickerGeometry, stickerMaterials } = useMemo(
    () => ({
      bodyGeometry: new RoundedBoxGeometry(CUBIE_SIZE, CUBIE_SIZE, CUBIE_SIZE, 4, 0.08),
      bodyMaterial: new THREE.MeshStandardMaterial({ color: '#111111', roughness: 0.4, metalness: 0.2 }),
      stickerGeometry: createStickerGeometry(),
      stickerMaterials: FACES.map(
        f => new THREE.MeshStandardMaterial({ color: f.color, roughness: 0.25, metalness: 0.05 })
      ),
    }),
    []
  );

  const cubies = useMemo(() => {
    const list = [];
    for (let x = -1; x <= 1; x++)
      for (let y = -1; y <= 1; y++)
        for (let z = -1; z <= 1; z++) {
          const coords = { x, y, z };
          const stickers = FACES.map((face, i) => ({ ...face, index: i })).filter(
            face => coords[face.axis] === face.side
          );
          list.push({ key: `${x}${y}${z}`, start: [x, y, z], stickers });
        }
    return list;
  }, []);

  // Place cubies imperatively so React never resets their animated transforms.
  useLayoutEffect(() => {
    cubies.forEach((c, i) => {
      cubieRefs.current[i].position.set(...c.start);
      cubieRefs.current[i].quaternion.identity();
    });
  }, [cubies]);

  useLayoutEffect(
    () => () => {
      bodyGeometry.dispose();
      bodyMaterial.dispose();
      stickerGeometry.dispose();
      stickerMaterials.forEach(m => m.dispose());
    },
    [bodyGeometry, bodyMaterial, stickerGeometry, stickerMaterials]
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05) * (hovered.current ? 2.5 : 1);
    const s = anim.current;

    spinRef.current.rotation.y += dt * 0.3;

    if (!s.current) {
      if (s.wait > 0) {
        s.wait -= dt;
        return;
      }
      if (!s.queue.length) s.queue = buildSequence();

      const move = s.queue.shift();
      if (move === PAUSE) {
        s.wait = 1.2;
        return;
      }

      const members = cubieRefs.current
        .filter(g => Math.round(g.position[move.axis]) === move.layer)
        .map(g => ({ g, pos: g.position.clone(), quat: g.quaternion.clone() }));

      s.current = { ...move, axisVec: AXES[move.axis], members, t: 0 };
    }

    const m = s.current;
    m.t = Math.min(m.t + dt / TURN_DURATION, 1);
    tmpQuat.setFromAxisAngle(m.axisVec, easeInOutCubic(m.t) * m.dir * (Math.PI / 2));

    for (const { g, pos, quat } of m.members) {
      g.position.copy(pos).applyQuaternion(tmpQuat);
      g.quaternion.copy(tmpQuat).multiply(quat);
    }

    if (m.t >= 1) {
      m.members.forEach(({ g }) => snapCubie(g));
      s.current = null;
      s.wait = MOVE_GAP;
    }
  });

  return (
    <Float floatIntensity={1.5}>
      <group
        position={position}
        scale={scale}
        rotation={[0.45, -0.6, 0]}
        onPointerOver={() => (hovered.current = true)}
        onPointerOut={() => (hovered.current = false)}
        {...props}>
        <group ref={spinRef}>
          {cubies.map((c, i) => (
            <group
              key={c.key}
              ref={el => (cubieRefs.current[i] = el)}>
              <mesh
                geometry={bodyGeometry}
                material={bodyMaterial}
                castShadow
                receiveShadow
              />
              {c.stickers.map(face => {
                const offset = [0, 0, 0];
                offset[['x', 'y', 'z'].indexOf(face.axis)] = face.side * STICKER_OFFSET;
                return (
                  <mesh
                    key={face.index}
                    geometry={stickerGeometry}
                    material={stickerMaterials[face.index]}
                    position={offset}
                    rotation={face.rotation}
                  />
                );
              })}
            </group>
          ))}
        </group>
      </group>
    </Float>
  );
};

export default RubiksCube;
