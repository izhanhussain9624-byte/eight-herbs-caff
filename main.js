// Three.js, GSAP and ScrollTrigger are available globally from CDM

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Scene Setup
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0xf7b733, 1.5);
pointLight1.position.set(5, 5, 5);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0x4CAF50, 1.5);
pointLight2.position.set(-5, -5, 5);
scene.add(pointLight2);

// Elements (The 8 Herbs concept)
const herbs = [];
const herbColors = [0x4CAF50, 0x8BC34A, 0xCDDC39, 0xFFEB3B, 0xFFC107, 0xFF9800, 0xFF5722, 0x795548];

for (let i = 0; i < 8; i++) {
    const geometry = new THREE.IcosahedronGeometry(Math.random() * 0.4 + 0.1, 0);
    const material = new THREE.MeshStandardMaterial({
        color: herbColors[i],
        flatShaping: true,
        metalness: 0.3,
        roughness: 0.4,
        transparent: true,
        opacity: 0.9
    });
    const herb = new THREE.Mesh(geometry, material);
    
    // Position on a circle around center
    const angle = (i / 8) * Math.PI * 2;
    const radius = 3;
    herb.position.set(
        Math.cos(angle) * (radius + (Math.random() - 0.5) * 5),
        Math.sin(angle) * (radius + (Math.random() - 0.5) * 5),
        (Math.random() - 0.5) * 5
    );
    
    // Smooth floating animation
    gsap.to(herb.position, {
        y: herb.position.y + 0.5,
        duration: 2 + Math.random() * 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });
    
    scene.add(herb);
    herbs.push(herb);
}

// Background Particles
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 800;
const posArray = new Float32Array(particlesCount * 3);

for(let i=0; i<particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 25;
}
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.015,
    color: 0xffffff,
    transparent: true,
    opacity: 0.6
});
const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particleMesh);

camera.position.z = 8;

// Mouse Interaction
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (e) => {
    // Normalizing coordinates (-0.5 to 0.5)
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
});

// Animation Loop
const animate = () => {
    requestAnimationFrame(animate);

    // Subtle rotation of whole scene
    scene.rotation.y += 0.002;
    scene.rotation.z += 0.001;

    // Herbic rotation and follow mouse shift
    herbs.forEach((herb) => {
        herb.rotation.x += 0.01;
        herb.rotation.y += 0.01;
        
        // Tilt reaction to mouse
        herb.rotation.z += (mouseX * 0.1 - herb.rotation.z) * 0.05;
    });

    // Particle subtle movement
    particleMesh.rotation.y += 0.0005 + (mouseX * 0.01);
    particleMesh.rotation.x += 0.0005 + (mouseY * 0.01);

    renderer.render(scene, camera);
};

animate();

// Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Entry GSAP Animations
gsap.from(".hero-content > *", {
    opacity: 0,
    y: 100,
    stagger: 0.2,
    duration: 1.5,
    ease: "power4.out",
    delay: 0.5
});

// Parallax effects on scroll
gsap.to(".hero-content", {
    scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true
    },
    y: -300,
    opacity: 0.2
});

// Card animations
const cards = document.querySelectorAll('.card');
cards.forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 100,
        rotation: 5,
        duration: 1,
        ease: "power3.out",
        delay: index * 0.15
    });
});

// Highlight Section Title
gsap.from(".highlights-section h2", {
    scrollTrigger: {
        trigger: ".highlights-section h2",
        start: "top 90%"
    },
    opacity: 0,
    x: -100,
    duration: 1.2,
    ease: "power3.out"
});

// Glass Card About
gsap.from(".glass-card", {
    scrollTrigger: {
        trigger: ".glass-card",
        start: "top 80%"
    },
    opacity: 0,
    scale: 0.8,
    duration: 1.5,
    ease: "elastic.out(1, 0.75)"
});
