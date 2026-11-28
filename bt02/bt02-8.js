let age = Number(prompt("Nhập một số bất kỳ:"));

if (Number.isInteger(age) && age > 0 && age < 120) {
  alert(age + " là tuổi của một người");
} else {
  alert(age + " không phải là tuổi của một người");
}
