# Background Images cho Vietnamese Food Recognition

## 🖼️ Hướng dẫn thêm ảnh background

### Bước 1: Chuẩn bị ảnh

Đặt file ảnh vào thư mục này (`public/images/`):
- `vietnam-background.jpg` (khuyến nghị)
- `vietnam-background.png`
- `vietnam-background.webp`

### Bước 2: Mở file src/components/VideoBackground.jsx

Thay đổi biến `backgroundImage`:

```jsx
// Cách 1: Ảnh từ thư mục public
const backgroundImage = '/images/vietnam-background.jpg';

// Cách 2: Ảnh từ URL
const backgroundImage = 'https://images.unsplash.com/photo-1528164344705-47542687000d';
```

### Bước 3: Điều chỉnh độ mờ (tùy chọn)

Trong file `src/index.css`, tìm class `.image-background` và điều chỉnh:

```css
.image-background {
  opacity: 0.15; /* Thay đổi từ 0.1 đến 0.2 */
  filter: blur(1px) grayscale(15%); /* Điều chỉnh blur và grayscale */
}
```

## 🎨 Đề xuất ảnh phù hợp

### Chủ đề Việt Nam:
1. 🌾 **Đồng lúa chín** - tông vàng ấm, phù hợp với theme
2. 🎋 **Rừng tre** - xanh mát, hợp với màu jade
3. 🍜 **Món ăn Việt Nam** - food photography đẹp
4. 🏮 **Chợ, phố cổ** - tông ấm, có sự sống
5. 🌸 **Ao sen, hoa sen** - thanh tịnh, truyền thống
6. 🏞️ **Làng quê Việt Nam** - nhà sàn, vườn, ao

### Yêu cầu ảnh:
- **Độ phân giải**: ≥ 1920x1080 (Full HD)
- **Format**: JPG, PNG, WebP
- **Tông màu**: Ấm áp, xanh lá, nâu gỗ
- **Composition**: Nhiều khoảng trống, không quá rối
- **Kích thước**: < 500KB (đã optimize)

## 🌐 Nguồn ảnh miễn phí chất lượng cao

### Tìm kiếm "Vietnam":
- **Unsplash**: https://unsplash.com/s/photos/vietnam
- **Pexels**: https://www.pexels.com/vi-vn/search/vietnam/
- **Pixabay**: https://pixabay.com/images/search/vietnam/

### Ảnh đề xuất từ Unsplash:
```
Đồng lúa: https://unsplash.com/s/photos/vietnam-rice-field
Tre: https://unsplash.com/s/photos/bamboo
Món ăn VN: https://unsplash.com/s/photos/vietnamese-food
Phố cổ: https://unsplash.com/s/photos/hoi-an
```

## 🎨 Điều chỉnh hiệu ứng

### Độ mờ:
```css
.image-background {
  opacity: 0.15;  /* 0.1 (rất mờ) → 0.2 (rõ hơn) */
}
```

### Blur và màu:
```css
filter: blur(1px) grayscale(15%);
/* blur: 0-3px
   grayscale: 0-30% (0 = màu gốc, 100 = đen trắng) */
```

### Overlay gradient:
```css
.image-overlay {
  background: linear-gradient(
    135deg,
    rgba(248, 245, 236, 0.85) 0%,   /* Điều chỉnh 0.75-0.9 */
    rgba(248, 245, 236, 0.75) 50%,
    rgba(248, 245, 236, 0.85) 100%
  );
}
```

## ⚡ Tối ưu ảnh

### Sử dụng online tools:
- **TinyPNG**: https://tinypng.com/ (nén JPG/PNG)
- **Squoosh**: https://squoosh.app/ (Google tool)
- **Compressor.io**: https://compressor.io/

### Hoặc dùng ImageMagick:
```bash
# Resize và optimize
convert input.jpg -resize 1920x1080 -quality 85 output.jpg

# Convert sang WebP (nhẹ hơn)
cwebp -q 80 input.jpg -o output.webp
```

## 🚫 Tắt background image

Trong `src/components/VideoBackground.jsx`:

```jsx
const backgroundImage = ''; // Để trống
```

Hoặc xóa component trong `App.js`:
```jsx
// import ImageBackground from './components/VideoBackground';
// <ImageBackground />
```

## 📝 Ví dụ sử dụng

### Ảnh từ Unsplash:
```jsx
const backgroundImage = 'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1920&q=80';
```

### Ảnh từ thư mục public:
```jsx
const backgroundImage = '/images/vietnam-rice-field.jpg';
```

---

**Lưu ý**: Ảnh sẽ tự động mờ (opacity 0.15) và blur nhẹ để không làm ảnh hưởng đến nội dung chính của website.



