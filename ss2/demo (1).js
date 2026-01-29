// Sự khác nhau giữa 2 toán tử so sánh == và ===
const variable_1 = 10;
const variable_2 = "10";

console.log("với dấu == : ", variable_1 == variable_2); // so sánh tương đối chỉ so sánh giá trị (hạn chế)
console.log("với dấu === : ", variable_1 === variable_2); // so sánh tuyệt đối : so sánh cả giá trị và kiểu dữ liệu của 1 biến (nên dùng)


// Sự khác nhau với toán tử != và !==

console.log("Khác nha với toán tử != ", variable_1 != variable_2); //false
//logic kiẻm tra với !=
//1.So snash giá trị của 2 biến (Không quan tâm kiểu dữ liệu) => lúc này kết quả là TRUE
//2.Phủ định lại kqua trên: !true => false


console.log("Khác nha với toán tử !== ", variable_1 !== variable_2); //true
//logic kiểm tra với !==
//1.So sánh giá trị và kiểu dữ lệu của 2 biến => lúc này kết quả là false
//2.Phủ định lại kqua trên => true



//Toán tử Logic (&& - AND) và (|| - OR)
//1.Toán tử AND
const state_1 = 5 > 2 && 10 > 5 && 7 < 10 && "" && 10;
//1.Toán tử AND : xử lý duyệt từ trái qua phải, nếu khối bên trái đúng thì tiếp tục duyệt đến khi nào kết thúc và trả về khối cuối cùng
console.log("Result: ", state_1);

//2.Toán tử OR : duyệt từ trái qua phải chỉ cần 1 khối đúng thì sẽ lấy chính khối đó
const state_2 = null || NaN || undefined || "" || 0;
console.log("Ket qua: " , state_2);


//3. Câu lệnh điều kiện rẽ nhánh
// 1. Nếu có 1 điều kiện 
const myAge = 18;
if (myAge >= 18){
    console.log("Đủ tuổi lái xe");
    
}


//2.Nếu có 2 đkien
if(myAge >= 18){
    console.log("Đủ tuổi thi lái xe");
    
}else{
    console.log("Chưa đủ tuổi thi lái xe");
    
}

//3. Nếu có 2 dkien trở lên, và dkien cần phải nằm trong khoảng
// if(){
//     console.log("");
    
// }else if(){
//     console.log("");
    
// }else{
//     console.log("");
    
// }


//4. Sử dụng Switch-case : thường được sử dụng trong trường hợp bộ đkien là phép so snahs 1 biến với 1 tập hợp các giá trị
//Bài toán: Nhập vào số để in ra thứ trong tuần
//sử dụng toán tử so sánh tuyệt đối === phải đúg giá trị và kiểu truyền vào
const day = "3";

switch (day) {
    case 2:
        console.log("Thứ 2");     
        break;
    case 3:
        console.log("Thứ 3");     
        break;
    case 4:
        console.log("Thứ 4");     
        break;
    case 5:
        console.log("Thứ 5");     
        break;
    case 6:
        console.log("Thứ 6");     
        break;
    case 7:
        console.log("Thứ 7");     
        break;
    case 8:
        console.log("Thứ Chủ Nhật");     
        break;

    default:
        console.log("Giá trị nhập vào không hợp lệ");
        break;
}

//Bài toán : In ra tên quyền : cho các quyền sau: admin (Quản trị viên), user(Người dùng), customer(Khách hàng), employee(Nhân viên)
const role = "user"

switch (role) {
    case "admin":
        console.log("Quản trị viên");
        
        break;
    case "user":
        console.log("Người dùng");
        
        break;
    case "customer":
        console.log("Khách hàng");
        
        break;
    case "employee":
        console.log("Nhân viên");
        
        break;

    default:
        console.log("Khong thuộc chức vụ nào");
        
        break;
}