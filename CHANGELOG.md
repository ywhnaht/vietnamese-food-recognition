# Changelog

All notable changes to this project will be documented in this file.

## [1.1.0] - 2025-11-30

### ✨ Added - Tích hợp AI API Backend

#### New Files
- `src/services/apiService.js` - Service để gọi API nhận diện món ăn
- `src/config/apiConfig.js` - Configuration cho API endpoint và settings
- `src/setupProxy.js` - Proxy middleware để forward requests đến backend
- `API_INTEGRATION.md` - Tài liệu hướng dẫn tích hợp API chi tiết

#### Updated Files
- `src/pages/HomePage.jsx`
  - Thay thế mock `recognizeDish()` bằng `recognizeFoodAPI()`
  - Thêm error handling và fallback mechanism
  - Thêm function `mapPredictionToDishId()` để map kết quả API
  - Thêm hiển thị error message khi API fail
  - Thêm state management cho error

- `src/components/DishResult.jsx`
  - Thêm hiển thị `deviceInfo` từ API response
  - Update UI để show device name và CUDA status

- `package.json`
  - Thêm dependency: `http-proxy-middleware@^2.0.6`

- `README.md`
  - Thêm section "🤖 Tích hợp AI API"
  - Update checklist tính năng tương lai
  - Thêm link đến API_INTEGRATION.md

### 🔧 Technical Details

#### API Service Features
- ✅ Safe JSON/Text parsing với fallback
- ✅ Timeout handling (30s)
- ✅ Comprehensive error handling
- ✅ Support multiple response formats
- ✅ Device info extraction
- ✅ Confidence normalization (0-1 → 0-100%)

#### Dish Name Mapping
Hỗ trợ mapping các format tên món ăn:
- `banh_mi` / `banh mi` → `banhMi`
- `bun_bo_hue` / `bun bo hue` → `bunBoHue`
- etc. (11 món ăn)

#### Proxy Configuration
- Development: `/ai/*` → `http://localhost:8000`
- Environment variable: `REACT_APP_API_URL`
- Error handling với helpful messages

### 🛡️ Reliability Features
- **Fallback mechanism**: Nếu API fail, tự động dùng mock data
- **Error display**: Hiển thị error message thân thiện cho user
- **Console logging**: Debug logs cho developers
- **Timeout protection**: Ngăn requests bị treo vô thời hạn

### 📝 Documentation
- Chi tiết API request/response format
- Hướng dẫn setup proxy cho development
- Deployment notes cho production
- Backend server requirements
- Example code snippets

### 🔄 Backward Compatibility
- Mock data vẫn được giữ lại trong `dishData.js`
- Tự động fallback nếu API không available
- Không breaking changes cho existing features

---

## [1.0.0] - Initial Release

### Features
- Upload ảnh món ăn (click hoặc drag & drop)
- Nhận diện 11 món ăn Việt Nam (mock data)
- Hiển thị thông tin chi tiết món ăn
- Bản đồ tương tác với React Leaflet
- Gợi ý nhà hàng tại Đà Nẵng
- Responsive design với TailwindCSS
- Beautiful gradient UI


