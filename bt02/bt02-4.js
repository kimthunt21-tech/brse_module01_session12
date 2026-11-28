let a = Number(prompt("Nhập cạnh a của hình chữ nhật:"));
let b = Number(prompt("Nhập cạnh b của hình chữ nhật:"));

if (a <= 0 || b <= 0) {
  alert("Các cạnh phải lớn hơn 0");
} else {
  let area = a * b;
  alert("Diện tích hình chữ nhật là: " + area);
}
