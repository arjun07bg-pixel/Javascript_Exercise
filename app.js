import { add, subtract, multiply, divide } from './main.js';
import logResult from './main.js';

const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const operator = document.getElementById("operator");
const resultDisplay = document.getElementById("result");

function calculate() {
  const num1 = parseInt(num1Input.value);
  const num2 = parseInt(num2Input.value);
  const op = operator.value;


  if (isNaN(num1) || isNaN(num2)) {
    resultDisplay.innerText = "Please enter numbers";
    return;
  }

  let result;


  switch (op) {
    case "+":
      result = add(num1, num2);
      break;
    case "-":
      result = subtract(num1, num2);
      break;
    case "*":
      result = multiply(num1, num2);
      break;
    case "/":
      result = divide(num1, num2);
      break;
    default:
      result = "Invalid operator";
  }

  resultDisplay.innerText = "Result: " + result;

  
  logResult(result);
}


document.getElementById("calcBtn").addEventListener("click", calculate);