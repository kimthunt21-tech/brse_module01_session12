let n = 5;
let result = "";

for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= i; j++) {
    result += "*";
  }
  result += "\n";
}
result += "\n";

for (let i = n; i >= 1; i--) {
  for (let j = 1; j <= i; j++) {
    result += "*";
  }
  result += "\n";
}
result += "\n";

for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= n - i; j++) {
    result += " ";
  }
  for (let k = 1; k <= i; k++) {
    result += "*";
  }
  result += "\n";
}
result += "\n";

for (let i = n; i >= 1; i--) {
  for (let j = 1; j <= n - i; j++) {
    result += " ";
  }
  for (let k = 1; k <= i; k++) {
    result += "*";
  }
  result += "\n";
}

console.log(result);
document.write("<pre>" + result + "</pre>");
