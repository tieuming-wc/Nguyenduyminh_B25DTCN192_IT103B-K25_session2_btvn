let bookName = prompt("Nhập tên sách");

let bookStatus = prompt("trạng thái của sách - (Có sẵn) - (đã mượn)");

let year = prompt("Nhập năm xuất bản");

bookStatus = bookStatus.toLowerCase();

year = Number(year);

let yearToday = new Date().getFullYear();

console.log("Tên sách: ", bookName);

let bookAge = yearToday - year;

if(bookStatus === "có sẵn" && bookAge <= 5){
    console.log("Sách này mới và có sẵn để mượn");
    
}else if(bookStatus === "có sẵn" && bookAge > 5){
    console.log("Sách này có sẵn nhưng đã lâu năm");
    
}else if(bookStatus === "đã mượn" && bookAge <= 10){
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
    
}else if(bookStatus === "đã mượn" && bookAge > 10){
    console.log("Sách này đã mượn và khá cũ");
    
}else{
    console.log("Trường hợp này không hợp lệ");
    
}