"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";

// A single-file React/Next component styled with Tailwind CSS
// Drop this into your Next.js app as your second section.

export default function WalkDemoSection() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const skeletonRef = useRef<THREE.SkeletonHelper | null>(null);

  const [showSkeleton, setShowSkeleton] = useState(false);
  const [fixedTransition, setFixedTransition] = useState(true);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;
    const mountNode = mountRef.current; // strongly typed HTMLDivElement

    // --- Sizes ---
    const sizes = {
      width: mountNode.clientWidth,
      height: Math.max(420, mountNode.clientWidth * 0.56),
    };

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(sizes.width, sizes.height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.5;
    mountNode.appendChild(renderer.domElement);

    // --- Scene & Camera ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x5e5d5d);
    scene.fog = new THREE.Fog(0x5e5d5d, 2, 20);

    const camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height, 0.1, 100);
    camera.position.set(0, 2, -5);

    // --- Controls ---
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1, 0);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;

    // --- Groups ---
    const group = new THREE.Group();
    scene.add(group);
    const followGroup = new THREE.Group();
    scene.add(followGroup);

    // --- Lights ---
    const dirLight = new THREE.DirectionalLight(0xffffff, 5);
    dirLight.position.set(-2, 5, -3);
    dirLight.castShadow = true;
    const cam = dirLight.shadow.camera as THREE.OrthographicCamera;
    cam.top = cam.right = 2;
    cam.bottom = cam.left = -2;
    cam.near = 3;
    cam.far = 8;
    dirLight.shadow.mapSize.set(1024, 1024);
    followGroup.add(dirLight);
    followGroup.add(dirLight.target);

    // --- Floor ---
    const floorSize = 50;
    const repeat = 16;
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const diffuseURL = "https://threejs.org/examples/textures/floors/FloorsCheckerboard_S_Diffuse.jpg";
    const normalURL = "https://threejs.org/examples/textures/floors/FloorsCheckerboard_S_Normal.jpg";

    const floorT = new THREE.TextureLoader().load(diffuseURL);
    // For newer three versions; harmless on older ones
    (floorT as any).colorSpace = THREE.SRGBColorSpace ?? (THREE as any).SRGBColorSpace;
    floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping;
    floorT.repeat.set(repeat, repeat);
    floorT.anisotropy = maxAniso;

    const floorN = new THREE.TextureLoader().load(normalURL);
    floorN.wrapS = floorN.wrapT = THREE.RepeatWrapping;
    floorN.repeat.set(repeat, repeat);
    floorN.anisotropy = maxAniso;

    const floorMat = new THREE.MeshStandardMaterial({
      map: floorT,
      normalMap: floorN,
      normalScale: new THREE.Vector2(0.5, 0.5),
      color: new THREE.Color(0x404040),
      depthWrite: false,
      roughness: 0.85,
    });
    const floorGeo = new THREE.PlaneGeometry(floorSize, floorSize, 50, 50);
    floorGeo.rotateX(-Math.PI / 2);
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.receiveShadow = true;
    scene.add(floor);

    // little point light bulb on floor
    const bulbGeometry = new THREE.SphereGeometry(0.05, 16, 8);
    const bulbLight = new THREE.PointLight(0xffee88, 2, 500, 2);
    const bulbMat = new THREE.MeshStandardMaterial({ emissive: 0xffffee, emissiveIntensity: 1, color: 0x000000 });
    bulbLight.add(new THREE.Mesh(bulbGeometry, bulbMat));
    bulbLight.position.set(1, 0.1, -3);
    bulbLight.castShadow = true;
    floor.add(bulbLight);

    // --- Environment ---
    const rgbeLoader = new RGBELoader();
    const envURL = "https://threejs.org/examples/textures/equirectangular/lobe.hdr";
    rgbeLoader.load(envURL, (texture: THREE.DataTexture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      initModel();
    });

    // --- Animations/Character ---
    const clock = new THREE.Clock();
    let mixer: THREE.AnimationMixer | null = null;
    let model: THREE.Object3D | null = null;

    const actions: Record<"Idle" | "Run" | "Walk", THREE.AnimationAction> = {} as any;

    const state = {
      current: "Idle" as "Idle" | "Run" | "Walk",
      fadeDuration: 0.5,
      runVelocity: 5,
      walkVelocity: 1.8,
      rotateSpeed: 0.05,
      key: [0, 0, 0] as [number, number, number], // [forward/back, left/right, run]
      up: new THREE.Vector3(0, 1, 0),
      ease: new THREE.Vector3(),
      position: new THREE.Vector3(),
      rotate: new THREE.Quaternion(),
      floorDecale: (floorSize / repeat) * 4,
    };

    function setWeight(action: THREE.AnimationAction, weight: number) {
      action.enabled = true;
      action.setEffectiveTimeScale(1);
      action.setEffectiveWeight(weight);
    }

    function switchAction(nextName: "Idle" | "Walk" | "Run") {
      if (state.current === nextName || !mixer) return;
      const next = actions[nextName];
      const prev = actions[state.current];
      state.current = nextName;

      if (fixedTransition) {
        next.reset();
        setWeight(next, 1);
        const nd = next.getClip().duration;
        const pd = prev.getClip().duration;
        if (nextName !== "Idle" && nd > 0 && pd > 0) {
          next.time = (prev.time % pd) * (nd / pd);
        }
        prev.fadeOut(state.fadeDuration);
        next.fadeIn(state.fadeDuration);
        next.play();
      } else {
        setWeight(next, 1);
        next.reset().fadeIn(state.fadeDuration).play();
        prev.fadeOut(state.fadeDuration);
      }
    }

    function updateCharacter(delta: number) {
      const azimuth = controls.getAzimuthalAngle();
      const active = !(state.key[0] === 0 && state.key[1] === 0);
      const targetName = active ? (state.key[2] ? "Run" : "Walk") : "Idle";

      if (state.current !== targetName) switchAction(targetName as any);

      if (state.current !== "Idle") {
        const velocity = state.current === "Run" ? state.runVelocity : state.walkVelocity;
        state.ease.set(state.key[1], 0, state.key[0]).multiplyScalar(velocity * delta);
        const angle = Math.atan2(state.ease.x, state.ease.z) + azimuth;
        state.rotate.setFromAxisAngle(state.up, angle);

        const move = state.ease.clone().applyAxisAngle(state.up, azimuth);
        state.position.add(move);
        camera.position.add(move);

        group.position.copy(state.position);
        group.quaternion.rotateTowards(state.rotate, state.rotateSpeed);

        controls.target.copy(state.position).add(new THREE.Vector3(0, 1, 0));
        followGroup.position.copy(state.position);

        const dx = state.position.x - floor.position.x;
        const dz = state.position.z - floor.position.z;
        if (Math.abs(dx) > state.floorDecale) floor.position.x += dx;
        if (Math.abs(dz) > state.floorDecale) floor.position.z += dz;
      }

      mixer && mixer.update(delta);
      controls.update();
    }

    function initModel() {
      const loader = new GLTFLoader();
      const modelURL = "https://threejs.org/examples/models/gltf/Soldier.glb";
      loader.load(
        modelURL,
        (gltf: GLTF) => {
          model = gltf.scene;
          group.add(model);
          model.rotation.y = Math.PI;
          group.rotation.y = Math.PI;

          model.traverse((obj: any) => {
            if (obj.isMesh) {
              obj.castShadow = true;
              obj.receiveShadow = true;
            }
          });

          const sk = new THREE.SkeletonHelper(model);
          sk.visible = showSkeleton;
          scene.add(sk);
          skeletonRef.current = sk;

          mixer = new THREE.AnimationMixer(model);
          const anims = gltf.animations;
          actions["Idle"] = mixer.clipAction(anims[0]);
          actions["Run"] = mixer.clipAction(anims[1]);
          actions["Walk"] = mixer.clipAction(anims[3]);

          Object.keys(actions).forEach((k) => {
            const a = (actions as any)[k] as THREE.AnimationAction;
            a.enabled = true;
            a.setEffectiveTimeScale(1);
            if (k !== "Idle") a.setEffectiveWeight(0);
          });
          actions["Idle"].play();

          setIsReady(true);
        },
        undefined,
        (err: unknown) => {
          console.error("GLTF load error", err);
        }
      );
    }

    // --- Resize ---
    function onResize() {
      if (!mountRef.current) return;
      sizes.width = mountRef.current.clientWidth;
      sizes.height = Math.max(420, mountRef.current.clientWidth * 0.56);
      renderer.setSize(sizes.width, sizes.height);
      camera.aspect = sizes.width / sizes.height;
      camera.updateProjectionMatrix();
    }

    window.addEventListener("resize", onResize);

    // --- Keyboard ---
    function onKeyDown(e: KeyboardEvent) {
      switch (e.code) {
        case "ArrowUp":
        case "KeyW":
        case "KeyZ":
          state.key[0] = -1;
          break;
        case "ArrowDown":
        case "KeyS":
          state.key[0] = 1;
          break;
        case "ArrowLeft":
        case "KeyA":
        case "KeyQ":
          state.key[1] = -1;
          break;
        case "ArrowRight":
        case "KeyD":
          state.key[1] = 1;
          break;
        case "ShiftLeft":
        case "ShiftRight":
          state.key[2] = 1;
          break;
      }
    }

    function onKeyUp(e: KeyboardEvent) {
      switch (e.code) {
        case "ArrowUp":
        case "KeyW":
        case "KeyZ":
          state.key[0] = state.key[0] < 0 ? 0 : state.key[0];
          break;
        case "ArrowDown":
        case "KeyS":
          state.key[0] = state.key[0] > 0 ? 0 : state.key[0];
          break;
        case "ArrowLeft":
        case "KeyA":
        case "KeyQ":
          state.key[1] = state.key[1] < 0 ? 0 : state.key[1];
          break;
        case "ArrowRight":
        case "KeyD":
          state.key[1] = state.key[1] > 0 ? 0 : state.key[1];
          break;
        case "ShiftLeft":
        case "ShiftRight":
          state.key[2] = 0;
          break;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    // --- Loop ---
    let stopped = false;
    function loop() {
      if (stopped) return;
      const delta = clock.getDelta();
      updateCharacter(delta);
      renderer.render(scene, camera);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    // --- Cleanup ---
    return () => {
      stopped = true;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      controls.dispose();
      renderer.dispose();
      floorT.dispose();
      floorN.dispose();
      if (skeletonRef.current) {
        scene.remove(skeletonRef.current);
        skeletonRef.current = null;
      }
      if (mountNode && renderer.domElement.parentElement === mountNode) {
        mountNode.removeChild(renderer.domElement);
      }
    };
  }, [fixedTransition]);

  // Keep Skeleton visibility in sync with toggle
  useEffect(() => {
    if (skeletonRef.current) skeletonRef.current.visible = showSkeleton;
  }, [showSkeleton]);

  return (
    <section id="walk-demo" className="relative w-full bg-neutral-900 text-neutral-100">

        {/* Canvas mount */}
        <div
          ref={mountRef}
          className="relative w-full overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 shadow-lg"
          style={{ aspectRatio: "16/9" }}
        />

    </section>
  );
}
