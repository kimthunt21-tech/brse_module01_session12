let a = 0;
let b = 1;

while (true) {
  if (a > 0 && a % 5 === 0) {
    alert("Số đầu tiên trong dãy Fibonacci chia hết cho 5 là: " + a);
    break;
  }
  let next = a + b;
  a = b;
  b = next;
}
