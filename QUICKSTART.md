# 🚀 Quick Start Guide

## Bước 1: Cài đặt và chạy PocketBase

```bash
# Tải PocketBase
# Truy cập: https://pocketbase.io/docs/
# Download phiên bản cho macOS

# Giải nén và chạy
cd pocketbase
./pocketbase serve
```

Truy cập http://127.0.0.1:8090/_/ để tạo admin account

## Bước 2: Import Database Schema

1. Vào **Settings** → **Import collections**
2. Copy nội dung file `pocketbase_schema.json`
3. Paste và click **Import**

## Bước 3: Tạo dữ liệu mẫu

1. Vào collection `mango_landing`
2. Click **New record**
3. Điền thông tin:
   - **hero_title**: "Xoài Cao Lãnh - Ngọt Lịm, Thơm Ngon"
   - **hero_description**: "Xoài Cao Lãnh đặc sản Đồng Tháp..."
   - **hero_image**: Upload ảnh xoài
   - **price_per_kg**: 85000
   - **cta_link**: https://zalo.me/your-number
   - **is_active**: ✓

## Bước 4: Chạy Frontend

```bash
# Cài đặt dependencies (nếu chưa)
npm install

# Chạy dev server
npm run dev
```

Truy cập http://localhost:5173 (hoặc 5174 nếu port cũ đang bận)

## Bước 5: Đăng nhập Admin

1. Click nút user icon ở góc dưới bên phải
2. Đăng nhập bằng email/password PocketBase
3. Click nút "Chỉnh sửa nhanh" để edit nội dung

## ✅ Checklist

- [ ] PocketBase server đang chạy (port 8090)
- [ ] Đã import schema
- [ ] Đã tạo ít nhất 1 record
- [ ] Frontend đang chạy (port 5173)
- [ ] Có thể xem trang chủ
- [ ] Có thể đăng nhập admin
- [ ] Có thể chỉnh sửa nội dung

## 🎯 Các tính năng chính

✅ Responsive design (mobile-first)
✅ Loading states
✅ Admin authentication
✅ Quick edit modal
✅ Image upload
✅ Real-time updates
✅ Beautiful animations

## 📝 Lưu ý

- PocketBase phải chạy trước khi start frontend
- Default URL: http://127.0.0.1:8090
- Có thể thay đổi trong file `.env`
