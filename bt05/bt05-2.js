let n = Number(prompt("Nhập một số nguyên dương:"));

if (!Number.isInteger(n) || n < 0) {
  alert("Vui lòng nhập số nguyên dương");
} else {
  let factorial = 1;
  for (let i = 1; i <= n; i++) {
    factorial *= i;
  }
  alert(n + "! = " + factorial);
}
