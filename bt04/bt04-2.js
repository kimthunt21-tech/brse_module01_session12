let temp = Number(prompt("Nhập nhiệt độ hiện tại:"));

while (temp > 100 || temp < 20) {
  if (temp > 100) {
    temp = Number(prompt("Nhiệt độ quá cao, vui lòng giảm nhiệt độ:"));
  } else if (temp < 20) {
    temp = Number(prompt("Nhiệt độ quá thấp, vui lòng tăng nhiệt độ:"));
  }
}

alert("Nhiệt độ phù hợp: " + temp);
