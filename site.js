const explorer = document.querySelector('[data-explorer]');
if (explorer) {
  const controls = [...explorer.querySelectorAll('[data-step]')];
  const views = [...explorer.querySelectorAll('[data-panel]')];
  const select = (button) => {
    controls.forEach((control) => control.setAttribute('aria-pressed', String(control === button)));
    views.forEach((view) => { view.hidden = view.id !== button.getAttribute('aria-controls'); });
    explorer.dataset.active = button.dataset.step;
  };
  controls.forEach((button, i) => {
    button.addEventListener('click', () => select(button));
    button.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const j = event.key === 'Home' ? 0 : event.key === 'End' ? controls.length - 1
        : (i + (event.key === 'ArrowRight' ? 1 : -1) + controls.length) % controls.length;
      controls[j].focus();
      select(controls[j]);
    });
  });
  select(controls[0]);
  explorer.querySelector('[data-controls]').hidden = false;
}
