# Sử dụng Node.js bản nhẹ (alpine) để build cho nhanh và nhẹ máy phòng thi
FROM node:18-alpine

# Tạo thư mục làm việc bên trong container
WORKDIR /app

# Copy các file quản lý thư viện vào trước
COPY package*.json ./

# Cài đặt các thư viện (dependencies)
RUN npm install

# Copy toàn bộ mã nguồn còn lại vào container
COPY . .

# Mở cổng 3000 để máy ngoài có thể truy cập vào web
EXPOSE 3000

# Lệnh khởi chạy ứng dụng khi container bắt đầu chạy
CMD ["node", "index.js"]