let result = "";

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    result = result + "FizzBuzz\n";
  } else if (i % 3 === 0) {
    result = result + "Fizz\n";
  } else if (i % 5 === 0) {
    result = result + "Buzz\n";
  } else {
    result = result + i + "\n";
  }
}

console.log(result);
document.write("<pre>" + result + "</pre>")
