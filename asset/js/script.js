const themeToggle = document.getElementById('themeToggle');
const printButton = document.getElementById('printButton');
const body = document.body;

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  document.documentElement.classList.toggle('dark');
  themeToggle.textContent = body.classList.contains('dark-mode')
    ? 'Modo claro'
    : 'Modo oscuro';
});

printButton.addEventListener('click', () => {
  window.print();
});