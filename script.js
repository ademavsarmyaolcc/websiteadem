const sunriseButton = document.querySelector('#sunrise-button');
const buttonLabel = document.querySelector('#button-label');
const buttonHint = document.querySelector('#button-hint');
const sunArt = document.querySelector('.sun-art');

sunriseButton.addEventListener('click', () => {
  sunArt.classList.remove('is-rising');
  // Restart the CSS keyframes so each click gives the sun a fresh rise.
  void sunArt.offsetWidth;
  sunArt.classList.add('is-rising');

  sunriseButton.setAttribute('aria-pressed', 'true');
  buttonLabel.textContent = 'A little more light';
  buttonHint.textContent = 'There it is — a fresh start.';
});

sunArt.addEventListener('animationend', (event) => {
  if (event.animationName === 'rise-and-glow') {
    sunArt.classList.remove('is-rising');
    sunriseButton.setAttribute('aria-pressed', 'false');
    buttonLabel.textContent = 'Let the sun rise';
  }
});
