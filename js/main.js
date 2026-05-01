// Import confetti from CDN dynamically
const loadConfetti = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js';
    script.onload = () => resolve(window.confetti);
    document.head.appendChild(script);
  });
};

document.addEventListener('DOMContentLoaded', async () => {
  const buyButtons = document.querySelectorAll('.buy-now-btn, .hero-buy-btn');
  const popupOverlay = document.getElementById('checkout-popup');
  const closePopup = document.getElementById('close-popup');
  const confetti = await loadConfetti();

  // Randomize primary colors
  const setRandomPrimaryColor = () => {
    const hue = Math.floor(Math.random() * 360);
    // Use HSL for vibrant, consistent saturation and lightness
    const primary = `hsl(${hue}, 80%, 50%)`;
    const primaryDark = `hsl(${hue}, 80%, 40%)`;
    
    document.documentElement.style.setProperty('--primary', primary);
    document.documentElement.style.setProperty('--primary-dark', primaryDark);
    
    return primary;
  };

  const currentPrimary = setRandomPrimaryColor();

  const openCheckout = () => {
    // Trigger confetti
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: [currentPrimary, '#ffffff']
    });

    // Open Popup
    popupOverlay.style.display = 'flex';
    document.body.classList.add('popup-open');
  };

  buyButtons.forEach(btn => {
    btn.addEventListener('click', openCheckout);
  });

  closePopup.addEventListener('click', () => {
    popupOverlay.style.display = 'none';
    document.body.classList.remove('popup-open');
  });

  // Close on overlay click
  popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) {
      popupOverlay.style.display = 'none';
      document.body.classList.remove('popup-open');
    }
  });
});
