import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import Threeasy from 'threeasy'
import { DirectionalLightHelper } from 'three'

const app = new Threeasy(THREE, { alpha: true })

var loader = new GLTFLoader()

const textureLoader = new THREE.TextureLoader()

// ✅ Load your PBR textures
const baseColor = textureLoader.load('./textures/blinn3_baseColor.png')
const normalMap = textureLoader.load('./textures/blinn3_normal.png')
// const roughnessMap = textureLoader.load('./textures/roughness.jpg')
const metalnessMap = textureLoader.load(
  './textures/blinn3_metallicRoughness.png'
)

/* You must download your own .gltf model and reference it below.
   If you do not see it, the model may be too small, try to adjust
   the scale values below. */
let modelUrl = './scene.gltf'

loader.load(
  modelUrl,
  function (gltf) {
    console.log(gltf.scene)
    gltf.scene.rotation.set(0, 1, 0)
    gltf.scene.scale.x = 0.8
    gltf.scene.scale.y = 0.8
    gltf.scene.scale.z = 0.8

    const baseRotation = {
      x: gltf.scene.rotation.x,
      y: gltf.scene.rotation.y
    }

    // gltf.scene.rotation.x = 400
    // gltf.scene.rotation.y = 50
    // gltf.scene.rotation.z = 0

    // gltf.scene.rotation.x = 1.5
    // gltf.scene.rotation.y = .8
    // gltf.scene.rotation.z = 0

    // adding textures
    // gltf.scene.traverse(child => {
    //   if (child.isMesh) {
    //     child.material = new THREE.MeshStandardMaterial({
    //       map: baseColor,
    //       normalMap: normalMap,
    //       // roughnessMap: roughnessMap,
    //       metalnessMap: metalnessMap,
    //       // optional tweaks
    //       roughness: 1.0,
    //       metalness: 1.0
    //     })
    //   }
    // })

    app.scene.add(gltf.scene)

    window.addEventListener('scroll', onScroll)

    function onScroll () {
      const scrollY = window.scrollY
      const rotationSpeed = 0.001
      gltf.scene.rotation.set(
        baseRotation.x + scrollY * rotationSpeed,
        baseRotation.y + scrollY * rotationSpeed,
        0
      )
    }
  },
  undefined,
  function (e) {
    console.error(e)
  }
)

// Add ambient light
const light = new THREE.AmbientLight(0xffffff, 3)
app.scene.add(light)

// Create the directional light
const dirLight = new THREE.DirectionalLight(0xffffff, 2)
dirLight.position.set(-500, 400, 400)
app.scene.add(dirLight)

// ✅ Add a visible helper to see where the light is pointing
// const dirLightHelper = new THREE.DirectionalLightHelper(dirLight, 2, 0xff0000)
// app.scene.add(dirLightHelper)
