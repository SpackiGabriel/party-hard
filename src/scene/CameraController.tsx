import { useCallback, useEffect, useRef, type ComponentRef } from "react";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { button, useControls } from "leva";
import type * as THREE from "three";
import { cameraSettings, type CameraVector } from "./cameraSettings";

type Vector3Tuple = [number, number, number];

function toTuple(vector: CameraVector): Vector3Tuple {
  return [vector.x, vector.y, vector.z];
}

function round(value: number, precision = 3) {
  return Number(value.toFixed(precision));
}

function formatNumber(value: number) {
  return round(value).toString();
}

function formatBoolean(value: boolean) {
  return value ? "true" : "false";
}

async function copyToClipboard(text: string) {
  if (!("clipboard" in navigator)) {
    throw new Error("Clipboard API is not available in this browser.");
  }

  await navigator.clipboard.writeText(text);
}

export function CameraController() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const orbitControlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  const exportSettings = useCallback(async () => {
    const camera = cameraRef.current;
    const orbitControls = orbitControlsRef.current;

    if (!camera || !orbitControls) {
      console.warn("Camera controls are not mounted.");
      return;
    }

    const output = `export const cameraSettings: CameraSettings = {
      position: {
        x: ${formatNumber(camera.position.x)},
        y: ${formatNumber(camera.position.y)},
        z: ${formatNumber(camera.position.z)},
      },
      target: {
        x: ${formatNumber(orbitControls.target.x)},
        y: ${formatNumber(orbitControls.target.y)},
        z: ${formatNumber(orbitControls.target.z)},
      },
      fov: ${formatNumber(camera.fov)},
      near: ${formatNumber(camera.near)},
      far: ${formatNumber(camera.far)},
      zoom: ${formatNumber(camera.zoom)},
      enableDamping: ${formatBoolean(orbitControls.enableDamping)},
      dampingFactor: ${formatNumber(orbitControls.dampingFactor)},
      minDistance: ${formatNumber(orbitControls.minDistance)},
      maxDistance: ${formatNumber(orbitControls.maxDistance)},
    };`;

    try {
      await copyToClipboard(output);
      console.info("Camera settings copied:\n\n", output);
    } catch (error) {
      console.error("Could not copy camera settings.", error);
    }
  }, []);

  const copyCameraSettings = useCallback(() => {
    void exportSettings();
  }, [exportSettings]);

  const [{ position, target, fov, near, far, zoom }, setCameraControls] = useControls(
    "Camera",
    () => ({
      position: {
        label: "Position",
        value: toTuple(cameraSettings.position),
        step: 0.01,
      },

      target: {
        label: "Target",
        value: toTuple(cameraSettings.target),
        step: 0.01,
      },

      fov: {
        label: "Field of view",
        value: cameraSettings.fov,
        min: 10,
        max: 120,
        step: 1,
      },

      near: {
        value: cameraSettings.near,
        min: 0.01,
        max: 10,
        step: 0.01,
      },

      far: {
        value: cameraSettings.far,
        min: 10,
        max: 5000,
        step: 10,
      },

      zoom: {
        value: cameraSettings.zoom,
        min: 0.1,
        max: 5,
        step: 0.01,
      },
    }),
    [],
  );

  const [{ enableDamping, dampingFactor, minDistance, maxDistance }] = useControls(
    "Orbit",
    () => ({
      enableDamping: {
        label: "Damping",
        value: cameraSettings.enableDamping,
      },

      dampingFactor: {
        value: cameraSettings.dampingFactor,
        min: 0,
        max: 0.5,
        step: 0.001,
      },

      minDistance: {
        value: cameraSettings.minDistance,
        min: 0.01,
        max: 100,
        step: 0.01,
      },

      maxDistance: {
        value: cameraSettings.maxDistance,
        min: 1,
        max: 500,
        step: 1,
      },
    }),
    [],
  );

  useControls(
    "Export",
    () => ({
      "Copy camera settings": button(copyCameraSettings),
    }),
    [copyCameraSettings],
  );

  useEffect(() => {
    cameraRef.current?.updateProjectionMatrix();
  }, [fov, near, far, zoom]);

  const syncOrbitControlsToLeva = useCallback(() => {
    const camera = cameraRef.current;
    const orbitControls = orbitControlsRef.current;

    if (!camera || !orbitControls) return;

    setCameraControls({
      position: [round(camera.position.x), round(camera.position.y), round(camera.position.z)],
      target: [
        round(orbitControls.target.x),
        round(orbitControls.target.y),
        round(orbitControls.target.z),
      ],
    });
  }, [setCameraControls]);

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={position}
        fov={fov}
        near={near}
        far={far}
        zoom={zoom}
      />

      <OrbitControls
        ref={orbitControlsRef}
        makeDefault
        target={target}
        enableDamping={enableDamping}
        dampingFactor={dampingFactor}
        minDistance={minDistance}
        maxDistance={maxDistance}
        onEnd={syncOrbitControlsToLeva}
      />
    </>
  );
}
