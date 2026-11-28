let m = Number(prompt("Nhập số mét:"));

if (m < 0) {
  alert("Số mét không được âm");
} else {
  let ft = m * 3.2808;
  alert(m + " mét = " + ft + " feet");
}
