# Hệ Thống Nhận Diện Món Ăn Việt Nam 🇻🇳

Ứng dụng web nhận diện và cung cấp thông tin chi tiết về các món ăn đặc sản Việt Nam, được xây dựng bằng ReactJS và TailwindCSS. Tích hợp bản đồ tương tác với React Leaflet để hiển thị địa điểm nhà hàng tại Đà Nẵng.

![Vietnamese Food Recognition](https://img.shields.io/badge/Made%20in-Vietnam-red)
![React](https://img.shields.io/badge/React-18.2-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3-38bdf8)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-green)

## ✨ Tính năng

- 🖼️ **Upload ảnh dễ dàng**: Click hoặc kéo thả ảnh món ăn
- 🤖 **Nhận diện tự động**: AI nhận diện 11 món ăn đặc sản Việt Nam
- 📊 **Thông tin chi tiết**: Xuất xứ, nguyên liệu, giá trị dinh dưỡng
- 🗺️ **Bản đồ tương tác**: Leaflet map hiển thị nhà hàng tại Đà Nẵng
- 📍 **Gợi ý địa điểm**: Danh sách quán ăn với đánh giá và khoảng cách
- 📱 **Responsive design**: Giao diện đẹp trên mọi thiết bị
- 🎨 **UI/UX hiện đại**: Thiết kế thân thiện, dễ sử dụng

## 🍜 Các món ăn được hỗ trợ

1. 🥖 Bánh mì
2. 🥞 Bánh xèo
3. 🍜 Bún bò Huế
4. 🍲 Bún đậu mắm tôm
5. 🍝 Bún thịt nướng
6. 🍜 Cao lầu
7. 🍚 Cơm tấm
8. 🌯 Gỏi cuốn
9. 🍜 Hủ tiếu
10. 🍜 Mì Quảng
11. 🍜 Phở

## 🚀 Cài đặt

### Yêu cầu
- Node.js >= 14.0.0
- npm >= 6.0.0

### Các bước cài đặt

1. Di chuyển vào thư mục dự án:
```bash
cd vietnamese-food-recognition
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Chạy ứng dụng ở chế độ development:
```bash
npm start
```

4. Mở trình duyệt và truy cập: `http://localhost:3000`

## 📦 Build cho production

```bash
npm run build
```

Build files sẽ được tạo trong thư mục `build/`.

## 🗂️ Cấu trúc dự án

```
vietnamese-food-recognition/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── DishResult.jsx      # Hiển thị kết quả nhận diện
│   │   ├── UploadZone.jsx      # Upload và preview ảnh
│   │   ├── RestaurantList.jsx  # Danh sách nhà hàng
│   │   └── MapView.jsx         # Bản đồ Leaflet tương tác
│   ├── data/
│   │   └── dishData.js         # Mock data các món ăn
│   ├── utils/
│   │   └── restaurantData.js   # Data nhà hàng tại Đà Nẵng
│   ├── App.js                  # Component chính
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Màu sắc chủ đạo

- **Primary**: Red (#f25441) - Màu đỏ đặc trưng Việt Nam
- **Accent**: Orange/Yellow (#f59e0b) - Màu vàng ấm áp
- **Background**: Gradient nhẹ từ orange, red đến yellow
- **Typography**: Inter font cho giao diện hiện đại

## 🛠️ Công nghệ sử dụng

- **ReactJS 18.2** - Library UI
- **TailwindCSS 3.3** - CSS Framework
- **React Leaflet 4.2** - Interactive maps
- **Leaflet 1.9** - Map library
- **OpenStreetMap** - Map tiles provider
- **React Scripts 5.0** - Build tools

## 🗺️ Bản đồ & Địa điểm

### React Leaflet Integration

Ứng dụng sử dụng React Leaflet để hiển thị bản đồ tương tác:

- **OpenStreetMap tiles**: Không cần API key
- **Custom markers**: Đánh dấu vị trí nhà hàng
- **Interactive popups**: Thông tin chi tiết khi click marker
- **Auto-fit bounds**: Tự động zoom phù hợp với markers

### Mock Restaurant Data

Dữ liệu nhà hàng tại **Đà Nẵng** bao gồm:
- Tên quán, địa chỉ chính xác
- Tọa độ GPS (lat, lng)
- Đánh giá (rating)
- Khoảng cách ước tính
- Số điện thoại liên hệ

Mỗi món ăn có 4+ gợi ý nhà hàng tại Đà Nẵng.

## 🎯 Tính năng nổi bật

### 1. Bản đồ tương tác
- Zoom in/out, pan, scroll
- Click marker để xem thông tin
- Nút "Chỉ đường" mở Google Maps
- Responsive trên mobile

### 2. Thông tin nhà hàng
- Danh sách với rating và khoảng cách
- Hover effects đẹp mắt
- Link trực tiếp đến Google Maps
- Custom scrollbar

### 3. Giao diện hiện đại
- Gradient backgrounds
- Smooth animations
- Card-based layout
- Tab navigation

## 🤖 Tích hợp AI API

Ứng dụng đã được tích hợp với AI backend server để nhận diện món ăn thật!

### Cấu hình Backend

1. **Cài đặt dependencies:**
```bash
npm install
```

2. **Tạo file .env:**
```bash
# Tạo file .env trong thư mục gốc
REACT_APP_API_URL=http://localhost:8000
```

3. **Chạy backend server** (ở port 8000):
```bash
# Backend server của bạn phải có endpoint: POST /ai/recognise/
# Nhận FormData với field 'image'
# Trả về JSON: { class_name, confidence, device_info }
```

4. **Chạy React app:**
```bash
npm start
```

Xem chi tiết trong [API_INTEGRATION.md](API_INTEGRATION.md)

### API Endpoint

**Request:**
- Method: `POST /ai/recognise/`
- Content-Type: `multipart/form-data`
- Body: `{ image: File }`

**Response:**
```json
{
  "class_name": "banh_mi",
  "confidence": 0.95,
  "device_info": {
    "device_name": "NVIDIA GeForce RTX 3060",
    "cuda_available": true
  }
}
```

## 🔮 Tính năng tương lai

- [x] ✅ Tích hợp model AI thực cho nhận diện
- [ ] API backend cho quản lý dữ liệu
- [ ] User location detection
- [ ] Navigation & routing
- [ ] Hệ thống đánh giá và review
- [ ] Lưu lịch sử nhận diện
- [ ] Chia sẻ kết quả lên social media
- [ ] Hỗ trợ nhiều thành phố
- [ ] PWA support

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy:

1. Fork dự án
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📝 Lưu ý

- Dữ liệu nhà hàng là mock data dựa trên địa điểm thực tại Đà Nẵng
- Tọa độ GPS có thể không chính xác 100%
- Để tích hợp model AI thực, thay thế hàm `recognizeDish()` trong `src/data/dishData.js`

## 📄 License

MIT License - Xem file [LICENSE](LICENSE) để biết thêm chi tiết

## 👥 Tác giả

Made with ❤️ in Vietnam

---

**Đặc biệt**: Ứng dụng tập trung vào ẩm thực Đà Nẵng với dữ liệu nhà hàng địa phương. Sử dụng React Leaflet cho bản đồ tương tác mượt mà, không cần API key!
