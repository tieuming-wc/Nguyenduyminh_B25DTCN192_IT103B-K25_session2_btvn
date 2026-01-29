let bookName = prompt("Nhap tên sách");

let user = prompt("Nhập tên người sử dụng");

let level = prompt("Nhập mức độ đánh giá từ 1 - 5");


console.log("Tên sách:", bookName.trim().toUpperCase());
console.log("Người sử dụng",user.trim().toUpperCase());



if(level === 5 || level === 4){
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
    
}else if(level === 3 ){
    console.log("Sách này khá ổn, có thể mượn");
    
}else if(level === 2 || level === 1){
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
    
}else{
    console.log("Mức độ đánh giá không phù hợp");
    
}