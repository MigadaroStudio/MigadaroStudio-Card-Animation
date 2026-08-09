const container = document.getElementById('cardContainer');
const card = container.querySelector('.card');
const glare = container.querySelector('.glare');

// Désactive le flottement automatique au survol de la souris
container.addEventListener('mouseenter', () => {
    container.style.animation = 'none';
    card.style.transition = 'none';
});

// Suivi 3D dynamique de la souris
container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Inclinaison de la carte
    const rotateX = ((y - centerY) / centerY) * -18;
    const rotateY = ((x - centerX) / centerX) * 18;
    
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    
    // Déplacement du reflet brillant
    glare.style.transform = `translate(${x - rect.width}px, ${y - rect.height}px)`;
});

// Réinitialisation douce au départ de la souris
container.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.6s ease';
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    glare.style.transform = 'translate(-100%, -100%)';
    
    // Réactive l'animation de flottement fluide après un court délai
    setTimeout(() => {
        container.style.animation = 'float 4s ease-in-out infinite';
    }, 600);
});