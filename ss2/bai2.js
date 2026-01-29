let bookQuantity = prompt("Nhập số lượng sách");

if(bookQuantity < 0){
    console.log("Số sách nhập không hợp lệ");
    
}else if(bookQuantity < 10){
    console.log("Thư viện có ít sách");
    
}else if(bookQuantity<20){
    console.log("Thư viện có số lượng sách vừa đủ");
    
}else{
    console.log("Thư viện có nhiều sách");
    
}