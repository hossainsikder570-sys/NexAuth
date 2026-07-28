const crypto = require('crypto');

const operators = ['+', '-', '*'];

function generate(difficulty) {
  let a, b, op;

  switch (difficulty) {
    case 'easy':
      a = crypto.randomInt(1, 10);
      b = crypto.randomInt(1, 10);
      op = '+';
      break;
    case 'hard':
      a = crypto.randomInt(10, 100);
      b = crypto.randomInt(10, 50);
      op = operators[crypto.randomInt(0, 3)];
      break;
    default:
      a = crypto.randomInt(5, 30);
      b = crypto.randomInt(5, 20);
      op = operators[crypto.randomInt(0, 2)];
  }

  let answer;
  switch (op) {
    case '+': answer = a + b; break;
    case '-': answer = a - b; break;
    case '*': answer = a * b; break;
  }

  const question = `What is ${a} ${op} ${b}?`;

  return { question, answer: answer.toString() };
}

module.exports = { generate };
