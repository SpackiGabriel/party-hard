export interface CameraVector {
  x: number;
  y: number;
  z: number;
}

export interface CameraSettings {
  position: CameraVector;
  target: CameraVector;
  fov: number;
  near: number;
  far: number;
  zoom: number;
  enableDamping: boolean;
  dampingFactor: number;
  minDistance: number;
  maxDistance: number;
}

/**
 * Replace this object with the output copied from Leva after framing your scene.
 */
export const cameraSettings: CameraSettings = {
  position: {
    x: 2.61,
    y: 2.376,
    z: -2.713,
  },
  target: {
    x: -0.154,
    y: 0.627,
    z: 0.335,
  },
  fov: 50,
  near: 0.1,
  far: 1000,
  zoom: 1,
  enableDamping: true,
  dampingFactor: 0.08,
  minDistance: 0.5,
  maxDistance: 50,
};
