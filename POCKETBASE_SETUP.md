# Hướng dẫn Setup PocketBase cho Landing Page Xoài

## Bước 1: Tải và Cài đặt PocketBase

1. Tải PocketBase từ: https://pocketbase.io/docs/
2. Giải nén file vào thư mục `pocketbase/` trong project
3. Chạy PocketBase:
   ```bash
   cd pocketbase
   ./pocketbase serve
   ```
4. Truy cập: http://127.0.0.1:8090/_/

## Bước 2: Tạo Admin Account

1. Lần đầu truy cập, bạn sẽ được yêu cầu tạo admin account
2. Nhập email và password để tạo tài khoản admin

## Bước 3: Import Schema

### Cách 1: Import tự động (Khuyến nghị)

1. Vào Admin UI: http://127.0.0.1:8090/_/
2. Vào **Settings** → **Import collections**
3. Copy nội dung file `pocketbase_schema.json` và paste vào
4. Click **Import**

### Cách 2: Tạo thủ công

1. Vào **Collections** → **New collection**
2. Tên collection: `mango_landing`
3. Type: **Base collection**
4. Thêm các fields:

   | Field Name       | Type   | Required | Options                       |
   | ---------------- | ------ | -------- | ----------------------------- |
   | hero_title       | Text   | ✓        | Max: 200 chars                |
   | hero_description | Text   | ✓        | Max: 500 chars                |
   | hero_image       | File   | ✓        | Max: 1 file, 5MB, images only |
   | price_per_kg     | Number | ✓        | Min: 0                        |
   | product_details  | Editor | ✗        | -                             |
   | cta_link         | URL    | ✓        | -                             |
   | is_active        | Bool   | ✗        | Default: true                 |

## Bước 4: Cấu hình API Rules

Trong collection `mango_landing`, vào tab **API Rules** và set:

```javascript
// List Rule (Xem danh sách)
@request.auth.id != '' || is_active = true

// View Rule (Xem chi tiết)
@request.auth.id != '' || is_active = true

// Create Rule (Tạo mới)
@request.auth.id != ''

// Update Rule (Cập nhật)
@request.auth.id != ''

// Delete Rule (Xóa)
@request.auth.id != ''
```

**Giải thích:**

- Công chúng (không đăng nhập) chỉ xem được records có `is_active = true`
- Admin (đã đăng nhập) có thể xem tất cả và chỉnh sửa

## Bước 5: Tạo Record Mẫu

1. Vào collection `mango_landing`
2. Click **New record**
3. Điền thông tin:
   - **hero_title**: "Xoài Cao Lãnh - Ngọt Lịm, Thơm Ngon"
   - **hero_description**: "Xoài Cao Lãnh đặc sản Đồng Tháp, vị ngọt thanh, thơm mát, được trồng theo tiêu chuẩn VietGAP"
   - **hero_image**: Upload ảnh xoài
   - **price_per_kg**: 85000
   - **product_details**: Mô tả chi tiết về xoài (HTML)
   - **cta_link**: https://zalo.me/your-number
   - **is_active**: true
4. Click **Create**

## Bước 6: Test API

Mở browser và test:

```
http://127.0.0.1:8090/api/collections/mango_landing/records
```

Bạn sẽ thấy JSON response với dữ liệu vừa tạo.

## Lưu ý quan trọng

- **URL ảnh**: `http://127.0.0.1:8090/api/files/{collectionId}/{recordId}/{filename}`
- **CORS**: PocketBase tự động enable CORS cho development
- **Production**: Khi deploy, nhớ đổi URL trong frontend code

## Cấu hình cho Frontend

Trong file `.env` của React app:

```env
VITE_POCKETBASE_URL=http://127.0.0.1:8090
```
