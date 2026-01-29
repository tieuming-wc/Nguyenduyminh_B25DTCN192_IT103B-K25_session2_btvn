//Sử dụng lệnh prompt() để nhập lần lượt các thông tin sau và lưu vào các biến:
let userName = prompt("Nhập tên người dùng");

let role = prompt("Vai trò")

let blance = prompt("Nhập số dư tài khoản");

let cardStatus = "true";

let day = 7;

let roleMessage = "";

let result ="";

let phạt = "";

//Kiểm tra quyền truy cập dựa vào biến Vai trò (cần chuẩn hóa về chữ thường trước khi check):
switch (role) {
    case "admin":
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
    //Kiểm tra điều kiện mượn sách: 
    if(userName && blance > 0 && cardStatus){
        console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
        result = "ĐƯỢC PHÉP MƯỢN SÁCH";
        //4.Tính phí phạt trả muộn dựa vào số ngày quá hạn:
        // - Nếu số ngày <= 0: Không phạt. In ra "Cảm ơn bạn đã trả đúng hạn".
        // - Nếu số ngày từ 1 đến 5 ngày: Phạt 5.000đ/ngày.
        // - Nếu số ngày từ 6 đến 10 ngày: Phạt 10.000đ/ngày.
        // - Nếu số ngày > 10 ngày: Phạt 200.000đ (cố định) và in thêm cảnh báo "TÀI KHOẢN BỊ KHÓA".
        if(day <= 0 ){
            console.log("Cảm ơn bạn đã trả đúng hạn");
            
        }else if(1<=day || day<=5){
            console.log("Số tiền phạt là: ", day*5000);
            phạt = day*5000
            
        }else if( 6<= day || day <=10){
            console.log("Số tiền phạt là: ", day*10000);
            phạt = day*10000
            
        }else{
            console.log("số tiền phạt là: ", 200000);
            phạt = day*200000
            
        }

    }else{
        result = "KHÔNG ĐƯỢC PHÉP MƯỢN SÁCH";
        //3.ktra các trường hợp lỗi
        if(!userName.trim()){
            console.log("YÊU CẦU BỊ TỪ CHỐI. lý do: Tên người dùng bị TRỐNG");
        }else if(blance <= 0){
            console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: Số dư tài khoản không đủ");
            
        }else{
            console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: Thẻ không hoạt động");
            
        }
    }


    //Gán lại nội dung
    roleMessage = "Chào Admin, bạn có toàn quyền hệ thống";
        break;


    case "student":
        console.log("Chào sinh viên, bạn có thể mượn sách");
    //Kiểm tra điều kiện mượn sách:
    if(userName && blance > 0 && cardStatus){
        console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
        result = "ĐƯỢC PHÉP MƯỢN SÁCH";
        
    }else{
        //3.ktra các trường hợp lỗi
        result = "KHÔNG ĐƯỢC PHÉP MƯỢN SÁCH";
        if(!userName.trim()){
            console.log("YÊU CẦU BỊ TỪ CHỐI. lý do: Tên người dùng bị TRỐNG");
        }else if(blance <= 0){
            console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: Số dư tài khoản không đủ");
            
        }else{
            console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: Thẻ không hoạt động");
            
        }
    }
    roleMessage = "Chào sinh viên, bạn có thể mượn sách"
        break;


    case "guest":
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        break;
    default:
        console.log("Lỗi: Vai trò không hợp lệ");

        roleMessage = "Lỗi: Vai trò không hợp lệ";
        break;
}


//In phiếu
console.log(`
    --------Hệ thống mượn trả-----------
    Người dùng: ${userName.toUpperCase()}
    Quyền hạn:  ${roleMessage}
    Kết quả mượn: ${result}
    Tình trạng trả sách: Quá hạn ${day} ngày
    Tiền phạt: ${phạt} VNĐ
`);

