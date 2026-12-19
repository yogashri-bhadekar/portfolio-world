import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const keys = {}
window.addEventListener('keydown', (e) => { keys[e.code] = true })
window.addEventListener('keyup', (e) => { keys[e.code] = false })

export default function Player() {
  const { camera, gl } = useThree()
  const yaw = useRef(0)

  useEffect(() => {
    camera.position.set(0, 2, 12)
    yaw.current = 0

    const onMouseMove = (e) => {
      if (document.pointerLockElement === gl.domElement) {
        yaw.current -= e.movementX * 0.002
      }
    }

    const onClick = () => gl.domElement.requestPointerLock()

    gl.domElement.addEventListener('click', onClick)
    window.addEventListener('mousemove', onMouseMove)

    return () => {
      gl.domElement.removeEventListener('click', onClick)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [camera, gl])

  useFrame(() => {
    const speed = 0.2
    const forward = new THREE.Vector3(-Math.sin(yaw.current), 0, -Math.cos(yaw.current))
    const right = new THREE.Vector3(Math.cos(yaw.current), 0, -Math.sin(yaw.current))

    if (keys['KeyW']) camera.position.addScaledVector(forward, speed)
    if (keys['KeyS']) camera.position.addScaledVector(forward, -speed)
    if (keys['KeyA']) camera.position.addScaledVector(right, -speed)
    if (keys['KeyD']) camera.position.addScaledVector(right, speed)

    camera.position.y = 2
    camera.rotation.set(0, yaw.current, 0)
  })

  return null
}