const readline = require('readline');

//tạo giao diện nhập/xuất
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
// hàm để đặt câu hỏi và trả về kết quả
const question=(cauHoi)=>{
    return new Promise((resolve)=> rl.question(cauHoi,resolve));
};
// hàm chính
async function main() {
    try {
        // Hỏi người dùng nhập số thứ nhất
        const so1 = await question('Nhập số thứ nhất: ');
        // Hỏi người dùng nhập số thứ hai
        const so2 = await question('Nhập số thứ hai: ');
        //tính tổng
        const tong = parseFloat(so1) + parseFloat(so2);
        // hiện thị kết quả
        console.log(`Tổng của hai số là: ${tong}`);




    } catch (error) {
        console.error('Đã xảy ra lỗi:', error);
    } finally {
        // đóng giao diện readline
        rl.close();
    }
}
// gọi hàm chính
main();