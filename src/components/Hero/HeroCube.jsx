import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import styles from './Hero.module.scss';

const CUBE_STEP = 0.98;
const CUBE_FACES = ['front', 'back', 'right', 'left', 'top', 'bottom'];
const CUBE_CELLS = Array.from({ length: 9 }, (_, index) => index);

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function snapCubieTransform(cubie) {
  cubie.position.set(
    Math.round(cubie.position.x / CUBE_STEP) * CUBE_STEP,
    Math.round(cubie.position.y / CUBE_STEP) * CUBE_STEP,
    Math.round(cubie.position.z / CUBE_STEP) * CUBE_STEP
  );

  const euler = new THREE.Euler().setFromQuaternion(cubie.quaternion, 'XYZ');
  const halfPi = Math.PI / 2;
  euler.set(
    Math.round(euler.x / halfPi) * halfPi,
    Math.round(euler.y / halfPi) * halfPi,
    Math.round(euler.z / halfPi) * halfPi
  );
  cubie.quaternion.setFromEuler(euler);
  cubie.updateMatrix();
}

export function HeroCube() {
  const mountRef = useRef(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    let pmremGenerator;
    let envRenderTarget;
    let geometry;
    let material;
    let animFrameId = 0;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseFallback(true);
      return undefined;
    }

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 8.6);
    camera.lookAt(0, 0, 0);

    pmremGenerator = new THREE.PMREMGenerator(renderer);
    envRenderTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRenderTarget.texture;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcbd5e1, 1.1);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.45);
    fillLight.position.set(0, -6, 4);
    scene.add(fillLight);

    const rootGroup = new THREE.Group();
    rootGroup.rotation.set(0.42, 0.68, -0.1);
    scene.add(rootGroup);

    const cubeGroup = new THREE.Group();
    rootGroup.add(cubeGroup);

    const pivotGroup = new THREE.Group();
    cubeGroup.add(pivotGroup);

    geometry = new RoundedBoxGeometry(0.92, 0.92, 0.92, 4, 0.12);
    material = new THREE.MeshPhysicalMaterial({
      color: 0x050507,
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
      envMapIntensity: 0.55,
    });

    const cubies = [];
    for (let x = -1; x <= 1; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        for (let z = -1; z <= 1; z += 1) {
          const mesh = new THREE.Mesh(geometry, material);
          mesh.position.set(x * CUBE_STEP, y * CUBE_STEP, z * CUBE_STEP);
          cubeGroup.add(mesh);
          cubies.push(mesh);
        }
      }
    }

    const axes = ['x', 'y', 'z'];
    const layers = [-1, 0, 1];
    let lastAxis = '';
    let twistState = null;
    let nextTwistAt = 0.6;

    const startSliceTwist = () => {
      const candidateAxes = axes.filter((a) => a !== lastAxis);
      const axis =
        candidateAxes[Math.floor(Math.random() * candidateAxes.length)];
      lastAxis = axis;
      const layer = layers[Math.floor(Math.random() * layers.length)];
      const dir = Math.random() > 0.5 ? 1 : -1;

      const selected = cubies.filter(
        (c) => Math.round(c.position[axis] / CUBE_STEP) === layer
      );
      pivotGroup.rotation.set(0, 0, 0);
      pivotGroup.updateMatrixWorld();
      selected.forEach((c) => pivotGroup.attach(c));

      twistState = {
        axis,
        targetAngle: dir * (Math.PI / 2),
        elapsed: 0,
        duration: 0.65,
        selected,
      };
    };

    const pointer = {
      isDragging: false,
      lastX: 0,
      lastY: 0,
      hoverX: 0,
      hoverY: 0,
      dragVelX: 0,
      dragVelY: 0,
      dragOffsetX: 0,
      dragOffsetY: 0,
    };

    const onPointerDown = (event) => {
      pointer.isDragging = true;
      pointer.lastX = event.clientX;
      pointer.lastY = event.clientY;
    };

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      pointer.hoverX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.35;
      pointer.hoverY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.25;

      if (pointer.isDragging) {
        const dx = event.clientX - pointer.lastX;
        const dy = event.clientY - pointer.lastY;
        pointer.dragVelY = dx * 0.008;
        pointer.dragVelX = dy * 0.008;
        pointer.dragOffsetY += pointer.dragVelY;
        pointer.dragOffsetX += pointer.dragVelX;
        pointer.lastX = event.clientX;
        pointer.lastY = event.clientY;
      }
    };

    const onPointerUp = () => {
      pointer.isDragging = false;
    };

    const onPointerLeave = () => {
      pointer.isDragging = false;
      pointer.hoverX = 0;
      pointer.hoverY = 0;
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerleave', onPointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextW = Math.max(entry.contentRect.width, 1);
        const nextH = Math.max(entry.contentRect.height, 1);
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH);
      }
    });
    resizeObserver.observe(container);

    let prevTime = performance.now();
    let totalElapsed = 0;
    let baseYaw = 0.68;

    const animate = (now) => {
      animFrameId = requestAnimationFrame(animate);
      const delta = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      totalElapsed += delta;

      if (!pointer.isDragging) {
        pointer.dragOffsetX += pointer.dragVelX;
        pointer.dragOffsetY += pointer.dragVelY;
        pointer.dragVelX *= 0.92;
        pointer.dragVelY *= 0.92;
      }

      baseYaw += delta * 0.34;
      const targetX =
        0.42 +
        Math.sin(totalElapsed * 0.55) * 0.16 +
        pointer.dragOffsetX +
        pointer.hoverY;
      const targetY = baseYaw + pointer.dragOffsetY + pointer.hoverX;

      rootGroup.rotation.x += (targetX - rootGroup.rotation.x) * 0.1;
      rootGroup.rotation.y += (targetY - rootGroup.rotation.y) * 0.1;
      rootGroup.position.y = Math.sin(totalElapsed * 0.9) * 0.12;

      if (!twistState && totalElapsed >= nextTwistAt) {
        startSliceTwist();
      }

      if (twistState) {
        twistState.elapsed += delta;
        const progress = Math.min(twistState.elapsed / twistState.duration, 1);
        const eased = easeInOutCubic(progress);
        pivotGroup.rotation[twistState.axis] = twistState.targetAngle * eased;

        if (progress >= 1) {
          pivotGroup.updateMatrixWorld();
          twistState.selected.forEach((cubie) => {
            cubeGroup.attach(cubie);
            snapCubieTransform(cubie);
          });
          pivotGroup.rotation.set(0, 0, 0);
          twistState = null;
          nextTwistAt = totalElapsed + 1.45;
        }
      }

      renderer.render(scene, camera);
    };

    animFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animFrameId);
      resizeObserver.disconnect();
      domElem.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);
      geometry.dispose();
      material.dispose();
      envRenderTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (domElem.parentNode === container) {
        container.removeChild(domElem);
      }
    };
  }, []);

  if (useFallback) {
    return (
      <div className={styles['hero__cube-scene']}>
        <div
          className={`${styles['hero__cube']} ${styles['hero__cube--spinning']}`}
        >
          {CUBE_FACES.map((face) => (
            <div
              key={face}
              className={`${styles['hero__cube-face']} ${
                styles[`hero__cube-face--${face}`]
              }`}
            >
              {CUBE_CELLS.map((cell) => (
                <span
                  key={cell}
                  className={`${styles['hero__cube-tile']} ${
                    cell === 4 ? styles['hero__cube-tile--highlight'] : ''
                  }`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className={styles['hero__cube-canvas']} />;
}
