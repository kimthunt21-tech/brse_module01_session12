let userName = "";
let userAge = "";
let choice;

do {
    let rawChoice = prompt(
        "=== LUYỆN TẬP TỔNG HỢP ===\n" +
        "1. Nhập tên của người dùng\n" +
        "2. Nhập tuổi của người dùng\n" +
        "3. In tên và tuổi của người dùng\n" +
        "4. In bảng cửu chương của một số\n" +
        "5. Kiểm tra số nhập vào là số chẵn hay lẻ\n" +
        "6. Tính tổng các số từ 1 đến N\n" +
        "7. In các số trong một dãy\n" +
        "8. Kiểm tra số nguyên tố\n" +
        "9. In chuỗi đảo ngược\n" +
        "10. Thoát khỏi chương trình\n" +
        "Nhập lựa chọn (1-10):"
    );

    if (rawChoice === null || rawChoice.trim() === "") {
        alert("Không được để trống lựa chọn!");
        continue;
    }

    if (isNaN(Number(rawChoice))) {
        alert("Lựa chọn phải là số, không được nhập chữ!");
        continue;
    }

    choice = Number(rawChoice);

    switch (choice) {
        case 1: {
            let name = prompt("Nhập tên của bạn:");
            if (name === null || name.trim() === "") {
                alert("Tên không được để trống!");
            } else {
                userName = name.trim();
            }
            break;
        }

        case 2: {
            let rawAge = prompt("Nhập tuổi của bạn:");
            if (rawAge === null || rawAge.trim() === "") {
                alert("Tuổi không được để trống!");
            } else if (isNaN(Number(rawAge))) {
                alert("Tuổi phải là số, không được nhập chữ!");
            } else {
                userAge = Number(rawAge);
            }
            break;
        }

        case 3:
            alert("Tên: " + userName + ", Tuổi: " + userAge);
            break;

        case 4: {
            let rawN = prompt("Nhập số cần in bảng cửu chương:");
            if (rawN === null || rawN.trim() === "") {
                alert("Không được để trống!");
            } else if (isNaN(Number(rawN))) {
                alert("Vui lòng nhập số, không nhập chữ!");
            } else {
                let n = Number(rawN);
                let table = "";
                for (let i = 1; i <= 10; i++) {
                    table += n + " x " + i + " = " + n * i + "\n";
                }
                alert(table);
            }
            break;
        }

        case 5: {
            let rawN = prompt("Nhập một số:");
            if (rawN === null || rawN.trim() === "") {
                alert("Không được để trống!");
            } else if (isNaN(Number(rawN))) {
                alert("Vui lòng nhập số, không nhập chữ!");
            } else {
                let n = Number(rawN);
                if (n % 2 === 0) {
                    alert(n + " là số chẵn");
                } else {
                    alert(n + " là số lẻ");
                }
            }
            break;
        }

        case 6: {
            let rawN = prompt("Nhập số N:");
            if (rawN === null || rawN.trim() === "") {
                alert("Không được để trống!");
            } else if (isNaN(Number(rawN))) {
                alert("Vui lòng nhập số, không nhập chữ!");
            } else {
                let n = Number(rawN);
                let sum = 0;
                for (let i = 1; i <= n; i++) {
                    sum += i;
                }
                alert("Tổng từ 1 đến " + n + " là: " + sum);
            }
            break;
        }
        case 7: {
            let raw = prompt("Nhập một chuỗi có chứa chữ và số:");
            if (raw === null || raw.trim() === "") {
                alert("Chuỗi không được để trống!");
            } else {
                let result = "";

                for (let i = 0; i < raw.length; i++) {
                    let ch = raw[i];
                    if (ch !== " " && !isNaN(Number(ch))) {
                        result += ch + " ";
                    }
                }

                if (result === "") {
                    alert("Không có số nào trong chuỗi!");
                } else {
                    alert("Các số trong chuỗi: " + result);
                }
            }
            break;
        }

        case 8: {
            let rawN = prompt("Nhập số cần kiểm tra:");
            if (rawN === null || rawN.trim() === "") {
                alert("Không được để trống!");
            } else if (isNaN(Number(rawN))) {
                alert("Vui lòng nhập số, không nhập chữ!");
            } else {
                let n = Number(rawN);
                let isPrime = true;
                if (n < 2) {
                    isPrime = false;
                } else {
                    for (let i = 2; i < n; i++) {
                        if (n % i === 0) {
                            isPrime = false;
                            break;
                        }
                    }
                }
                if (isPrime) {
                    alert(n + " là số nguyên tố");
                } else {
                    alert(n + " không phải là số nguyên tố");
                }
            }
            break;
        }

        case 9: {
            let str = prompt("Nhập chuỗi cần đảo ngược:");
            if (str === null || str.trim() === "") {
                alert("Chuỗi không được để trống!");
            } else {
                let reversed = "";
                for (let i = str.length - 1; i >= 0; i--) {
                    reversed += str[i];
                }
                alert("Chuỗi đảo ngược: " + reversed);
            }
            break;
        }

        case 10:
            alert("Thoát chương trình!");
            break;

        default:
            alert("Lựa chọn không hợp lệ (chỉ nhập từ 1 đến 10)!");
            break;
    }
} while (choice !== 10);