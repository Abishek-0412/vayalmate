import { Environment, Lightformer } from '@react-three/drei'

/** Soft studio light shared by every crop. Built in code, so nothing is fetched. */
export function StudioLight() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[3.5, 6.5, 6]}
        intensity={2.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={6}
        shadow-intensity={0.6}
      >
        <orthographicCamera attach="shadow-camera" args={[-3.6, 3.6, 3.6, -3.6, 0.5, 18]} />
      </directionalLight>
      <directionalLight position={[-5, 1, 2]} intensity={0.7} />
      <Environment resolution={256} environmentIntensity={0.85}>
        <Lightformer form="rect" intensity={3.2} position={[0, 6, 2]} scale={[8, 4, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={2.4} position={[6, 1, 3]} scale={[3, 7, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.4} position={[-6, 0, 3]} scale={[3, 7, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={1.2} position={[0, 0, 8]} scale={3} target={[0, 0, 0]} />
      </Environment>
    </>
  )
}
