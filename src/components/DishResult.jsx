import React, { useState, useEffect } from 'react';
import RestaurantList from './RestaurantList';
import MapView from './MapView';
import { getRestaurantsByDish } from '../utils/restaurantData';

const DishResult = ({ dish, uploadedImage }) => {
  const [activeTab, setActiveTab] = useState('info');
  const [restaurants, setRestaurants] = useState([]);
  const [loadingRestaurants, setLoadingRestaurants] = useState(false);

  useEffect(() => {
    if (dish && activeTab === 'restaurants') {
      loadRestaurants();
    }
  }, [dish, activeTab]);

  const loadRestaurants = async () => {
    setLoadingRestaurants(true);
    try {
      const data = await getRestaurantsByDish(dish.dishId);
      setRestaurants(data);
    } catch (error) {
      console.error('Error loading restaurants:', error);
    } finally {
      setLoadingRestaurants(false);
    }
  };

  const handleReset = () => {
    window.location.href = '/';
  };

  if (!dish) return null;

  return (
    <div className="w-full max-w-6xl mx-auto animate-slideUp">
      {/* Header với gradient mới + ảnh uploaded */}
      <div className="bg-gradient-to-br from-jade-500 via-jade-600 to-jade-700 rounded-t-3xl shadow-soft-lg overflow-hidden relative">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-5 bg-pattern"></div>
        
        <div className="px-6 md:px-10 py-8 md:py-10 relative z-10">
          <div className="flex flex-col lg:flex-row items-start gap-6">
            {/* Ảnh uploaded - Bên trái */}
            {uploadedImage && (
              <div className="w-full lg:w-64 flex-shrink-0">
                <div className="relative rounded-2xl overflow-hidden bg-white/10 backdrop-blur-sm border-2 border-white/30 shadow-soft-lg group">
                  <img
                    src={uploadedImage}
                    alt="Uploaded food"
                    className="w-full h-48 lg:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Badge "Ảnh gốc" */}
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-jade-700 px-2 py-1 rounded-lg text-xs font-semibold shadow-soft">
                    📸 Ảnh gốc
                  </div>
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-jade-900/20 to-transparent pointer-events-none"></div>
                </div>
              </div>
            )}

            {/* Thông tin món ăn - Bên phải */}
            <div className="flex-1 w-full">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30 flex-shrink-0">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-3xl md:text-5xl font-bold text-white mb-1">{dish.name}</h2>
                      <p className="text-jade-50 text-sm md:text-base">{dish.englishName}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-white/20 backdrop-blur-sm px-6 py-4 rounded-2xl border border-white/30 shadow-soft flex-shrink-0">
                    <p className="text-xs text-white/90 font-medium mb-1">Độ chính xác</p>
                    <p className="text-4xl font-bold text-white">{dish.confidence}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="bg-white/10 backdrop-blur-sm border-t border-white/20">
          <div className="flex">
            <button
              onClick={() => setActiveTab('info')}
              className={`flex-1 px-6 py-5 font-semibold transition-all duration-300 ${
                activeTab === 'info'
                  ? 'bg-cream-100 text-jade-700'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="hidden md:inline">Thông tin món ăn</span>
                <span className="md:hidden">Thông tin</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('restaurants')}
              className={`flex-1 px-6 py-5 font-semibold transition-all duration-300 ${
                activeTab === 'restaurants'
                  ? 'bg-cream-100 text-jade-700'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="hidden md:inline">Địa điểm ăn</span>
                <span className="md:hidden">Địa điểm</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-cream-100 rounded-b-3xl shadow-soft-lg overflow-hidden border-x border-b border-wood-200">
        {activeTab === 'info' ? (
          <div className="p-6 md:p-10">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                {/* Description */}
                <div className="bg-white rounded-2xl p-6 border border-wood-200 shadow-soft">
                  <h3 className="text-xl font-bold text-jade-800 mb-4 flex items-center">
                    <span className="w-10 h-10 bg-jade-500 rounded-2xl flex items-center justify-center mr-3">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </span>
                    Giới thiệu
                  </h3>
                  <p className="text-jade-700/80 leading-relaxed">{dish.description}</p>
                </div>

                {/* Origin & Characteristics */}
                <div className="grid gap-4">
                  <div className="bg-jade-50 rounded-2xl p-5 border border-jade-200">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 w-11 h-11 bg-jade-500 rounded-2xl flex items-center justify-center mr-4">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-jade-700 uppercase tracking-wide mb-2">Xuất xứ</p>
                        <p className="text-jade-800 font-medium">{dish.origin}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-wood-100 rounded-2xl p-5 border border-wood-300">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 w-11 h-11 bg-wood-500 rounded-2xl flex items-center justify-center mr-4">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-wood-800 uppercase tracking-wide mb-2">Đặc điểm</p>
                        <p className="text-wood-900 font-medium">{dish.characteristics}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Best Pairing */}
                <div className="bg-gradient-to-br from-jade-100 to-jade-50 rounded-2xl p-6 border border-jade-200">
                  <div className="flex items-center mb-3">
                    <svg className="w-7 h-7 text-jade-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="font-bold text-jade-800 text-lg">Ăn kèm với</h3>
                  </div>
                  <p className="text-jade-800 ml-10 font-medium">{dish.bestPairing}</p>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Ingredients */}
                <div>
                  <h3 className="text-xl font-bold text-jade-800 mb-5 flex items-center">
                    <span className="w-10 h-10 bg-wood-500 rounded-2xl flex items-center justify-center mr-3">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </span>
                    Nguyên liệu chính
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {dish.ingredients.map((ingredient, index) => (
                      <div 
                        key={index}
                        className="bg-white border border-wood-200 px-5 py-3 rounded-2xl text-sm text-jade-800 flex items-center hover:border-jade-300 hover:shadow-soft transition-all duration-300"
                      >
                        <span className="w-2.5 h-2.5 bg-jade-500 rounded-full mr-3"></span>
                        <span className="font-medium">{ingredient}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Nutritional Value */}
                <div className="bg-white rounded-2xl p-6 border border-wood-200 shadow-soft">
                  <h3 className="font-bold text-jade-800 mb-4 flex items-center text-lg">
                    <svg className="w-7 h-7 text-jade-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Giá trị dinh dưỡng
                  </h3>
                  <p className="text-jade-700/80 leading-relaxed">{dish.nutritionalValue}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 md:p-10">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Map */}
              <div>
                <h3 className="text-xl font-bold text-jade-800 mb-5 flex items-center">
                  <svg className="w-7 h-7 text-jade-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  Bản đồ
                </h3>
                <MapView restaurants={restaurants} />
              </div>

              {/* Restaurant List */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-xl font-bold text-jade-800 flex items-center">
                    <svg className="w-7 h-7 text-jade-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Gợi ý địa điểm
                  </h3>
                  <span className="text-sm text-jade-600/70 bg-jade-50 px-3 py-1 rounded-full font-medium">
                    {restaurants.length} quán
                  </span>
                </div>
                <div className="max-h-[520px] overflow-y-auto pr-2 custom-scrollbar">
                  <RestaurantList restaurants={restaurants} loading={loadingRestaurants} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Button */}
        <div className="px-6 md:px-10 pb-6 md:pb-10 pt-6 border-t border-wood-200">
          <button
            onClick={handleReset}
            className="w-full bg-gradient-to-r from-jade-500 to-jade-600 hover:from-jade-600 hover:to-jade-700 text-white font-bold py-5 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center shadow-soft hover:shadow-soft-lg transform hover:-translate-y-1"
          >
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Nhận diện món khác
          </button>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #F8F5EC;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #81C8B3;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #2C6450;
        }
      `}</style>
    </div>
  );
};

export default DishResult;
