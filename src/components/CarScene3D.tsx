import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function CarScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(5, 3, 8); // Moved camera closer and higher for better view

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.setClearColor(0x000000, 0); // Transparent background
    mount.appendChild(renderer.domElement);

    // Lights - Enhanced for better visibility
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8); // Increased ambient light
    scene.add(ambientLight);

    const goldLight = new THREE.PointLight(0xc9a84c, 4, 25); // Increased intensity
    goldLight.position.set(5, 5, 5);
    goldLight.castShadow = true;
    scene.add(goldLight);

    const purpleLight = new THREE.PointLight(0x7c3aed, 3, 25); // Increased intensity
    purpleLight.position.set(-5, 3, -5);
    scene.add(purpleLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 3, 25); // Increased intensity
    blueLight.position.set(0, -2, 5);
    scene.add(blueLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5); // Increased intensity
    directionalLight.position.set(10, 10, 10);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // Additional front light to illuminate the car
    const frontLight = new THREE.SpotLight(0xffffff, 2, 30, Math.PI / 6, 0.5);
    frontLight.position.set(0, 8, 8);
    frontLight.target.position.set(0, 0, 0);
    frontLight.castShadow = true;
    scene.add(frontLight);
    scene.add(frontLight.target);

    // Ground reflection plane
    const planeGeo = new THREE.PlaneGeometry(20, 20);
    const planeMat = new THREE.MeshStandardMaterial({
      color: 0x020818,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.4,
    });
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -1.2;
    plane.receiveShadow = true;
    scene.add(plane);

    // Glow ring under car
    const ringGeo = new THREE.RingGeometry(1.8, 2.5, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc9a84c,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -1.5; // Positioned under the car
    scene.add(ring);

    // Load 3D car model
    let carModel: THREE.Object3D | null = null;

    // Create a stylized 3D car directly (skip external model loading for reliability)
    const createStylizedCar = () => {
      const carGroup = new THREE.Group();

      // Car body - main chassis
      const bodyGeo = new THREE.BoxGeometry(3.2, 0.8, 1.6);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x2563eb, // Blue color
        metalness: 0.9,
        roughness: 0.1,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.y = -0.4;
      body.castShadow = true;
      carGroup.add(body);

      // Car roof/cabin
      const roofGeo = new THREE.BoxGeometry(1.8, 0.7, 1.4);
      const roofMat = new THREE.MeshStandardMaterial({
        color: 0x1e40af, // Darker blue
        metalness: 0.8,
        roughness: 0.2,
      });
      const roof = new THREE.Mesh(roofGeo, roofMat);
      roof.position.set(-0.2, 0.2, 0);
      roof.castShadow = true;
      carGroup.add(roof);

      // Front bumper
      const bumperGeo = new THREE.BoxGeometry(0.3, 0.4, 1.4);
      const bumperMat = new THREE.MeshStandardMaterial({
        color: 0x374151,
        metalness: 0.7,
        roughness: 0.3,
      });
      const frontBumper = new THREE.Mesh(bumperGeo, bumperMat);
      frontBumper.position.set(1.75, -0.4, 0);
      frontBumper.castShadow = true;
      carGroup.add(frontBumper);

      // Headlights
      const headlightGeo = new THREE.SphereGeometry(0.15, 16, 16);
      const headlightMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x444444,
        metalness: 0.9,
        roughness: 0.1,
      });
      
      const leftHeadlight = new THREE.Mesh(headlightGeo, headlightMat);
      leftHeadlight.position.set(1.9, -0.2, 0.5);
      carGroup.add(leftHeadlight);
      
      const rightHeadlight = new THREE.Mesh(headlightGeo, headlightMat);
      rightHeadlight.position.set(1.9, -0.2, -0.5);
      carGroup.add(rightHeadlight);

      // Wheels
      const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.25, 32);
      const wheelMat = new THREE.MeshStandardMaterial({
        color: 0x1f2937,
        metalness: 0.6,
        roughness: 0.4,
      });

      // Wheel rims
      const rimGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.3, 32);
      const rimMat = new THREE.MeshStandardMaterial({
        color: 0xc9a84c, // Gold rims
        metalness: 0.9,
        roughness: 0.1,
      });

      const wheelPositions: [number, number, number][] = [
        [1.2, -0.8, 0.9],   // Front left
        [1.2, -0.8, -0.9],  // Front right
        [-1.2, -0.8, 0.9],  // Rear left
        [-1.2, -0.8, -0.9], // Rear right
      ];

      wheelPositions.forEach(([x, y, z]) => {
        // Wheel
        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(x, y, z);
        wheel.castShadow = true;
        carGroup.add(wheel);

        // Rim
        const rim = new THREE.Mesh(rimGeo, rimMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(x, y, z);
        rim.castShadow = true;
        carGroup.add(rim);
      });

      // Spoiler
      const spoilerGeo = new THREE.BoxGeometry(0.1, 0.3, 1.2);
      const spoiler = new THREE.Mesh(spoilerGeo, bodyMat);
      spoiler.position.set(-1.6, 0.1, 0);
      spoiler.castShadow = true;
      carGroup.add(spoiler);

      carGroup.position.set(0, -0.7, 0);
      carGroup.scale.set(0.7, 0.7, 0.7);
      return carGroup;
    };

    // Create the car immediately
    carModel = createStylizedCar();
    scene.add(carModel);

    // Controls — manual rotation for better visibility
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = false; // Disabled auto-rotate to see the car clearly
    controls.minPolarAngle = Math.PI / 6;
    controls.maxPolarAngle = Math.PI / 2;

    // Float animation
    let floatTime = 0;
    const baseY = -0.7;

    // Animate
    const animate = () => {
      requestAnimationFrame(animate);
      floatTime += 0.01;

      if (carModel) {
        carModel.position.y = baseY + Math.sin(floatTime) * 0.15;
        // Add slight rotation for more dynamic movement
        carModel.rotation.y += 0.005;
      }

      // Pulse ring
      ring.material.opacity = 0.15 + Math.sin(floatTime * 1.5) * 0.1;
      ring.scale.x = 1 + Math.sin(floatTime) * 0.08;
      ring.scale.z = 1 + Math.sin(floatTime) * 0.08;

      // Rotate gold light around the car
      goldLight.position.x = Math.sin(floatTime * 0.7) * 7;
      goldLight.position.z = Math.cos(floatTime * 0.7) * 7;

      // Animate purple light
      purpleLight.position.x = Math.sin(floatTime * 0.5 + Math.PI) * 6;
      purpleLight.position.z = Math.cos(floatTime * 0.5 + Math.PI) * 6;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '500px',
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
      }}
    />
  );
}