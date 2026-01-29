let bookName = prompt("Nhap ten SACH");

let author = prompt("Nhap ten Tac Gia");

let year = prompt("Nhap nam xuat ban");

if(year == new Date().getFullYear()){
    console.log("Day la sach moi!");
}else if(2020 < year && year < new Date().getFullYear()){
    console.log("Sach kha moi");
}else{
    console.log("Sach da cu");
}