"use client";

import * as THREE from "three";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint, type RapierRigidBody } from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import { useTexture } from "@react-three/drei";

type DragState = false | THREE.Vector3;

function Band({ reducedMotion }: { reducedMotion: boolean }) {
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<RapierRigidBody>(null!);
  const j2 = useRef<RapierRigidBody>(null!);
  const j3 = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);
  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const curve = useMemo(() => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]), []);
  const lineGeometry = useMemo(() => new MeshLineGeometry(), []);
  const lanyardTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 128;
    const context = canvas.getContext("2d");
    if (!context) return null;

    context.fillStyle = "#181818";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.font = "600 38px monospace";
    context.fillStyle = "rgba(218, 218, 214, 0.48)";
    context.textBaseline = "middle";
    context.textAlign = "left";
    const pattern = "SHIMER • ";
    const patternWidth = context.measureText(pattern).width;
    for (let x = 0; x < canvas.width + patternWidth; x += patternWidth) {
      context.fillText(pattern, x, canvas.height / 2);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = true;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    return texture;
  }, []);
  const lineMaterial = useMemo(() => {
    const material = new MeshLineMaterial({ resolution: new THREE.Vector2(1, 1), color: "#181818", lineWidth: 1.25, opacity: 0.9, map: lanyardTexture ?? undefined, useMap: lanyardTexture ? 1 : 0 });
    material.transparent = true;
    material.depthTest = false;
    return material;
  }, [lanyardTexture]);
  const { width, height } = useThree((state) => state.size);
  const gl = useThree((state) => state.gl);
  const [dragged, drag] = useState<DragState>(false);
  const portrait = useTexture("/benjamin-shimer-headshot.jpg");
  const portraitMap = useMemo(() => {
    const sourceAspect = 685 / 914;
    const apertureAspect = 1.4 / 2.05;
    const horizontalCoverage = apertureAspect / sourceAspect;

    const map = portrait.clone();
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = THREE.ClampToEdgeWrapping;
    map.wrapT = THREE.ClampToEdgeWrapping;
    map.repeat.set(horizontalCoverage, 1);
    map.offset.set((1 - horizontalCoverage) / 2, 0);
    map.minFilter = THREE.LinearMipmapLinearFilter;
    map.magFilter = THREE.LinearFilter;
    map.generateMipmaps = true;
    map.anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy());
    map.needsUpdate = true;
    return map;
  }, [gl, portrait]);

  useEffect(() => () => {
    document.body.style.cursor = "default";
  }, []);

  useEffect(() => {
    lineMaterial.resolution.set(width, height);
  }, [lineMaterial, width, height]);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.45, 0]]);

  useFrame((state) => {
    if (!fixed.current || !j1.current || !j2.current || !j3.current || !card.current) return;

    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }

    curve.points[0].copy(j3.current.translation());
    curve.points[1].copy(j2.current.translation());
    curve.points[2].copy(j1.current.translation());
    curve.points[3].copy(fixed.current.translation());
    lineGeometry.setPoints(curve.getPoints(32));

    if (!reducedMotion) {
      ang.copy(card.current.angvel());
      const rotation = card.current.rotation();
      rot.set(rotation.x, rotation.y, rotation.z);
      card.current.setAngvel(new THREE.Vector3(ang.x, ang.y - rot.y * 0.25, ang.z), true);
    }
  });

  const startDrag = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.nativeEvent.target as Element | null)?.setPointerCapture(event.pointerId);
    const cardPosition = card.current.translation();
    drag(new THREE.Vector3().copy(event.point).sub(new THREE.Vector3(cardPosition.x, cardPosition.y, cardPosition.z)));
    document.body.style.cursor = "grabbing";
  };

  const releaseDrag = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    (event.nativeEvent.target as Element | null)?.releasePointerCapture(event.pointerId);
    drag(false);
    document.body.style.cursor = "grab";
  };

  return (
    <>
      <group position={[2.75, 4, 0]}>
        <RigidBody ref={fixed} type="fixed" colliders={false} />
        <RigidBody ref={j1} position={[0.5, 0, 0]} angularDamping={2} linearDamping={2}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody ref={j2} position={[1, 0, 0]} angularDamping={2} linearDamping={2}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody ref={j3} position={[1.5, 0, 0]} angularDamping={2} linearDamping={2}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody ref={card} position={[2, 0, 0]} angularDamping={2} linearDamping={2} type={dragged ? "kinematicPosition" : "dynamic"}>
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group>
            <mesh>
              <boxGeometry args={[1.6, 2.25, 0.08]} />
              <meshPhysicalMaterial color="#d8d8d4" roughness={0.5} clearcoat={0.25} />
            </mesh>
            <mesh position={[0, 0, 0.045]}>
              <planeGeometry args={[1.4, 2.05]} />
              <meshBasicMaterial map={portraitMap} toneMapped={false} />
            </mesh>
            <mesh position={[0, 1.23, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.08, 0.018, 12, 24]} />
              <meshStandardMaterial color="#4a4a4a" roughness={0.45} metalness={0.65} />
            </mesh>
            <mesh position={[0, 1.34, 0]}>
              <boxGeometry args={[0.1, 0.16, 0.07]} />
              <meshStandardMaterial color="#292929" roughness={0.65} />
            </mesh>
            <mesh position={[0, 0, 0.08]} onPointerDown={startDrag} onPointerUp={releaseDrag} onPointerCancel={releaseDrag} onPointerOver={() => { document.body.style.cursor = "grab"; }} onPointerOut={() => { if (!dragged) document.body.style.cursor = "default"; }}>
              <planeGeometry args={[1.6, 2.25]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh>
        <primitive object={lineGeometry} attach="geometry" />
        <primitive object={lineMaterial} attach="material" />
      </mesh>
    </>
  );
}

export default function BadgeScene() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <Canvas camera={{ position: [0, 0, 13], fov: 25 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", background: "transparent" }}>
      <Suspense fallback={null}>
        <Physics interpolate gravity={reducedMotion ? [0, 0, 0] : [0, -40, 0]} timeStep={1 / 60}>
          <Band reducedMotion={reducedMotion} />
        </Physics>
      </Suspense>
    </Canvas>
  );
}
