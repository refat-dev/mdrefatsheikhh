"use strict";
/**
 * Compiled equivalent of src/main.ts — this is the file index.html loads.
 * Regenerate with `npm run build` (tsc). Uses the global THREE from CDN.
 */
const CONFIG = {
    radius: 11,
    offsetY: -9.4,
    cameraZ: 16,
    rotationSpeed: 0.032,
    // Night-time: sun mostly behind the planet, thin dawn terminator on the right limb.    sunDirection: new THREE.Vector3(1.35, 0.18, -0.55).normalize(),
    textures: {
        day: 'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg',
        night: 'https://unpkg.com/three-globe/example/img/earth-night.jpg',
        clouds: 'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_clouds_1024.png',
    },
};
function createAtmosphere(radius, power, strength, side) {
    const material = new THREE.ShaderMaterial({
        uniforms: {
            c: { value: new THREE.Color(0x35b6ff) },
            p: { value: power },
            s: { value: strength },
        },
        vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal);' +
            ' gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: 'uniform vec3 c; uniform float p; uniform float s; varying vec3 vN;' +
            'void main(){ float f = pow(1.0 - abs(vN.z), p); gl_FragColor = vec4(c, 1.0) * f * s; }',
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        side,
    });
    return new THREE.Mesh(new THREE.SphereGeometry(radius, 72, 72), material);
}
function createStarfield(count) {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const r = 90 + Math.random() * 80;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.cos(phi);
        positions[i * 3 + 2] = -Math.abs(r * Math.sin(phi) * Math.sin(theta)) - 20;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
        color: 0xcfe6ff,
        size: 0.85,
        sizeAttenuation: true,
        transparent: true,
        opacity: 1,
    });
    return new THREE.Points(geometry, material);
}
function initEarthScene(canvas, config) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 300);
    camera.position.set(0, 1.4, config.cameraZ);
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    const dayTex = loader.load(config.textures.day);
    const nightTex = loader.load(config.textures.night);
    const cloudTex = loader.load(config.textures.clouds);
    const earthGroup = new THREE.Group();
    earthGroup.position.y = config.offsetY;
    scene.add(earthGroup);
    const uniforms = {
        dayMap: { value: dayTex },
        nightMap: { value: nightTex },
        sunDirection: { value: config.sunDirection },
    };
    const earthMaterial = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: [
            'varying vec2 vUv;',
            'varying vec3 vNormal;',
            'void main() {',
            '  vUv = uv;',
            '  vNormal = normalize(mat3(modelMatrix) * normal);',
            '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
            '}',
        ].join('\n'),
        fragmentShader: [
            'uniform sampler2D dayMap;',
            'uniform sampler2D nightMap;',
            'uniform vec3 sunDirection;',
            'varying vec2 vUv;',
            'varying vec3 vNormal;',
            'void main() {',
            '  float intensity = dot(normalize(vNormal), sunDirection);',
            '  float mixAmt = smoothstep(-0.04, 0.2, intensity);',
            '  vec3 day = texture2D(dayMap, vUv).rgb * (0.35 + 0.85 * max(intensity, 0.0));',
            '  vec3 night = texture2D(nightMap, vUv).rgb * 2.0;',
            '  vec3 col = mix(night, day, mixAmt);',
            '  float terminator = smoothstep(0.28, 0.0, abs(intensity - 0.02));',
            '  col += vec3(1.0, 0.45, 0.18) * terminator * 0.3;',
            '  gl_FragColor = vec4(col, 1.0);',
            '}',
        ].join('\n'),
    });
    const earth = new THREE.Mesh(new THREE.SphereGeometry(config.radius, 96, 96), earthMaterial);
    earthGroup.add(earth);
    const clouds = new THREE.Mesh(new THREE.SphereGeometry(config.radius + 0.14, 72, 72), new THREE.MeshLambertMaterial({
        map: cloudTex,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
    }));
    earthGroup.add(clouds);
    scene.add(new THREE.AmbientLight(0x5a76b8, 0.38));
    const sun = new THREE.DirectionalLight(0xbfd4ff, 0.9);
    sun.position.copy(config.sunDirection).multiplyScalar(60);
    scene.add(sun);
    earthGroup.add(createAtmosphere(config.radius + 0.28, 3.2, 1.3, THREE.FrontSide));
    earthGroup.add(createAtmosphere(config.radius + 1.15, 4.5, 1.65, THREE.BackSide));
    scene.add(createStarfield(4200));
    const state = {
        dragging: false,
        lastX: 0,
        lastY: 0,
        velocityY: 0,
        targetTilt: 0,
        tilt: 0,
        mouseX: 0,
        mouseY: 0,
        cameraX: 0,
        cameraY: 0,
    };
    canvas.addEventListener('pointerdown', (e) => {
        state.dragging = true;
        state.lastX = e.clientX;
        state.lastY = e.clientY;
    });
    window.addEventListener('pointerup', () => {
        state.dragging = false;
    });
    window.addEventListener('pointermove', (e) => {
        state.mouseX = e.clientX / innerWidth - 0.5;
        state.mouseY = e.clientY / innerHeight - 0.5;
        if (!state.dragging)
            return;
        state.velocityY = (e.clientX - state.lastX) * 0.00022;
        earth.rotation.y += (e.clientX - state.lastX) * 0.005;
        state.targetTilt = Math.max(-0.35, Math.min(0.35, state.targetTilt + (e.clientY - state.lastY) * 0.002));
        state.lastX = e.clientX;
        state.lastY = e.clientY;
    }, { passive: true });
    const resize = () => {
        renderer.setSize(innerWidth, innerHeight);
        camera.aspect = innerWidth / innerHeight;
        camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', resize);
    resize();
    const clock = new THREE.Clock();
    const animate = () => {
        requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        if (!state.dragging) {
            earth.rotation.y += dt * config.rotationSpeed + state.velocityY;
            state.velocityY *= 0.94;
        }
        clouds.rotation.y = earth.rotation.y * 1.12 + performance.now() * 0.000004;
        state.tilt += (state.targetTilt - state.tilt) * 0.05;
        earthGroup.rotation.x = state.tilt;
        state.cameraX += (state.mouseX * 2.2 - state.cameraX) * 0.04;
        state.cameraY += (-state.mouseY * 1.4 - state.cameraY) * 0.04;
        camera.position.x = state.cameraX;
        camera.position.y = 1.4 + state.cameraY;
        camera.lookAt(0, -0.6, 0);
        renderer.render(scene, camera);
    };
    animate();
}
const canvas = document.getElementById('scene');
if (canvas) {
    initEarthScene(canvas, CONFIG);
}
