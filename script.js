// Déplacement doux des visuels réels dans les études de cas.
if (!reduce && window.matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.project-image-wrap').forEach(wrap => {
    const frame = wrap.querySelector('.image-frame');
    wrap.addEventListener('pointermove', e => {
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      frame.style.transform = `perspective(1200px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg) translateY(-4px)`;
    });
    wrap.addEventListener('pointerleave', () => { frame.style.transform = ''; });
  });
}
