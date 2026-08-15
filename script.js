// ============================================
// NEXUS - 3D INTERACTIVE WEBSITE
// Advanced Three.js Implementation
// ============================================

// Global variables
let scrollProgress = 0;
const scenes = {};
const renderers = {};
const cameras = {};
let mouseX = 0;
let mouseY = 0;

// ============================================
// SCENE 1: HERO SECTION - Rotating Orb with Particles
// ============================================

function initHeroScene() {
    const container = document.getElementById('hero-3d-container');
    
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    
    // Store for later use
    scenes.hero = scene;
    renderers.hero = renderer;
    cameras.hero = camera;
    
    camera.position.z = 8;
    
    // Create main sphere
    const sphereGeometry = new THREE.IcosahedronGeometry(3, 4);
    const sphereMaterial = new THREE.MeshPhongMaterial({
        color: 0x00d4ff,
        emissive: 0x006688,
        shininess: 100,
        wireframe: false
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(sphere);
    
    // Create wireframe overlay
    const wireframeGeometry = new THREE.IcosahedronGeometry(3.1, 4);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
        color: 0x00d4ff,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });
    const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    scene.add(wireframe);
    
    // Create particle system
    const particleCount = 500;
    const particleGeometry = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 20;
        posArray[i + 1] = (Math.random() - 0.5) * 20;
        posArray[i + 2] = (Math.random() - 0.5) * 20;
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.1,
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.6
    });
    
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight1 = new THREE.PointLight(0x00d4ff, 2);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0xff006e, 1.5);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);
    
    // Animation loop
    function animateHero() {
        requestAnimationFrame(animateHero);
        
        sphere.rotation.x += 0.002;
        sphere.rotation.y += 0.003;
        wireframe.rotation.x -= 0.001;
        wireframe.rotation.y -= 0.002;
        
        // Particle animation
        const positions = particleGeometry.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] += (Math.random() - 0.5) * 0.1;
            positions[i * 3 + 1] += (Math.random() - 0.5) * 0.1;
            
            if (positions[i * 3] > 10) positions[i * 3] = -10;
            if (positions[i * 3] < -10) positions[i * 3] = 10;
            if (positions[i * 3 + 1] > 10) positions[i * 3 + 1] = -10;
            if (positions[i * 3 + 1] < -10) positions[i * 3 + 1] = 10;
        }
        particleGeometry.attributes.position.needsUpdate = true;
        
        // Mouse interaction
        sphere.rotation.x += mouseY * 0.0001;
        sphere.rotation.y += mouseX * 0.0001;
        
        renderer.render(scene, camera);
    }
    animateHero();
    
    // Handle resize
    window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });
}

// ============================================
// SCENE 2: VISION SECTION - Floating Cube Network
// ============================================

function initVisionScene() {
    const container = document.getElementById('vision-3d-container');
    if (!container) return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    
    scenes.vision = scene;
    renderers.vision = renderer;
    cameras.vision = camera;
    
    camera.position.z = 6;
    
    // Create multiple rotating cubes
    const cubes = [];
    for (let i = 0; i < 5; i++) {
        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = new THREE.MeshPhongMaterial({
            color: new THREE.Color().setHSL(0.6 + i * 0.05, 1, 0.5),
            emissive: new THREE.Color().setHSL(0.6 + i * 0.05, 1, 0.3),
            shininess: 100
        });
        const cube = new THREE.Mesh(geometry, material);
        
        cube.position.x = (Math.random() - 0.5) * 8;
        cube.position.y = (Math.random() - 0.5) * 8;
        cube.position.z = (Math.random() - 0.5) * 4;
        
        cube.rotation.x = Math.random() * Math.PI;
        cube.rotation.y = Math.random() * Math.PI;
        cube.velocity = {
            x: (Math.random() - 0.5) * 0.02,
            y: (Math.random() - 0.5) * 0.02,
            z: (Math.random() - 0.5) * 0.02
        };
        
        cubes.push(cube);
        scene.add(cube);
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0x6400ff, 2);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);
    
    // Animation loop
    function animateVision() {
        requestAnimationFrame(animateVision);
        
        cubes.forEach((cube, index) => {
            cube.rotation.x += cube.velocity.x;
            cube.rotation.y += cube.velocity.y;
            
            cube.position.x += cube.velocity.x;
            cube.position.y += cube.velocity.y;
            
            // Bounce effect
            if (Math.abs(cube.position.x) > 4) cube.velocity.x *= -1;
            if (Math.abs(cube.position.y) > 4) cube.velocity.y *= -1;
        });
        
        renderer.render(scene, camera);
    }
    animateVision();
    
    window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });
}

// ============================================
// SCENE 3: TECHNOLOGY SECTION - Torus Knot
// ============================================

function initTechScene() {
    const container = document.getElementById('tech-3d-container');
    if (!container) return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = false; // Disable shadow maps for better performance
    container.appendChild(renderer.domElement);
    
    scenes.tech = scene;
    renderers.tech = renderer;
    cameras.tech = camera;
    
    camera.position.z = 8;
    
    // Create torus knot with optimized segments (reduced from 100 to 50)
    const geometry = new THREE.TorusKnotGeometry(2, 0.6, 50, 12);
    geometry.computeVertexNormals();
    
    const material = new THREE.MeshPhongMaterial({
        color: 0xff006e,
        emissive: 0x660033,
        shininess: 80,
        wireframe: false,
        flatShading: false
    });
    const torusKnot = new THREE.Mesh(geometry, material);
    scene.add(torusKnot);
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xff006e, 2);
    pointLight.position.set(8, 8, 8);
    scene.add(pointLight);
    
    // Animation loop with frame optimization
    let frameCount = 0;
    function animateTech() {
        requestAnimationFrame(animateTech);
        frameCount++;
        
        torusKnot.rotation.x += 0.002;
        torusKnot.rotation.y += 0.003;
        
        // Smooth scale pulse
        const scale = 1 + Math.sin(Date.now() * 0.0008) * 0.08;
        torusKnot.scale.set(scale, scale, scale);
        
        renderer.render(scene, camera);
    }
    animateTech();
    
    window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });
}

// ============================================
// SCENE 4: FUTURE SECTION - Octahedron with Particles
// ============================================

function initFutureScene() {
    const container = document.getElementById('future-3d-container');
    if (!container) return;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    
    scenes.future = scene;
    renderers.future = renderer;
    cameras.future = camera;
    
    camera.position.z = 6;
    
    // Create octahedron
    const geometry = new THREE.OctahedronGeometry(2, 2);
    const material = new THREE.MeshPhongMaterial({
        color: 0x00d4ff,
        emissive: 0x006688,
        shininess: 100,
        flatShading: true
    });
    const octahedron = new THREE.Mesh(geometry, material);
    scene.add(octahedron);
    
    // Create floating particles around it
    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        const radius = 3 + Math.random() * 2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        
        posArray[i] = radius * Math.sin(phi) * Math.cos(theta);
        posArray[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
        posArray[i + 2] = radius * Math.cos(phi);
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.08,
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.8
    });
    
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0x00d4ff, 2);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);
    
    // Animation loop
    function animateFuture() {
        requestAnimationFrame(animateFuture);
        
        octahedron.rotation.x += 0.003;
        octahedron.rotation.y += 0.004;
        particles.rotation.x += 0.0005;
        particles.rotation.y += 0.0008;
        
        renderer.render(scene, camera);
    }
    animateFuture();
    
    window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });
}

// ============================================
// SCROLL ANIMATIONS & INTERACTIONS
// ============================================

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = scrollTop / docHeight;
});

window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
});

// ============================================
// SCROLL OBSERVER FOR ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.section-title, .exp-card, .tech-spec').forEach(el => {
    observer.observe(el);
});

// ============================================
// CARD INTERACTIONS
// ============================================

const expCards = document.querySelectorAll('.exp-card');
expCards.forEach((card, index) => {
    card.addEventListener('mouseenter', () => {
        expCards.forEach((c, i) => {
            if (i !== index) {
                c.style.opacity = '0.4';
                c.style.filter = 'blur(2px)';
            }
        });
    });
    
    card.addEventListener('mouseleave', () => {
        expCards.forEach(c => {
            c.style.opacity = '1';
            c.style.filter = 'blur(0)';
        });
    });
});

// ============================================
// SMOOTH SCROLL NAVIGATION
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============================================
// BUTTON INTERACTIONS
// ============================================

document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// ============================================
// INITIALIZE ALL SCENES
// ============================================

let scenesInitialized = {
    hero: false,
    vision: false,
    tech: false,
    future: false
};

window.addEventListener('load', () => {
    // Initialize hero scene immediately
    setTimeout(() => {
        initHeroScene();
        scenesInitialized.hero = true;
    }, 50);
    
    // Stagger other scene initialization for better performance
    setTimeout(() => {
        initVisionScene();
        scenesInitialized.vision = true;
    }, 400);
    
    // Pre-initialize tech scene before user scrolls there
    setTimeout(() => {
        initTechScene();
        scenesInitialized.tech = true;
    }, 800);
    
    setTimeout(() => {
        initFutureScene();
        scenesInitialized.future = true;
    }, 1200);
});

// Pre-load tech scene when user scrolls towards it
window.addEventListener('scroll', () => {
    if (!scenesInitialized.tech) {
        const techSection = document.getElementById('technology');
        if (techSection) {
            const rect = techSection.getBoundingClientRect();
            if (rect.top < window.innerHeight * 2) {
                initTechScene();
                scenesInitialized.tech = true;
            }
        }
    }
}, { once: false });

// Reinitialize on page resize with debounce
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Scenes auto-resize through their own listeners
    }, 250);
});