let score = 0;
let total = 0;
let answers = {};

function check(id, btn, correct) {
  if (answers[id]) return;
  answers[id] = true;
  total++;
  document.getElementById('total').textContent = total;
  if (correct) {
    score++;
    btn.style.background = 'green';
    btn.style.color = 'white';
    btn.textContent = 'صح ✔';
  } else {
    btn.style.background = 'red';
    btn.style.color = 'white';
    btn.textContent = 'غلط ✘';
  }
  document.getElementById('score').textContent = score;
}

function resetQuiz() {
  score = 0;
  total = 0;
  answers = {};
  document.getElementById('score').textContent = 0;
  document.getElementById('total').textContent = 0;
  document.querySelectorAll('button').forEach(b => {
    if (b.textContent.includes('صح') || b.textContent.includes('غلط')) {
      b.style.background = '';
      b.style.color = '';
      b.textContent = b.textContent.replace(' صح ✔', '').replace(' غلط ✘', '');
    }
  });
}
