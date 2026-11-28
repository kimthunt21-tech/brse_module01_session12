let count = 0;
let number = 0;
let sum = 0;

while (count < 30) {
  if (number % 7 === 0) {
    sum = sum + number;
    count++;
  }
  number++;
}

alert("Tổng 30 số chia hết cho 7 đầu tiên là: " + sum);
