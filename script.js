document.addEventListener("DOMContentLoaded", () => {
  const starsContainer = document.getElementById('stars');

  // Add 200 random twinkling stars in second section only
  for (let i = 0; i < 200; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.top = Math.random() * 100 + '%';
    star.style.left = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    starsContainer.appendChild(star);
  }
});
