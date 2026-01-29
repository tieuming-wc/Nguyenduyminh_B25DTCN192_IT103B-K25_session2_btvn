//sukhac nhau giua 2 toan tu so sanh
// toán ử == sẽ so sánh tương dối: chỉ so sánh giá trị, k quan tam đến kiểu dữ liệu(hạn chế)
// toán tử === sẽ so sánh tuyệt đối: so sánh cả giá trị và kiểu dữ liệu của 1 biến(nên dùng)
const variable_1 = 10;
const variable_1 = "10";
console.log("sự khác nhau khi dùng ==", variable_1 == variable_2);
console.log("sự khác nhau khi dùng ===", variable_1 == variable_2);

// sự khác nhau giữa toán tử so sánh !== và !==

console.log("khác nhau với toán tử !=", variable_1 != variable_2); //false
// logic kiểm tra với != 
//1. so sánh giá trị của 2 biến k quan tâm dđ => lúc này kq lại là TRUE
//2. Phủ định lại kết quả trên !TRUE => FALSE

console.log("khác nhau với toán tử !==", variable_1 !== variable_2);//FALSE
// logic kiểm tra với !==
// 1.so sánh giá tị và kiểu dữ liệu của 2 biến => ;lúc này kq là FALSE
//2. phủ định lại kq trên: !false => true 

// toán tử logic( && - AND và || - OR)
//1 toán tử And: logic xử lý : duyệt từ bbên trái qua phải,, nếu khối bên trái đúng thì tiếp tục duyệt
// duyệt từ lúc nào kết thúc thì trả về khối cuối cùng

const statement_1 = 5 > 2 && 10 > 5 &&  0 && 10 && 5;
console.log("result_1", statement_1);

// 2. toán tử OR: logic xử lý: Duyệt từ trái qua phải, nếu chi cần 1 dk duung iidthif sẽ lấy chính khối đó

const statement_2 = null || undefined || NaN



if (myAge >= 18){
    console.log("Đủ tuổi thi lái xe");
    
}

// 2. nếu có 2 đk
if (myAge = 18   ){
    console.log(" đủ tuổi thì lái xe");
}




























































































































































