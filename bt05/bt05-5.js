let principal = Number(prompt("Nhập số tiền ban đầu:"));
let months = Number(prompt("Nhập số tháng cho vay:"));
let rate = Number(prompt("Nhập lãi suất hàng tháng (%):"));

let total = principal;

for (let i = 1; i <= months; i++) {
  total = total + (total * (rate / 100));
}

let interest = total - principal;

alert(
  "Tổng tiền sau " + months + " tháng: " + total.toFixed(2)
  + "\nTiền lãi: " +
    interest.toFixed(2)
);
