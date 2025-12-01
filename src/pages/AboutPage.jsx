import React from 'react';
import { Link } from 'react-router-dom';

function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-soft-lg border border-wood-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-jade-500 to-jade-600 px-8 py-10 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-pattern"></div>
          <div className="relative z-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Về chúng tôi</h1>
            <p className="text-jade-50 text-lg">Vietnamese Food Recognition System</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-10 space-y-8">
          {/* Giới thiệu */}
          <section>
            <h2 className="text-2xl font-bold text-jade-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-jade-500 rounded-xl flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              Giới thiệu dự án
            </h2>
            <p className="text-jade-700/80 leading-relaxed">
              Hệ thống nhận diện món ăn đặc sản Việt Nam là một ứng dụng web sử dụng công nghệ 
              trí tuệ nhân tạo (AI) để nhận diện các món ăn truyền thống Việt Nam qua hình ảnh. 
              Dự án được phát triển nhằm giúp người dùng dễ dàng tìm hiểu về ẩm thực Việt, 
              từ nguồn gốc, nguyên liệu đến các địa điểm thưởng thức món ăn tại Đà Nẵng.
            </p>
          </section>

          {/* Tính năng */}
          <section>
            <h2 className="text-2xl font-bold text-jade-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-wood-500 rounded-xl flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </span>
              Tính năng nổi bật
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-jade-50 rounded-2xl p-5 border border-jade-200">
                <h3 className="font-bold text-jade-800 mb-2">🍜 Nhận diện món ăn</h3>
                <p className="text-sm text-jade-700/80">Nhận diện chính xác 11 món ăn đặc sản Việt Nam phổ biến</p>
              </div>
              <div className="bg-jade-50 rounded-2xl p-5 border border-jade-200">
                <h3 className="font-bold text-jade-800 mb-2">📚 Thông tin chi tiết</h3>
                <p className="text-sm text-jade-700/80">Xuất xứ, nguyên liệu, cách chế biến và giá trị dinh dưỡng</p>
              </div>
              <div className="bg-jade-50 rounded-2xl p-5 border border-jade-200">
                <h3 className="font-bold text-jade-800 mb-2">🗺️ Tìm nhà hàng</h3>
                <p className="text-sm text-jade-700/80">Gợi ý quán ăn tại Đà Nẵng với bản đồ tương tác</p>
              </div>
              <div className="bg-jade-50 rounded-2xl p-5 border border-jade-200">
                <h3 className="font-bold text-jade-800 mb-2">📱 Responsive</h3>
                <p className="text-sm text-jade-700/80">Giao diện đẹp, tối ưu trên mọi thiết bị</p>
              </div>
            </div>
          </section>

          {/* Công nghệ */}
          <section>
            <h2 className="text-2xl font-bold text-jade-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-jade-500 rounded-xl flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </span>
              Công nghệ sử dụng
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-gradient-to-br from-jade-400 to-jade-600 rounded-2xl mx-auto mb-3 flex items-center justify-center text-2xl font-bold text-white">
                  ⚛️
                </div>
                <h4 className="font-bold text-jade-800 mb-1">ReactJS 18</h4>
                <p className="text-xs text-jade-600/70">UI Library</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-gradient-to-br from-wood-400 to-wood-600 rounded-2xl mx-auto mb-3 flex items-center justify-center text-2xl font-bold text-white">
                  🎨
                </div>
                <h4 className="font-bold text-jade-800 mb-1">TailwindCSS 3</h4>
                <p className="text-xs text-jade-600/70">CSS Framework</p>
              </div>
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-gradient-to-br from-jade-400 to-jade-600 rounded-2xl mx-auto mb-3 flex items-center justify-center text-2xl font-bold text-white">
                  🗺️
                </div>
                <h4 className="font-bold text-jade-800 mb-1">React Leaflet</h4>
                <p className="text-xs text-jade-600/70">Interactive Maps</p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <div className="bg-gradient-to-br from-jade-500 to-jade-600 rounded-2xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-3">Bắt đầu nhận diện món ăn</h3>
            <p className="text-jade-50 mb-5">Tải lên hình ảnh món ăn và khám phá ngay!</p>
            <Link 
              to="/"
              className="inline-flex items-center bg-white text-jade-600 font-bold px-6 py-3 rounded-xl hover:bg-jade-50 transition-colors duration-300"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              Bắt đầu ngay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;



