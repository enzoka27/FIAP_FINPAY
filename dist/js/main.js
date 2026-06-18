// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const bars = menuBtn?.querySelectorAll('span');

menuBtn?.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');

  mobileMenu.classList.toggle('hidden');

  if (!isOpen) {
    bars[0]?.classList.add('rotate-45', 'translate-y-2');
    bars[1]?.classList.add('opacity-0');
    bars[2]?.classList.add('-rotate-45', '-translate-y-2', 'w-6');
  } else {
    bars[0]?.classList.remove('rotate-45', 'translate-y-2');
    bars[1]?.classList.remove('opacity-0');
    bars[2]?.classList.remove('-rotate-45', '-translate-y-2', 'w-6');
  }
});

// Fecha o menu ao clicar em qualquer link interno
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    bars[0]?.classList.remove('rotate-45', 'translate-y-2');
    bars[1]?.classList.remove('opacity-0');
    bars[2]?.classList.remove('-rotate-45', '-translate-y-2', 'w-6');
  })
});