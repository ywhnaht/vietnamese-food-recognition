import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UploadZone from '../components/UploadZone';
import { recognizeDish } from '../data/dishData';
import { recognizeFoodAPI } from '../services/apiService';
import { vietnameseDishes } from '../data/dishData';

function HomePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const dishes = [
    { name: 'Bánh mì', icon: '🥖' },
    { name: 'Bánh xèo', icon: '🥞' },
    { name: 'Bún bò Huế', icon: '🍜' },
    { name: 'Bún đậu mắm tôm', icon: '🍲' },
    { name: 'Bún thịt nướng', icon: '🍝' },
    { name: 'Cao lầu', icon: '🍜' },
    { name: 'Cơm tấm', icon: '🍚' },
    { name: 'Gỏi cuốn', icon: '🌯' },
    { name: 'Hủ tiếu', icon: '🍜' },
    { name: 'Mì Quảng', icon: '🍜' },
    { name: 'Phở', icon: '🍜' }
  ];

  // Hàm chuyển đổi tên món ăn từ API sang dishId
  const mapPredictionToDishId = (prediction) => {
    // Chuẩn hóa tên món ăn (lowercase, replace _ và space thành -)
    const normalized = prediction.toLowerCase().trim().replace(/[_ ]/g, '-');
    
    // Mapping các tên có thể trả về từ API sang key trong database
    const mappings = {
      'banh-mi': 'banh-mi',
      'banh-xeo': 'banh-xeo',
      'bun-bo-hue': 'bun-bo-hue',
      'bun-dau-mam-tom': 'bun-dau-mam-tom',
      'bun-thit-nuong': 'bun-thit-nuong',
      'cao-lau': 'cao-lau',
      'com-tam': 'com-tam',
      'goi-cuon': 'goi-cuon',
      'hu-tieu': 'hu-tieu',
      'mi-quang': 'mi-quang',
      'pho': 'pho',
    };

    return mappings[normalized] || normalized;
  };

  const handleImageSelect = async (file) => {
    setIsLoading(true);
    setError(null);

    try {
      // Đọc ảnh để preview
      const reader = new FileReader();
      const uploadedImagePromise = new Promise((resolve) => {
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });

      // Gọi API thật
      const apiResult = await recognizeFoodAPI(file);
      const uploadedImage = await uploadedImagePromise;

      console.log('API Result:', apiResult);

      // Map prediction từ API sang dishId
      const dishId = mapPredictionToDishId(apiResult.prediction);
      console.log('Prediction:', apiResult.prediction, '→ dishId:', dishId);
      
      const dishData = vietnameseDishes[dishId];
      console.log('Dish data found:', dishData ? 'YES' : 'NO');

      if (!dishData) {
        // Nếu không tìm thấy món ăn trong database, dùng mock data
        console.warn(`Dish ${apiResult.prediction} not found in database, using mock data`);
        const fallbackResult = recognizeDish();
        navigate('/result', { 
          state: { 
            dish: {
              ...fallbackResult,
              confidence: (apiResult.confidence * 100).toFixed(1),
              deviceInfo: apiResult.deviceInfo
            }, 
            uploadedImage 
          } 
        });
      } else {
        // Kết hợp data từ API với database
        const result = {
          dishId,
          ...dishData,
          confidence: (apiResult.confidence * 100).toFixed(1),
          deviceInfo: apiResult.deviceInfo
        };

        // Navigate đến trang result với data
        navigate('/result', { 
          state: { 
            dish: result, 
            uploadedImage 
          } 
        });
      }

    } catch (err) {
      console.error('Error recognizing food:', err);
      setError(err.message || 'Có lỗi xảy ra khi nhận diện món ăn');
      
      // Fallback về mock data nếu API lỗi
      alert(`Lỗi kết nối API: ${err.message}\n\nSẽ sử dụng dữ liệu mô phỏng.`);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = recognizeDish();
        navigate('/result', { 
          state: { 
            dish: result, 
            uploadedImage: reader.result 
          } 
        });
      };
      reader.readAsDataURL(file);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center mb-8 animate-fadeIn">
        <h2 className="text-4xl md:text-6xl font-bold text-jade-800 mb-5 leading-tight">
          Khám phá <span className="text-gradient">Ẩm thực Việt Nam</span>
        </h2>
        <p className="text-jade-600/80 text-base md:text-xl max-w-2xl mx-auto leading-relaxed">
          Sử dụng công nghệ AI để nhận diện món ăn, tìm hiểu nguồn gốc, nguyên liệu 
          và khám phá các nhà hàng tại Đà Nẵng
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-3xl mx-auto animate-slideDown">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
            <div className="flex items-start">
              <svg className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className="font-semibold text-red-800 mb-1">Lỗi kết nối API</h4>
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Zone */}
      <div className="max-w-3xl mx-auto animate-scaleIn">
        <UploadZone onImageSelect={handleImageSelect} isLoading={isLoading} />
      </div>

      {/* Supported Dishes */}
      <div className="max-w-4xl mx-auto animate-slideUp">
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-soft border border-wood-200">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-jade-800 mb-3 flex items-center justify-center">
              <svg className="w-7 h-7 text-jade-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Các món ăn được hỗ trợ
            </h3>
            <p className="text-jade-600/70 text-sm">11 món ăn đặc sản Việt Nam phổ biến nhất</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {dishes.map((dish, index) => (
              <div
                key={index}
                className="bg-cream-100 hover:bg-jade-50 border border-wood-200 hover:border-jade-300 px-4 py-3 rounded-2xl text-sm font-medium text-jade-800 transition-all duration-300 flex items-center hover:shadow-soft transform hover:-translate-y-1"
              >
                <span className="text-2xl mr-2">{dish.icon}</span>
                <span>{dish.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;


