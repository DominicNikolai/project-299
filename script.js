const scene = document.querySelector('.scene');
const numParticles = 200;
const particles = [];
const trails = [];
let currentShape = 'sphere';
let speed = 1;
let size = 8;
let trailLength = 50;

// Create particles
for (let i = 0; i < numParticles; i++) {
  const particle = document.createElement('div');
  particle.className = 'particle';
  scene.appendChild(particle);
  particles.push(particle);

  const trail = document.createElement('div');
  trail.className = 'trail';
  scene.appendChild(trail);
  trails.push(trail);
}

// Controls
document.getElementById('speedControl').addEventListener('input', e => {
  speed = parseFloat(e.target.value);
});

document.getElementById('sizeControl').addEventListener('input', e => {
  size = parseInt(e.target.value);
  particles.forEach(p => {
    p.style.width = size + 'px';
    p.style.height = size + 'px';
  });
});

document.getElementById('trailControl').addEventListener('input', e => {
  trailLength = parseInt(e.target.value);
});

function changeShape(shape) {
  currentShape = shape;
  document
    .querySelectorAll('button')
    .forEach(btn => btn.classList.remove('active'));
  document
    .querySelector(`button[onclick="changeShape('${shape}')"]`)
    .classList.add('active');
}

function animate() {
  const time = Date.now() * 0.001 * speed;

  particles.forEach((particle, i) => {
    const t = i / numParticles;
    let x, y, z;

    switch (currentShape) {
      case 'sphere':
        const phi = Math.acos(-1 + 2 * t);
        const theta = Math.sqrt(numParticles * Math.PI) * phi;
        x = Math.cos(theta) * Math.sin(phi) * 100;
        y = Math.sin(theta) * Math.sin(phi) * 100;
        z = Math.cos(phi) * 100;
        break;

      case 'helix':
        x = Math.cos(t * Math.PI * 8 + time) * 100;
        y = (t - 0.5) * 200;
        z = Math.sin(t * Math.PI * 8 + time) * 100;
        break;

      case 'wave':
        x = (t - 0.5) * 200;
        y = Math.sin(t * 10 + time) * 100;
        z = Math.cos(t * 10 + time) * 100;
        break;

      case 'spiral':
        const angle = t * Math.PI * 10 + time;
        const radius = t * 150;
        x = Math.cos(angle) * radius;
        y = (t - 0.5) * 200;
        z = Math.sin(angle) * radius;
        break;

      case 'scatter':
        x = Math.sin(t * 100 + time) * 150;
        y = Math.cos(t * 50 + time * 2) * 150;
        z = Math.sin(t * 25 + time * 0.5) * 150;
        break;
    }

    const hue = (t * 360 + time * 50) % 360;
    particle.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;
    particle.style.background = `radial-gradient(circle at center, 
                    hsl(${hue}, 100%, 70%), 
                    transparent)`;
    particle.style.boxShadow = `0 0 ${size}px hsl(${hue}, 100%, 50%)`;

    if (i < numParticles - 1) {
      const nextParticle = particles[i + 1];
      const nextTransform = nextParticle.style.transform;
      const nextX = parseFloat(nextTransform.split('(')[1]);
      const nextY = parseFloat(nextTransform.split(',')[1]);
      const dx = nextX - x;
      const dy = nextY - y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx);

      trails[i].style.width = `${distance}px`;
      trails[
        i
      ].style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotate(${angle}rad)`;
      trails[i].style.opacity = Math.min(1, trailLength / 100);
    }
  });

  requestAnimationFrame(animate);
}

animate();

// Mouse interaction
document.addEventListener('mousemove', e => {
  const x = (e.clientX - window.innerWidth / 2) * 0.1;
  const y = (e.clientY - window.innerHeight / 2) * 0.1;
  scene.style.transform = `rotateX(${y}deg) rotateY(${x}deg)`;
});
