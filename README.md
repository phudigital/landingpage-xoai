# 🥭 Landing Page Xoài Cao Lãnh

Landing page bán Xoài Cao Lãnh với PocketBase CMS, được xây dựng bằng React + Vite + Tailwind CSS.

![License](https://img.shields.io/badge/license-MIT-green)
![React](https://img.shields.io/badge/React-18-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)

## ✨ Tính Năng

- 🎨 **Thiết kế đẹp mắt**: Phong cách organic với tone màu xanh lá và vàng xoài
- 📱 **Responsive**: Tối ưu cho mọi thiết bị
- ⚡ **Hiệu suất cao**: Sử dụng Vite cho build cực nhanh
- 🔐 **Quản trị dễ dàng**: Đăng nhập và chỉnh sửa nội dung trực tiếp
- 🖼️ **Upload ảnh**: Cập nhật hình ảnh banner dễ dàng
- 🎭 **Animations mượt mà**: Hiệu ứng chuyển động đẹp mắt

## 🚀 Cài Đặt

### Yêu Cầu

- Node.js 18+ và npm
- PocketBase server

### Bước 1: Clone và cài đặt dependencies

```bash
# Cài đặt dependencies
npm install
```

### Bước 2: Setup PocketBase

1. Tải PocketBase từ https://pocketbase.io/docs/
2. Giải nén vào thư mục `pocketbase/`
3. Chạy PocketBase:

```bash
cd pocketbase
./pocketbase serve
```

4. Truy cập http://127.0.0.1:8090/_/ và tạo admin account
5. Import schema từ file `pocketbase_schema.json` (xem `POCKETBASE_SETUP.md` để biết chi tiết)

### Bước 3: Cấu hình Environment

File `.env` đã được tạo sẵn với:

```env
VITE_POCKETBASE_URL=http://127.0.0.1:8090
```

### Bước 4: Chạy Development Server

```bash
npm run dev
```

Truy cập http://localhost:5173

## 📖 Hướng Dẫn Sử Dụng

### Cho Người Dùng

1. Truy cập trang chủ để xem thông tin sản phẩm
2. Click "Đặt Hàng Ngay" để liên hệ qua Zalo/Facebook

### Cho Admin

1. Truy cập `/login` để đăng nhập
2. Sau khi đăng nhập, click nút "Chỉnh sửa nhanh" ở góc trên bên phải
3. Cập nhật nội dung và ảnh
4. Click "Lưu Thay Đổi"

## 🏗️ Cấu Trúc Project

```
landingpage-xoai/
├── src/
│   ├── components/
│   │   ├── Loading.jsx       # Loading animation
│   │   ├── Hero.jsx          # Hero section
│   │   ├── ProductDetails.jsx # Chi tiết sản phẩm
│   │   ├── Features.jsx      # Tính năng nổi bật
│   │   └── EditModal.jsx     # Modal chỉnh sửa
│   ├── pages/
│   │   ├── Home.jsx          # Trang chủ
│   │   └── Login.jsx         # Trang đăng nhập
│   ├── lib/
│   │   └── pocketbase.js     # PocketBase client
│   ├── App.jsx               # Main app với routing
│   └── index.css             # Tailwind CSS
├── pocketbase/               # PocketBase server
├── pocketbase_schema.json    # Database schema
├── POCKETBASE_SETUP.md       # Hướng dẫn setup PocketBase
└── README.md
```

## 🎨 Customization

### Colors

Màu sắc được định nghĩa trong `tailwind.config.js`:

- **Mango**: Vàng xoài (50-900)
- **Leaf**: Xanh lá (50-900)

### Fonts

- **Display**: Playfair Display (headings)
- **Body**: Quicksand (body text)

## 📦 Build Production

```bash
npm run build
```

Files build sẽ được tạo trong thư mục `dist/`

## 🔧 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend/CMS**: PocketBase
- **Routing**: React Router DOM

## 👨‍💻 Tác Giả

Design và phát triển bởi [Phú Digital](https://phudigital.com)

## 📄 License

MIT License - Tự do sử dụng cho mục đích cá nhân và thương mại

## 🆘 Hỗ Trợ

Nếu gặp vấn đề, vui lòng:

1. Kiểm tra PocketBase server đang chạy
2. Kiểm tra URL trong file `.env`
3. Xem hướng dẫn chi tiết trong `POCKETBASE_SETUP.md`

---

Made with ❤️ and 🥭 by Phú Digital
