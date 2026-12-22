const screen = document.getElementById('screen');
let current = '0';     // number on the screen
let previous = null;   // first number
let operator = null;   // + − × ÷
let startNew = false;  // next digit starts a new number

function calculate(a, b, op) {
  if (op === '+') return a + b;
  if (op === '−') return a - b;
  if (op === '×') return a * b;
  return b === 0 ? NaN : a / b;
}

function format(number) {
  if (!Number.isFinite(number)) return 'Error';
  return String(Number(number.toPrecision(12)));
}

function press(key) {
  if (key === 'C' || current === 'Error') {
    current = '0';
    previous = operator = null;
    startNew = false;
    if (key === 'C') return;
  }

  if (/^[0-9.]$/.test(key)) {
    if (startNew) { current = '0'; startNew = false; }
    if (key === '.' && current.includes('.')) return;
    current = current === '0' && key !== '.' ? key : current + key;
  } else if (key === '⌫') {
    if (!startNew) current = current.slice(0, -1) || '0';
  } else {
    // an operator or =
    if (operator && !startNew) {
      current = format(calculate(previous, Number(current), operator));
    }
    previous = Number(current);
    operator = key === '=' ? null : key;
    startNew = true;
  }
}

document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => {
    press(button.textContent);
    screen.textContent = current;
  });
});
