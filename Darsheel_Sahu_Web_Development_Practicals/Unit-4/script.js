const first = document.getElementById('num1');
const second = document.getElementById('num2');
const result = document.getElementById('result');
const feedback = document.getElementById('feedback');
function getNumbers(){
  if(first.value.trim()==='' || second.value.trim()===''){feedback.textContent='Please enter both numbers first.';return null;}
  return [Number(first.value),Number(second.value)];
}
function display(value){result.textContent=Number.isFinite(value)?String(Number(value.toFixed(8))):'Error';feedback.textContent='Calculation completed successfully.';}
function add(a,b){return a+b;}
function subtract(a,b){return a-b;}
function multiply(a,b){return a*b;}
function divide(a,b){if(b===0){result.textContent='—';feedback.textContent='Cannot divide by zero. Enter a non-zero second number.';return null;}return a/b;}
document.querySelectorAll('[data-op]').forEach(button=>button.addEventListener('click',()=>{
  const numbers=getNumbers();if(!numbers)return;const [a,b]=numbers;let answer;
  switch(button.dataset.op){case 'add':answer=add(a,b);break;case 'subtract':answer=subtract(a,b);break;case 'multiply':answer=multiply(a,b);break;case 'divide':answer=divide(a,b);if(answer===null)return;break;}display(answer);
}));
document.getElementById('clear').addEventListener('click',()=>{first.value='';second.value='';result.textContent='0';feedback.textContent='Enter two numbers to get started.';});
