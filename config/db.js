const mongoose = require('mongoose');

const connectDB = async () => {
    // Nếu chạy bằng Docker, nó sẽ lấy MONGO_URI từ file yml, nếu chạy thường nó sẽ lấy localhost
    const dbURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/TreeShop';
    
    try {
        await mongoose.connect(dbURI);
        console.log('Kết nối MongoDB thành công!');
    } catch (err) {
        console.error('Lỗi kết nối cơ sở dữ liệu MongoDB:', err.message);
    }
};

module.exports = connectDB;