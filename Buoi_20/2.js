const readline = require('readline');

//tạo giao diện nhập/xuất
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Hỏi người dùng nhập số thứ nhất
rl.question('Nhập số thứ nhất: ', (so1) => {
    // Hỏi người dùng nhập số thứ hai
    rl.question('Nhập số thứ hai: ', (so2) => {
        //tính tổng 
        const tong = parseFloat(so1) + parseFloat(so2);
        // hiện thị kết quả
        console.log(`Tổng của hai số là: ${tong}`);
        rl.close();
    });
});