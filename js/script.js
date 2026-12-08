const root = document.documentElement;
const toggleThemeButton = document.getElementById('toggle-theme-btn');
const themeLabel = document.getElementById('theme-label');
const paletteButton = document.getElementById('palette-btn');
const paletteName = document.getElementById('palette-name');

toggleThemeButton.addEventListener('click', function () {
  const isDarkMode = root.classList.toggle('dark-theme');

  toggleThemeButton.setAttribute('aria-pressed', String(isDarkMode));
  themeLabel.textContent = isDarkMode ? 'Modo claro' : 'Modo oscuro';
});

const palettes = [
  { name: 'Rosa suave', value: 'rose' },
  { name: 'Cítrico', value: 'citrus' },
  { name: 'Lila', value: 'lilac' }
];
let paletteIndex = 0;

paletteButton.addEventListener('click', function () {
  paletteIndex = (paletteIndex + 1) % palettes.length;
  const palette = palettes[paletteIndex];

  root.dataset.palette = palette.value;
  paletteName.textContent = palette.name;
});

const eye = document.querySelector('.eye-illustration');
const eyeGaze = document.querySelector('.eye-gaze');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (eye && eyeGaze && !reducedMotion.matches) {
  window.addEventListener('pointermove', function (event) {
    if (event.pointerType === 'touch') return;

    const bounds = eye.getBoundingClientRect();
    const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) / (bounds.width / 2);
    const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) / (bounds.height / 2);
    const x = Math.max(-10, Math.min(10, offsetX * 10));
    const y = Math.max(-7, Math.min(7, offsetY * 7));

    eyeGaze.style.transform = `translate(${x}px, ${y}px)`;
  });

  window.addEventListener('pointerout', function (event) {
    if (event.relatedTarget === null) {
      eyeGaze.style.transform = 'translate(0, 0)';
    }
  });
}
