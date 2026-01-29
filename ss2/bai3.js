let bookName = prompt("Nhập tên sách - (lịch sử) - (Khoa học) - (Văn học) - (Truyện)");

let loai_sach = prompt("Nhập thể loại sách ");

let trạng_thái = prompt("Nhập tình trạng sách - hãy nhập 'có sẵn' - 'đã mượn'");

loai_sach = loai_sach.toLowerCase();
trạng_thái = trạng_thái.toLowerCase();

console.log("Tên sách bạn nhâp: ", bookName);


if(loai_sach === "Khoa học" || loai_sach === "lịch sử"){
    if(trạng_thái == "có sẵn"){
        console.log("Sách này có sẵn trong thư viện");
        
    }else if(trạng_thái === "đã mượn"){
        console.log("Sách đã được mượn");  
    }else{
        console.log("Tình trạng không hợp lệ");
        
    }
    
}else if(loai_sach === "Văn học" || loai_sach === "Truyện" ){
    console.log("Sách này có thể đọc giải trí");
    
}else{
    console.log("Thể loại sách chưa được được phân loại");
    
}