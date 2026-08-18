(() => {
  const revealItems = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); currentObserver.unobserve(entry.target); }
      });
    }, { threshold: .12 });
    revealItems.forEach((item) => observer.observe(item));
  }

  const matchToggle = document.querySelector('[data-match-toggle]');
  const matchDetails = document.querySelector('#match-details');
  if (matchToggle && matchDetails) {
    matchToggle.addEventListener('click', () => {
      const open = matchToggle.getAttribute('aria-expanded') === 'true';
      matchToggle.setAttribute('aria-expanded', String(!open));
      matchDetails.classList.toggle('is-open', !open);
      matchDetails.setAttribute('aria-hidden', String(open));
    });
  }

  const modal = document.querySelector('[data-modal]');
  const dialog = modal?.querySelector('.analysis-modal');
  const openButtons = document.querySelectorAll('[data-open-modal]');
  const closeButtons = document.querySelectorAll('[data-close-modal]');
  const dropzone = document.querySelector('[data-dropzone]');
  const fileInput = document.querySelector('[data-file-input]');
  const start = document.querySelector('[data-modal-start]');
  const progress = document.querySelector('[data-analysis-progress]');
  const complete = document.querySelector('[data-analysis-complete]');
  let lastFocused;
  let analysisTimer;
  const resetAnalysis = () => {
    clearTimeout(analysisTimer);
    start.hidden = false; progress.hidden = true; complete.hidden = true;
    progress.querySelectorAll('li').forEach((step, index) => step.classList.toggle('is-active', index === 0));
    if (fileInput) fileInput.value = '';
  };
  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true; document.body.style.overflow = ''; resetAnalysis(); lastFocused?.focus();
  };
  openButtons.forEach((button) => button.addEventListener('click', () => { lastFocused = document.activeElement; modal.hidden = false; document.body.style.overflow = 'hidden'; dialog.focus(); }));
  closeButtons.forEach((button) => button.addEventListener('click', closeModal));
  modal?.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
  dialog?.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusable = [...dialog.querySelectorAll('button, [href], input:not([disabled])')].filter((item) => !item.hidden && !item.closest('[hidden]'));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  const startAnalysis = () => {
    start.hidden = true; progress.hidden = false;
    const steps = [...progress.querySelectorAll('li')];
    let index = 0;
    const runStep = () => {
      steps.forEach((step, stepIndex) => { step.classList.toggle('is-active', stepIndex === index); step.classList.toggle('is-done', stepIndex < index); });
      if (index === steps.length - 1) {
        analysisTimer = setTimeout(() => { progress.hidden = true; complete.hidden = false; }, 650);
      } else { index += 1; analysisTimer = setTimeout(runStep, 650); }
    };
    runStep();
  };
  fileInput?.addEventListener('change', () => { if (fileInput.files?.length) startAnalysis(); });
  ['dragenter', 'dragover'].forEach((name) => dropzone?.addEventListener(name, (event) => { event.preventDefault(); dropzone.classList.add('is-dragover'); }));
  ['dragleave', 'drop'].forEach((name) => dropzone?.addEventListener(name, (event) => { event.preventDefault(); dropzone.classList.remove('is-dragover'); }));
  dropzone?.addEventListener('drop', (event) => { if (event.dataTransfer.files?.length) startAnalysis(); });
})();
