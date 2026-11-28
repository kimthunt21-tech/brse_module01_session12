let a = Number(prompt("Nhập cạnh kề a của tam giác vuông:"));
let b = Number(prompt("Nhập cạnh kề b của tam giác vuông:"));

if (a <= 0 || b <= 0) {
  alert("Các cạnh phải lớn hơn 0");
} else {
  let area = (a * b) / 2;
  alert("Diện tích tam giác vuông là: " + area);
}
