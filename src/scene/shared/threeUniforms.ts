import type * as THREE from "three";

export function getUniform<T>(material: THREE.ShaderMaterial, name: string): THREE.IUniform<T> {
  if (import.meta.env.DEV && !Object.prototype.hasOwnProperty.call(material.uniforms, name)) {
    throw new Error(`Uniform "${name}" not found on material.`);
  }
  return material.uniforms[name] as THREE.IUniform<T>;
}
