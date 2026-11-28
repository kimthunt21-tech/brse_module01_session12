let a = Number(prompt("Nhập số nguyên thứ nhất:"));
let b = Number(prompt("Nhập số nguyên thứ hai:"));
let c = Number(prompt("Nhập số nguyên thứ ba:"));

let max = a;

if (b > max) {
  max = b;
}

if (c > max) {
  max = c;
}

alert("Giá trị lớn nhất là: " + max);
