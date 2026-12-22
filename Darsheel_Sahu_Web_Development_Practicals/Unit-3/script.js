// Allow keyboard users to trigger the same visual interaction as mouse hover.
const card = document.getElementById('studentCard');
card.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    card.classList.toggle('selected');
  }
});
card.addEventListener('click', () => card.classList.toggle('selected'));
