let count = 0;
let number = 2;
let result = "";

while (count < 20) {
  let isPrime = true;

  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    result = result + number + " ";
    count = count + 1;
  }

  number = number + 1;
}

alert("20 số nguyên tố đầu tiên là:\n" + result);
