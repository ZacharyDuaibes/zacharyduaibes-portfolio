"use client";

import { useEffect, useRef } from "react";
import { Mesh, TextureLoader, Vector3, Scene, OrthographicCamera, SphereGeometry, ShaderMaterial, WebGLRenderer } from "three";

type SceneProps = {
  active: boolean;
  hovered: boolean;
  night: boolean;
  onReady: () => void;
  onFailure: () => void;
};

const WORLD_Y = new Vector3(0, 1, 0);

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

export default function BallScene({ active, hovered, night, onReady, onFailure }: SceneProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const update = useRef<(spin:boolean,dark:boolean)=>void>(()=>{});
  useEffect(()=>{
    const el=canvas.current!;
    const context=el.getContext("webgl2",{alpha:true,antialias:true,powerPreference:"low-power"});
    if(!context){onFailure();return;}
    const renderer=new WebGLRenderer({canvas:el,context,alpha:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.4));
    const scene=new Scene(), camera=new OrthographicCamera(-1.025,1.025,1.025,-1.025,.1,10);
    camera.position.z=3;
    let frame=0,previous=0,spin=false,disposed=false,loaded=false;
    const texture=new TextureLoader().load("/walkout-ball.material.webp",()=>{
      if(disposed)return;
      loaded=true; draw(performance.now()); onReady();
    },undefined,onFailure);
    const material=new ShaderMaterial({vertexShader,fragmentShader,uniforms:{leather:{value:texture},floodlights:{value:0}}});
    const mesh=new Mesh(new SphereGeometry(1,80,56),material);
    mesh.rotation.set(.38,-.24,.18);scene.add(mesh);
    function draw(now:number){
      cancelAnimationFrame(frame);
      if(!loaded || disposed)return;
      if(spin)mesh.rotateOnWorldAxis(WORLD_Y,Math.min((now-previous)/1000,.05)*.3);
      renderer.render(scene,camera);previous=now;
      if(spin)frame=requestAnimationFrame(draw);
    }
    const resize=()=>{renderer.setSize(el.clientWidth||1,el.clientHeight||1,false);draw(performance.now());};
    const observer=new ResizeObserver(resize); observer.observe(el);resize();
    update.current=(moving,dark)=>{spin=moving;material.uniforms.floodlights.value=Number(dark);previous=performance.now();draw(previous);};
    el.addEventListener("webglcontextlost",onFailure);
    return ()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();el.removeEventListener("webglcontextlost",onFailure);
      texture.dispose();material.dispose();mesh.geometry.dispose();renderer.dispose();update.current=()=>{};};
  },[onReady,onFailure]);
  useEffect(()=>update.current(active && hovered,night),[active,hovered,night]);
  return <canvas ref={canvas} aria-hidden className="block size-full"/>;
}
