import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = `
    uniform float uTime;
    uniform float uBend;
    varying vec2 vUv;
    void main() {
        vUv = uv;
        vec3 p = position;
        // z is scaled by 1 on the mesh, so these values are in pixels
        p.z = sin(uv.x * 3.14159) * uBend + sin(uv.y * 6.0 + uTime) * 4.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
`;

const fragmentShader = `
    uniform sampler2D uMap;
    uniform vec2 uCover;
    uniform vec2 uSize;
    uniform float uRadius;
    varying vec2 vUv;
    void main() {
        float radius = min(uRadius, min(uSize.x, uSize.y) * 0.5);
        vec2 q = abs(vUv - 0.5) * uSize - uSize * 0.5 + radius;
        float edge = length(max(q, 0.0)) - radius;
        gl_FragColor = texture2D(uMap, (vUv - 0.5) * uCover + 0.5);
        gl_FragColor.a *= 1.0 - smoothstep(-1.0, 1.0, edge);
        #include <colorspace_fragment>
    }
`;

// A fixed 3D layer behind the page. Each [data-plane] element gets a 3D panel
// that follows its position, so the normal page layout and scrolling drive it.
export default function Scene() {
    const mount = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const host = mount.current;
        if (!host) return;
        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        } catch {
            return; // No WebGL: the ordinary images stay visible.
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        host.appendChild(renderer.domElement);
        document.documentElement.classList.add('webgl');

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 10, 6000);
        scene.add(new THREE.HemisphereLight(0xffffff, 0xd8c8e8, 2.2));
        const sun = new THREE.DirectionalLight(0xfff2ec, 1.4);
        sun.position.set(1, 2, 3);
        scene.add(sun);

        // Soft sculpture in the hero
        const blobGeo = new THREE.IcosahedronGeometry(1, 24);
        const base = Float32Array.from(blobGeo.attributes.position.array);
        const blob = new THREE.Mesh(blobGeo, new THREE.MeshStandardMaterial({ color: 0xf0c9cd, roughness: 0.25, metalness: 0.2 }));
        scene.add(blob);

        // Shapes drifting at different depths
        const shapes = [new THREE.SphereGeometry(1, 32, 32), new THREE.TorusGeometry(1, 0.4, 20, 48), new THREE.OctahedronGeometry(1.2)];
        const colors = [0xf0d8d8, 0xd6d0f5, 0xcfe4f5, 0xe4e4e4];
        const floaters = Array.from({ length: 18 }, (_, i) => {
            const mesh = new THREE.Mesh(shapes[i % shapes.length], new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.35 }));
            mesh.scale.setScalar(10 + Math.random() * 22);
            scene.add(mesh);
            // Keep them near the sides so they stay clear of the text.
            const side = i % 2 ? 1 : -1;
            return { mesh, x: side * (0.32 + Math.random() * 0.2), y: Math.random(), z: -100 - Math.random() * 500 };
        });

        const planeGeo = new THREE.PlaneGeometry(1, 1, 32, 32);
        const loader = new THREE.TextureLoader();
        const planes = Array.from(document.querySelectorAll<HTMLElement>('[data-plane]')).map((el) => {
            const material = new THREE.ShaderMaterial({
                vertexShader,
                fragmentShader,
                transparent: true,
                uniforms: {
                    uSize: { value: new THREE.Vector2(1, 1) },
                    uRadius: { value: Number(el.dataset.radius ?? 28) },
                    uMap: { value: null as THREE.Texture | null },
                    uTime: { value: 0 },
                    uBend: { value: 0 },
                    uCover: { value: new THREE.Vector2(1, 1) },
                },
            });
            const mesh = new THREE.Mesh(planeGeo, material);
            mesh.visible = false;
            scene.add(mesh);
            const texture = loader.load(el.dataset.plane ?? '', () => {
                material.uniforms.uMap.value = texture;
                el.classList.add('ready');
            });
            texture.colorSpace = THREE.SRGBColorSpace;
            return { el, mesh, material, texture };
        });

        const pointer = new THREE.Vector2(0, 0);
        const onMove = (e: PointerEvent) => pointer.set(e.clientX, e.clientY);
        let width = 0;
        let height = 0;
        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            camera.aspect = width / height;
            // At this distance one world unit equals one CSS pixel at z = 0.
            camera.position.z = height / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
        };
        resize();
        window.addEventListener('resize', resize);
        window.addEventListener('pointermove', onMove);

        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const vertex = new THREE.Vector3();
        let lastScroll = window.scrollY;
        let speed = 0;

        renderer.setAnimationLoop((ms) => {
            const t = still ? 0 : ms / 1000;
            const scroll = window.scrollY;
            speed += ((still ? 0 : scroll - lastScroll) - speed) * 0.1;
            lastScroll = scroll;

            planes.forEach(({ el, mesh, material, texture }) => {
                const r = el.getBoundingClientRect();
                mesh.visible = !!material.uniforms.uMap.value && r.bottom > -100 && r.top < height + 100 && r.right > -100 && r.left < width + 100;
                if (!mesh.visible) return;
                mesh.scale.set(r.width, r.height, 1);
                material.uniforms.uSize.value.set(r.width, r.height);
                mesh.position.set(r.left + r.width / 2 - width / 2, height / 2 - r.top - r.height / 2, 0);

                const hover = pointer.x > r.left && pointer.x < r.right && pointer.y > r.top && pointer.y < r.bottom;
                const offset = still ? 0 : mesh.position.y / height;
                const side = Number(el.dataset.side ?? 0);
                mesh.rotation.y += ((hover || still ? 0 : side * 0.22) - mesh.rotation.y) * 0.08;
                mesh.rotation.x = -offset * 0.35;

                material.uniforms.uTime.value = t;
                material.uniforms.uBend.value = THREE.MathUtils.clamp(speed * 2.5, -90, 90);
                const image = texture.image as HTMLImageElement;
                const ratio = image.width / image.height / (r.width / r.height);
                material.uniforms.uCover.value.set(Math.min(1, 1 / ratio), Math.min(1, ratio));
            });

            // The sculpture sits well behind the hero photo so it never covers the face.
            const photo = planes[0]?.el.getBoundingClientRect();
            const size = photo ? photo.width * 0.62 : width * 0.2;
            const z = -size * 2;
            const depth = (camera.position.z - z) / camera.position.z;
            if (photo) {
                const x = photo.left + photo.width / 2 - width / 2;
                const y = height / 2 - photo.top - photo.height * 0.4;
                blob.position.set(x * depth, y * depth, z);
            }
            blob.scale.setScalar(size * depth);
            blob.rotation.y = t * 0.15;
            const position = blobGeo.attributes.position;
            for (let i = 0; i < position.count; i++) {
                vertex.fromArray(base, i * 3);
                const wave = 1 + 0.12 * Math.sin(vertex.x * 3 + t) * Math.sin(vertex.y * 3 + t * 1.2) + 0.06 * Math.sin(vertex.z * 4 - t);
                position.setXYZ(i, vertex.x * wave, vertex.y * wave, vertex.z * wave);
            }
            position.needsUpdate = true;
            blobGeo.computeVertexNormals();

            const wide = width >= 768;
            floaters.forEach(({ mesh, x, y, z }, i) => {
                // Nearer shapes move faster as you scroll, then wrap around.
                const travel = (y * height * 2 + scroll * (still ? 0 : 0.6 + z / 1200)) % (height * 2);
                // Compensate for perspective so distant shapes do not crowd the centre.
                const depth = (camera.position.z - z) / camera.position.z;
                mesh.visible = wide || i < 8;
                mesh.position.set(x * width * depth * (wide ? 1 : 1.15), travel - height + Math.sin(t + i) * 12, z);
                mesh.rotation.set(t * 0.2 + i, t * 0.15 + i, 0);
            });

            renderer.render(scene, camera);
        });

        return () => {
            renderer.setAnimationLoop(null);
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', onMove);
            planes.forEach(({ el, texture, material }) => {
                el.classList.remove('ready');
                texture.dispose();
                material.dispose();
            });
            [blobGeo, planeGeo, ...shapes].forEach((g) => g.dispose());
            [blob, ...floaters.map((f) => f.mesh)].forEach((m) => m.material.dispose());
            renderer.dispose();
            renderer.domElement.remove();
            document.documentElement.classList.remove('webgl');
        };
    }, []);

    return <div ref={mount} className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />;
}