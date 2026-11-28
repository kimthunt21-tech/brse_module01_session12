let n = Number(prompt("Nhập số lượng số Fibonacci muốn in:"));
let a = 0;
let b = 1;
let result = "";

for (let i = 1; i <= n; i++) {
  result += a + " ";
  let next = a + b;
  a = b;
  b = next;
}

alert("Dãy Fibonacci:\n" + result);
