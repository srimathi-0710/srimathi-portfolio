// Filter the cards: All / Product / Build
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.card');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.classList.toggle('active', c === chip));
    cards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.type !== filter;
    });
  });
});

// Copy email button
const copyButton = document.getElementById('copy-email');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      copyButton.textContent = 'Email copied';
    } catch (error) {
      copyButton.textContent = 'Copy failed';
    }
  });
}
