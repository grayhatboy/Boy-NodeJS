const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Giả lập mảng dự phòng khi database sập
let backupTrees = [
    {
        treename: "PhongLan",
        description: "Nhắc đến ý nghĩa của hoa phong lan, người ta nghĩ ngay đến sự giàu sang, quyền quý của gia chủ bởi vẻ đẹp cùng sự quyến rũ của loài hoa này.",
        image: "phonglan.png"
    }
];

// Kết nối MongoDB đúng đề bài (Nếu Docker chạy, ưu tiên lấy biến môi trường MONGO_URI)
const dbURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/TreeShop';
mongoose.connect(dbURI, {
    serverSelectionTimeoutMS: 2000 // Sau 2 giây nếu không thấy DB thì chuyển sang mảng dự phòng
})
.then(() => console.log('Kết nối MongoDB thành công!'))
.catch(err => console.log('MongoDB chưa bật, hệ thống tự động chuyển sang chế độ dự phòng.'));

// Định nghĩa Schema & Model (Collection Name: TreeCollection)
const treeSchema = new mongoose.Schema({
    treename: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String }
}, { collection: 'TreeCollection', versionKey: false });

const Tree = mongoose.model('Tree', treeSchema);

// Cấu hình View Engine
app.set('view engine', 'ejs');

// SỬA TẠI ĐÂY: Cho phép Express tìm kiếm file .ejs ở cả thư mục views gốc và thư mục con partials
app.set('views', [
    path.join(__dirname, 'views'),
    path.join(__dirname, 'views', 'partials')
]);

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));

// [Question 4] Trang chủ hiển thị danh sách cây
app.get('/', async (req, res) => {
    try {
        const trees = await Tree.find({});
        res.render('index', { trees: trees, error: null });
    } catch (err) {
        // Nếu lỗi database, lấy mảng dự phòng ra hiển thị để trang web không bị trắng xóa
        res.render('index', { trees: backupTrees, error: "Lưu ý: Đang chạy ở chế độ dự phòng do MongoDB chưa bật!" });
    }
});

// [Question 2] Trang About me
app.get('/about', (req, res) => {
    res.render('about');
});

// [Question 1 & 6] Xử lý thêm cây + Validate bắt buộc
app.post('/add-tree', async (req, res) => {
    const { treename, description, image } = req.body;

    if (!treename || !description || treename.trim() === "" || description.trim() === "") {
        let currentTrees = backupTrees;
        try { currentTrees = await Tree.find({}); } catch(e){}
        return res.render('index', { trees: currentTrees, error: "Vui lòng không để trống Tree Name và Description!" });
    }

    try {
        const newTree = new Tree({
            treename: treename.trim(),
            description: description.trim(),
            image: image.trim() || 'phonglan.png'
        });
        await newTree.save();
        res.redirect('/');
    } catch (err) {
        // Nếu DB lỗi thì thêm tạm vào mảng dự phòng để demo chức năng luôn
        backupTrees.push({ 
            treename: treename.trim(), 
            description: description.trim(), 
            image: image.trim() || 'phonglan.png' 
        });
        res.redirect('/');
    }
});

// [Question 5] Chức năng Reset xóa sạch dữ liệu
app.post('/reset', async (req, res) => {
    try {
        await Tree.deleteMany({});
        backupTrees = [];
        res.redirect('/');
    } catch (err) {
        backupTrees = [];
        res.redirect('/');
    }
});

app.listen(PORT, () => {
    console.log(`Ứng dụng đang chạy mượt mà tại: http://localhost:${PORT}`);
});