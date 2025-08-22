
// === ЗАВДАННЯ 1 ===
document.getElementById('startHourTimer').addEventListener('click', () => {
  let minutesLeft = 60;
  const timerDisplay = document.getElementById('timer1');
  const messageDisplay = document.getElementById('message1');

  timerDisplay.textContent = `Залишилось: ${minutesLeft} хвилин`;
  messageDisplay.textContent = '';

  const interval = setInterval(() => {
    minutesLeft--;
    timerDisplay.textContent = `Залишилось: ${minutesLeft} хвилин`;

    if (minutesLeft === 30) {
      messageDisplay.innerHTML = '<span class="warning">⏳ Увага! Залишилось менше половини часу!</span>';
    }

    if (minutesLeft <= 0) {
      clearInterval(interval);
      timerDisplay.textContent = 'Час вийшов!';
    }
  }, 1000 * 60); // 1 хвилина (для тесту можна поставити 1000)
});


// === ЗАВДАННЯ 2 ===
document.getElementById('startFastTimer').addEventListener('click', () => {
  const timerDisplay = document.getElementById('timer2');
  const startBtn = document.getElementById('startFastTimer');

  let timeLeft = 30000; // 30 000 мс = 30 сек
  const startTime = Date.now();

  startBtn.disabled = true;
  timerDisplay.classList.remove('animate');

  const interval = setInterval(() => {
    const now = Date.now();
    timeLeft = 30000 - (now - startTime);

    if (timeLeft <= 0) {
      clearInterval(interval);
      timerDisplay.textContent = '0.000 сек';
      timerDisplay.classList.remove('animate');
      startBtn.disabled = false;
      return;
    }

    const seconds = (timeLeft / 1000).toFixed(3);
    timerDisplay.textContent = `${seconds} сек`;

    if (timeLeft <= 10000) {
      timerDisplay.classList.add('animate');
    }
  }, 30); // оновлення ~30 мс
});
