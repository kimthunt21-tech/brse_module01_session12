let testScore = Number(prompt("Nhập điểm bài kiểm tra:"));
let midtermScore = Number(prompt("Nhập điểm thi giữa kỳ:"));
let finalScore = Number(prompt("Nhập điểm thi cuối kỳ:"));

let average = (testScore + midtermScore * 2 + finalScore * 3) / 6;

if (average >= 9) {
  alert("Điểm trung bình: " + average.toFixed(1) + " - Học lực: Xuất Sắc");
} else if (average >= 8) {
  alert("Điểm trung bình: " + average.toFixed(1) + " - Học lực: Giỏi");
} else if (average >= 6.5) {
  alert("Điểm trung bình: " + average.toFixed(1) + " - Học lực: Khá");
} else if (average >= 5) {
  alert("Điểm trung bình: " + average.toFixed(1) + " - Học lực: Trung Bình");
} else {
  alert("Điểm trung bình: " + average.toFixed(1) + " - Học lực: Yếu");
}
