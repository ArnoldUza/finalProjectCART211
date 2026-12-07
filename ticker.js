document.addEventListener('DOMContentLoaded', () => {

  const bidA = document.querySelector('#bidA');
  const bidC = document.querySelector('#bidC');

  const guesses = [
    "you'll skip this",
    "you'll click next",
    "you'll stay 10 more seconds",
    "you'll press that again",
    "you'll come back tomorrow"
  ];

  const update = () => {
    const start = sessionStorage.getItem('start');
    let seconds = 0;
    if (start) {
      seconds = (Date.now() - start) / 1000;
    }

    const base = 0.02 + seconds * 0.002;
    const priceA = (base * (0.8 + Math.random() * 0.4)).toFixed(2);
    const priceC = (base * (0.8 + Math.random() * 0.4)).toFixed(2);
    const guessA = guesses[Math.floor(Math.random() * guesses.length)];
    const guessC = guesses[Math.floor(Math.random() * guesses.length)];

    bidA.textContent = 'Brand A bids $' + priceA + ' that ' + guessA;
    bidC.textContent = 'Brand C bids $' + priceC + ' that ' + guessC;
  };

  update();
  setInterval(update, 4000);

});