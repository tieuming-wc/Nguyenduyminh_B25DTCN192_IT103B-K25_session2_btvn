// Nhập dữ liệu
let name = prompt("Nhập tên người dùng:");
let role = prompt("Nhập vai trò (admin / student / guest):").toLowerCase();
let money = Number(prompt("Nhập số dư tài khoản:"));
let late = Number(prompt("Số ngày quá hạn:"));

// Kiểm tra quyền
if (role === "admin") {
  console.log("Chào Admin, bạn có toàn quyền hệ thống");
} else if (role === "student") {
  console.log("Chào sinh viên, bạn có thể mượn sách");
} else if (role === "guest") {
  console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
} else {
  console.log("Vai trò không hợp lệ");
}

// Kiểm tra mượn sách
if (name && (role === "admin" || role === "student") && money > 0) {
  console.log("Kết quả mượn: ĐƯỢC PHÉP MƯỢN SÁCH");
} else {
  console.log("Kết quả mượn: YÊU CẦU BỊ TỪ CHỐI");
}

// Tính tiền phạt
let fine = 0;

if (late <= 0) {
  console.log("Cảm ơn bạn đã trả đúng hạn");
} else if (late <= 5) {
  fine = late * 5000;
} else if (late <= 10) {
  fine = late * 10000;
} else {
  fine = 200000;
  console.log("TÀI KHOẢN BỊ KHÓA");
}

console.log("Tiền phạt:", fine, "VNĐ");
