const express=require('express');// khai báo thư viện express
const app=express();
const path=require('path');

// cấu hình EJS
app.set('view engine','ejs')
app.set('views','./view')
// cung cấp file tinhx
app.use(express.static(path.join(__dirname,'public')));
app.get('/',(req,res)=>{
    res.render('layout', {page: 'pages/Home',title:'Home'});
})
app.get('/about',(req,res)=>{
    res.render('layout', {page: 'pages/about',title:'About'});
})
app.get('/service',(req,res)=>{
    res.render('layout', {page: 'pages/service',title:'Service'});
})

app.listen(3001,()=>{
    console.log('server đã chạy...')
})