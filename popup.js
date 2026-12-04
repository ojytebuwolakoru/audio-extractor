'use strict';
const formats = document.querySelectorAll('.format');
let selection = 'MP3';
formats.forEach(tab => tab.addEventListener('click', () => {
  selection = tab.dataset.type;
  formats.forEach(item => { const on = item === tab; item.classList.toggle('chosen', on); item.setAttribute('aria-pressed', String(on)); });
  document.querySelector('#quality').disabled = selection === 'WAV';
  document.querySelector('[data-demo-status]').textContent = selection === 'WAV' ? 'WAV uses uncompressed 16-bit PCM.' : selection + ' is selected.';
}));
document.querySelector('[data-demo-primary]').addEventListener('click', () => {
  const quality = selection === 'WAV' ? '16-bit PCM' : document.querySelector('#quality').value;
  document.querySelector('[data-demo-status]').textContent = 'Demo selection: ' + selection + ' · ' + quality + '. No audio was processed.';
});
