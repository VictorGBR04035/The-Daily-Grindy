const container = document.body

for (let i = 0; i < 8; i++) {
  const particle = document.createElement('div');

  particle.className = 'coffee-particle';
  particle.style.left = Math.random() * 100 + '%';
  particle.style.top = Math.random() * 100 + '%';
  particle.style.animationDelay = Math.random() * 20 + 's';
  particle.style.animationDuration = (15 + Math.random() * 20) + 's';
  particle.style.opacity = 0.3 + Math.random() * 0.4;
  particle.style.transform = 'scale(' + (0.5 + Math.random() * 1) + ')';
  container.appendChild(particle);
}
