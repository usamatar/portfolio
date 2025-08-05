import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { FloatingGeometry } from './FloatingGeometry';

interface Scene3DProps {
  className?: string;
  showControls?: boolean;
}

export const Scene3D = ({ className = "", showControls = false }: Scene3DProps) => {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />
        
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#a855f7" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#06b6d4" />
        
        {/* Floating geometries */}
        <FloatingGeometry 
          position={[-3, 2, 0]} 
          geometry="octahedron" 
          color="#a855f7"
          speed={0.8}
        />
        <FloatingGeometry 
          position={[3, -1, -2]} 
          geometry="torus" 
          color="#06b6d4"
          speed={1.2}
        />
        <FloatingGeometry 
          position={[0, -3, 1]} 
          geometry="sphere" 
          color="#8b5cf6"
          speed={0.6}
        />
        <FloatingGeometry 
          position={[-2, -2, -1]} 
          geometry="box" 
          color="#0ea5e9"
          speed={1.0}
        />
        
        {showControls && <OrbitControls enableZoom={false} />}
      </Canvas>
    </div>
  );
};