/* ═══════════════════════════════════════════════
   Instituto Peruano de Medicina Holística
   Animación suave de aparición al hacer scroll
═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.service-card, .benefit-card, .pricing-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
});
