import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Preload } from '@react-three/drei';
import * as THREE from 'three';

const NetworkNodes = () => {
  const ref = useRef();
  
  // Generate 2000 points in a 3D sphere
  const points = useMemo(() => {
    const p = new Float32Array(2000 * 3);
    for (let i = 0; i < 2000; i++) {
      p[i * 3] = (Math.random() - 0.5) * 2.5;
      p[i * 3 + 1] = (Math.random() - 0.5) * 2.5;
      p[i * 3 + 2] = (Math.random() - 0.5) * 2.5;
    }
    return p;
  }, []);

  useFrame((state, delta) => {
    // Subtle rotation based on time and mouse position
    ref.current.rotation.x += delta / 20;
    ref.current.rotation.y += delta / 25;
    
    const { x, y } = state.mouse;
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, x * 0.1, 0.1);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, y * 0.1, 0.1);
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={points} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#38bdf8"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
};

const BackgroundCanvas = () => (
  <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 2]}>
    <Suspense fallback={null}>
      <NetworkNodes />
    </Suspense>
    <Preload all />
  </Canvas>
);

export default BackgroundCanvas;