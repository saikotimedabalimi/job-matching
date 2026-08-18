(() => {
  const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let entered = [];
  let timeout;
  const toast = document.querySelector('[data-toast]');
  document.addEventListener('keydown', (event) => {
    if (event.target.matches('input, select, textarea')) return;
    entered.push(event.key);
    entered = entered.slice(-code.length);
    if (code.every((key, index) => key === entered[index])) {
      toast.classList.add('is-visible');
      clearTimeout(timeout);
      timeout = setTimeout(() => toast.classList.remove('is-visible'), 4800);
      entered = [];
    }
  });
})();
