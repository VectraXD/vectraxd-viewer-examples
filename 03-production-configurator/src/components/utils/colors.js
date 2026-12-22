/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

// Meshes whose material has already been cloned, so a colour never leaks to shared materials
const ownMaterial = new WeakSet()

export const ensureOwnMaterial = (mesh) => {
  if (ownMaterial.has(mesh)) return
  mesh.material = Array.isArray(mesh.material)
    ? mesh.material.map((m) => m.clone())
    : mesh.material.clone()
  ownMaterial.add(mesh)
}

export const applyColor = (roots, partName, color) => {
  roots.forEach((root) => {
    root.traverse((obj) => {
      if (obj.name !== partName) return
      // the named object may be a mesh or a group: colour every mesh at or under it
      obj.traverse((child) => {
        if (!child.isMesh || !child.material) return
        ensureOwnMaterial(child)
        const mats = Array.isArray(child.material) ? child.material : [child.material]
        mats.forEach((m) => {
          m.color?.set(color)
          m.needsUpdate = true
        })
      })
    })
  })
}
