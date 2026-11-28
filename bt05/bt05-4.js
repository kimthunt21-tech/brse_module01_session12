let rows = 7;
let cols = 21;
let result = "";

for (let i = 1; i <= rows; i++) {
  for (let j = 1; j <= cols; j++) {
    if (i === 1 || i === rows || j === 1 || j === cols) {
      result += "*";
    } else {
      result += " ";
    }
  }
  result += "\n";
}

console.log(result);
document.write("<pre>" + result + "</pre>");
