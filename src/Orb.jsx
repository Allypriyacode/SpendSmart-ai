import {useEffect,useRef} from "react";
import * as THREE from "three";
export default function Orb({mood}){
 const ref=useRef(null),moodRef=useRef(mood);useEffect(()=>{moodRef.current=mood},[mood]);
 useEffect(()=>{const el=ref.current;if(!el)return;const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,1,.1,100);camera.position.z=6;
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(renderer.domElement);
 const group=new THREE.Group();scene.add(group);
 const geo=new THREE.IcosahedronGeometry(1.35,5),mat=new THREE.MeshStandardMaterial({color:0xc8f169,roughness:.27,metalness:.16});
 const ball=new THREE.Mesh(geo,mat);group.add(ball);
 const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(1.46,2),new THREE.MeshBasicMaterial({color:0xf3f0e7,wireframe:true,transparent:true,opacity:.14}));group.add(wire);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.85,.025,12,180),new THREE.MeshStandardMaterial({color:0xf17d4b,metalness:.55,roughness:.3}));ring.rotation.x=1.05;group.add(ring);
 const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.08,.009,8,160),new THREE.MeshBasicMaterial({color:0xc8f169,transparent:true,opacity:.55}));ring2.rotation.x=.6;group.add(ring2);
 scene.add(new THREE.AmbientLight(0xffffff,1.2));const light=new THREE.PointLight(0xffd7a3,35);light.position.set(3,3,4);scene.add(light);
 const fill=new THREE.PointLight(0x8daeff,18);fill.position.set(-4,-2,2);scene.add(fill);
 const pointer={x:0,y:0};const move=e=>{const r=el.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width-.5)*2;pointer.y=((e.clientY-r.top)/r.height-.5)*2};el.addEventListener("pointermove",move);
 let frame;const clock=new THREE.Clock();const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)};const obs=new ResizeObserver(resize);obs.observe(el);resize();
 const animate=()=>{frame=requestAnimationFrame(animate);const t=clock.getElapsedTime(),speed=moodRef.current==="restless"?1.2:moodRef.current==="focused"?.45:.75;group.rotation.y+=(pointer.x*.18-group.rotation.y)*.025;group.rotation.x+=(-pointer.y*.12-group.rotation.x)*.025;ball.rotation.y+=.0018*speed;wire.rotation.y-=.0012*speed;ring.rotation.z+=.0018*speed;ring2.rotation.z-=.001*speed;ball.scale.setScalar(1+Math.sin(t*1.2)*.018);renderer.render(scene,camera)};animate();
 return()=>{cancelAnimationFrame(frame);obs.disconnect();el.removeEventListener("pointermove",move);geo.dispose();mat.dispose();wire.geometry.dispose();wire.material.dispose();ring.geometry.dispose();ring.material.dispose();ring2.geometry.dispose();ring2.material.dispose();renderer.dispose();el.removeChild(renderer.domElement)};
 },[]);return <div className="orb" ref={ref} aria-label="Interactive three-dimensional orb"/>}
