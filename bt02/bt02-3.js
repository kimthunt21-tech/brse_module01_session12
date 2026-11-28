let a = Number(prompt("Nhập cạnh a của hình vuông:"));

if (a <= 0) {
  alert("Cạnh phải lớn hơn 0");
} else {
  let area = a * a;
  alert("Diện tích hình vuông là: " + area);
}
