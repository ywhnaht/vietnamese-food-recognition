# Hướng Dẫn Deploy Vietnamese Food Recognition lên Git & Vercel

## Bước 1: Đẩy code lên GitHub

### 1.1. Khởi tạo Git repository
```bash
cd /home/ywhnaht/Workspace/ML/vietnamese-food-recognition
git init
git add .
git commit -m "Initial commit: Vietnamese Food Recognition App"
```

### 1.2. Tạo repository trên GitHub
1. Truy cập https://github.com/new
2. Đặt tên repository: `vietnamese-food-recognition`
3. Chọn **Public** (để deploy miễn phí trên Vercel)
4. **KHÔNG** chọn "Initialize this repository with a README"
5. Click **Create repository**

### 1.3. Kết nối và đẩy code lên GitHub
```bash
# Thay YOUR_USERNAME bằng username GitHub của bạn
git remote add origin https://github.com/YOUR_USERNAME/vietnamese-food-recognition.git
git branch -M main
git push -u origin main
```

**Lưu ý:** Nếu GitHub yêu cầu xác thực, bạn cần:
- Tạo Personal Access Token tại: https://github.com/settings/tokens
- Chọn "Generate new token (classic)"
- Chọn quyền: `repo` (full control of private repositories)
- Copy token và dùng làm password khi push

## Bước 2: Deploy lên Vercel

### 2.1. Tạo tài khoản Vercel (nếu chưa có)
1. Truy cập https://vercel.com/signup
2. Đăng nhập bằng GitHub account của bạn
3. Cho phép Vercel truy cập GitHub repositories

### 2.2. Deploy dự án
1. Vào Dashboard Vercel: https://vercel.com/dashboard
2. Click nút **"Add New..."** → **"Project"**
3. Chọn repository `vietnamese-food-recognition` từ danh sách
4. Click **"Import"**
5. Cấu hình dự án:
   - **Framework Preset**: Create React App
   - **Root Directory**: `./` (giữ mặc định)
   - **Build Command**: `npm run build` (giữ mặc định)
   - **Output Directory**: `build` (giữ mặc định)
   - **Install Command**: `npm install` (giữ mặc định)
6. Click **"Deploy"**

### 2.3. Chờ deploy hoàn thành
- Vercel sẽ tự động build và deploy ứng dụng
- Quá trình này mất khoảng 2-5 phút
- Sau khi hoàn thành, bạn sẽ có URL dạng: `https://vietnamese-food-recognition-xxx.vercel.app`

## Bước 3: Cập nhật code sau này

Mỗi khi bạn thay đổi code và muốn deploy lại:

```bash
# Thêm các file đã thay đổi
git add .

# Commit với message mô tả thay đổi
git commit -m "Mô tả thay đổi của bạn"

# Đẩy lên GitHub
git push origin main
```

**Vercel sẽ tự động detect và deploy lại** mỗi khi bạn push code mới lên GitHub!

## Lưu ý quan trọng

### ⚠️ API Backend
Dự án này sử dụng API backend. Bạn cần đảm bảo:
1. Backend API đang chạy và accessible từ internet
2. Cập nhật `API_BASE_URL` trong file `src/config/apiConfig.js` với URL backend thực tế
3. Backend cần enable CORS để frontend có thể gọi API

### 🔧 Environment Variables (nếu cần)
Nếu bạn cần lưu trữ thông tin nhạy cảm (API keys, URLs):
1. Vào Vercel Dashboard → Project Settings → Environment Variables
2. Thêm biến môi trường với prefix `REACT_APP_`
3. Ví dụ: `REACT_APP_API_URL=https://your-api.com`
4. Redeploy để áp dụng thay đổi

### 🌐 Custom Domain (Optional)
Nếu bạn muốn dùng domain riêng:
1. Vào Project Settings → Domains
2. Thêm domain của bạn
3. Cập nhật DNS records theo hướng dẫn của Vercel

## Troubleshooting

### Lỗi build trên Vercel
- Kiểm tra logs tại Build Logs
- Đảm bảo code build thành công locally: `npm run build`
- Kiểm tra dependencies trong `package.json`

### Lỗi routing (404 on refresh)
- File `vercel.json` đã được tạo để xử lý SPA routing
- Nếu vẫn lỗi, kiểm tra lại cấu hình trong file này

### Lỗi CORS khi call API
- Backend cần enable CORS headers
- Kiểm tra API URL trong `src/config/apiConfig.js`

## Tài liệu tham khảo
- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Guides](https://guides.github.com/)
- [Create React App Deployment](https://create-react-app.dev/docs/deployment/)

