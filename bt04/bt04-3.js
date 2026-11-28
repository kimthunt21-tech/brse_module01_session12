let a = 0;
let b = 1;
let result = "";

for (let i = 1; i <= 20; i++) {
  result = result + a + " ";
  let next = a + b;
  a = b;
  b = next;
}

alert("20 số Fibonacci đầu tiên là:\n" + result);
