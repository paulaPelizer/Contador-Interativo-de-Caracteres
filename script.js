(function () {
  'use strict';

  const textarea = document.getElementById('texto');
  const contador = document.getElementById('contador');
  const limit = Number(contador.dataset.limit) || 50;

  function update() {
    // conta caracteres
    const length = [...textarea.value].length; 
    contador.textContent = String(length);

    const ok = length <= limit;
    contador.classList.toggle('ok', ok);
    contador.classList.toggle('limit', !ok);
  }

  textarea.addEventListener('input', update);
  textarea.addEventListener('compositionend', update);
  update(); 
})();