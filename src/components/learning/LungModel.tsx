"use client";

import * as THREE from "three";
import {
  Bounds,
  Html,
  OrbitControls,
  useBounds,
  useFBX,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";

type Props = {
  modelPath: string;
};

function Model({ modelPath }: Props) {
  const groupRef = useRef<THREE.Group>(null);

  const isGLB = modelPath.endsWith(".glb");
  const gltf = isGLB ? useGLTF(modelPath) : null;
  const fbx = !isGLB ? useFBX(modelPath) : null;

  const scene = useMemo(() => {
    if (gltf) return gltf.scene.clone(true);
    if (fbx) return fbx.clone(true);
  }, [gltf, fbx]);

  useLayoutEffect(() => {
    if (!groupRef.current || !scene) return;

    scene.position.set(0, 0, 0);
    scene.scale.set(1, 1, 1);
    scene.rotation.set(0, 0, 0);

    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    scene.position.sub(center);

    const desiredHeight = 3;
    const scaleFactor = desiredHeight / size.y;
    scene.scale.setScalar(scaleFactor);
  }, [scene]);
  if (!scene) return null;

  return (
    <group ref={groupRef}>
      <primitive object={scene}></primitive>
    </group>
  );
}

export default function LungModel({ modelPath }: Props) {
  if (typeof window === "undefined") return null;

  const isWebGLAvailable = () => {
    try {
      const canvas = document.createElement("canvas");
      return !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      );
    } catch {
      return false;
    }
  };

  if (!isWebGLAvailable) {
    return (
      <div className="text-red-500">
        WebGL is not supported in this environment.
      </div>
    );
  }
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <Suspense fallback={<Loader />}>
        {/*<Bounds fit clip margin={1.2}>
          <group position={[0, 0, 0]} rotation={[0, 0, 0]}>
            <FitOnModelChange modelPath={modelPath} />
            <Model modelPath={modelPath} />
          </group>
        </Bounds>*/}
        <Model modelPath={modelPath} />
      </Suspense>

      <OrbitControls
        // key={modelPath}
        makeDefault
        // target={[0, 0, 0]}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={0}
        maxPolarAngle={Math.PI}
      />
    </Canvas>
  );
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div style={{ color: "black", fontSize: "14px" }}>
        {/*Loading: {progress.toFixed(0)}%*/}
      </div>
    </Html>
  );
}

function FitOnModelChange({ modelPath }: { modelPath: string }) {
  const bounds = useBounds();

  useEffect(() => {
    requestAnimationFrame(() => {
      bounds.refresh().fit();
    });
  }, [modelPath]);

  return null;
}

// preload 3d model
useGLTF.preload("/models/inside-final.glb");
useGLTF.preload("/models/outside-final.glb");
