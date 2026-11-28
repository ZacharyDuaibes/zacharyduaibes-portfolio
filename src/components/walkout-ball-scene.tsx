"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Mesh, TextureLoader } from "three";

type SceneProps = {
  active: boolean;
  night: boolean;
  onReady: () => void;
  onFailure: () => void;
};

// A single draw call. The leather grain, seams and perforations are baked into
// the spherical UV map. Lights stay in camera space as the panels rotate.
const vertexShader = `
  varying vec2 panelUV;
  varying vec3 surfaceNormal;
  void main() {
    panelUV = uv;
    surfaceNormal = normalMatrix * normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

const fragmentShader = `
  uniform sampler2D leather;
  uniform float floodlights;
  varying vec2 panelUV;
  varying vec3 surfaceNormal;
  void main() {
    vec3 n = normalize(surfaceNormal);
    vec3 key = normalize(vec3(-.57, .75, .7));
    float diffuse = max(0.0, dot(n, key));
    float light = .39 + .60 * diffuse + .10 * (n.y * .5 + .5);
    vec3 tint = mix(vec3(.92, .95, 1.), vec3(1.01, 1., .97), diffuse * .8);
    vec3 halfAngle = normalize(key + vec3(0., 0., 1.));
    float gloss = .12 * pow(max(0., dot(n, halfAngle)), 22.);
    float edge = pow(1. - max(0., n.z), 3.);
    vec3 color = texture2D(leather, panelUV).rgb * light * tint + gloss + .04 * edge;
    float rim = pow(1. - max(0., n.z), 2.5) * (.35 + .65 * max(0., n.x));
    color += floodlights * (rim * vec3(.95, .73, .30) - color * .12);
    gl_FragColor = vec4(color, 1.);
  }`;

function MatchBall({ night, onReady, onFailure }: Omit<SceneProps, "active">) {
  const mesh = useRef<Mesh>(null);
  const painted = useRef(false);
  const canvas = useThree((state) => state.gl.domElement);
  const leather = useLoader(TextureLoader, "/walkout-ball.material.webp");
  const uniforms = useMemo(() => ({ leather: { value: leather }, floodlights: { value: Number(night) } }), [leather, night]);

  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onFailure);
    return () => canvas.removeEventListener("webglcontextlost", onFailure);
  }, [canvas, onFailure]);

  useFrame((_, delta) => {
    if (!mesh.current) return;
    if (painted.current) mesh.current.rotation.y += Math.min(delta, 1 / 20) * .085;
    else {
      painted.current = true;
      onReady();
    }
  });

  return (
    <mesh ref={mesh} rotation={[.38, -.24, .18]}>
      <sphereGeometry args={[1, 80, 56]} />
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  );
}

export default function BallScene({ active, ...surface }: SceneProps) {
  return (
    <Canvas
      orthographic
      camera={{ left: -1.025, right: 1.025, top: 1.025, bottom: -1.025, near: .1, far: 10, position: [0, 0, 3] }}
      frameloop={active ? "always" : "never"}
      resize={{ offsetSize: true, scroll: false }}
      dpr={[1, 1.4]}
      gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true, powerPreference: "low-power" }}
    >
      <MatchBall {...surface} />
    </Canvas>
  );
}
