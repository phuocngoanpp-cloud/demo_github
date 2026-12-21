function tinhTong(){
// nhâp hai số từ người dùng
let so1= parseFloat(prompt("Nhập số thứ nhất: "));
let so2= parseFloat(prompt("Nhập số thứ hai: "));
// tính tổng
let tong= so1 + so2;
//hien thi kêt qua
alert("tổng của hai số là:" + tong);
}
// gọi hàm
tinhTong();
