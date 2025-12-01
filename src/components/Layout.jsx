import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import AnimatedBackground from './AnimatedBackground';

function Layout({ children }) {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-cream-100 relative overflow-hidden">
      {/* Animated Background (Image/GIF/Video) */}
      <AnimatedBackground />

      {/* Vietnamese decorative elements */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        {/* Bamboo leaves decoration - top left */}
        <div className="absolute top-20 left-10 w-64 h-64 opacity-[0.03]">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <g fill="#81C8B3">
              <ellipse cx="100" cy="50" rx="60" ry="15" transform="rotate(-30 100 50)" />
              <ellipse cx="100" cy="80" rx="60" ry="15" transform="rotate(30 100 80)" />
              <ellipse cx="100" cy="110" rx="60" ry="15" transform="rotate(-30 100 110)" />
              <ellipse cx="100" cy="140" rx="60" ry="15" transform="rotate(30 100 140)" />
              <ellipse cx="100" cy="170" rx="60" ry="15" transform="rotate(-30 100 170)" />
            </g>
          </svg>
        </div>

        <div className="absolute bottom-20 right-10 w-80 h-80 opacity-[0.025]">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" stroke="#B58B60" strokeWidth="2">
              <path d="M100 80 Q85 100 100 120 Q115 100 100 80z" />
              <path d="M100 80 Q70 95 60 115 Q85 110 100 120z" />
              <path d="M100 80 Q130 95 140 115 Q115 110 100 120z" />
              <circle cx="100" cy="120" r="10" fill="#B58B60" fillOpacity="0.1" />
            </g>
          </svg>
        </div>

        <div className="absolute top-1/3 right-20 w-32 h-96 opacity-[0.04]">
          <svg viewBox="0 0 100 300" xmlns="http://www.w3.org/2000/svg">
            <g stroke="#81C8B3" strokeWidth="3" fill="none">
              <line x1="30" y1="0" x2="30" y2="300" />
              <line x1="30" y1="60" x2="40" y2="65" />
              <line x1="30" y1="120" x2="40" y2="125" />
              <line x1="70" y1="0" x2="70" y2="300" />
              <line x1="70" y1="45" x2="80" y2="50" />
              <line x1="70" y1="105" x2="80" y2="110" />
            </g>
          </svg>
        </div>

        <div className="absolute top-1/2 left-20 w-48 h-48 opacity-[0.025]">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" stroke="#B58B60" strokeWidth="1.5">
              <circle cx="100" cy="100" r="80" />
              <circle cx="100" cy="100" r="60" />
              <circle cx="100" cy="100" r="40" />
              <line x1="100" y1="20" x2="100" y2="180" />
              <line x1="20" y1="100" x2="180" y2="100" />
            </g>
          </svg>
        </div>

        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-jade-500/[0.02] via-transparent to-wood-500/[0.02]"></div>
      </div>

      {/* Header */}
      <header className="relative z-50 bg-white/90 backdrop-blur-md shadow-soft sticky top-0 border-b border-jade-300/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center group">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-jade-300 to-jade-600 rounded-3xl flex items-center justify-center mr-3 shadow-soft transform group-hover:scale-105 transition-transform duration-300">
                <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-jade-600">
                  Nhận diện món ăn Việt Nam
                </h1>
                <p className="text-xs md:text-sm text-jade-600/70 mt-0.5">
                  Vietnamese Food Recognition
                </p>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="flex items-center gap-2">
              <Link
                to="/"
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  isActive('/') || isActive('/result')
                    ? 'bg-jade-500 text-white shadow-soft'
                    : 'text-jade-700 hover:bg-jade-50'
                }`}
              >
                <span className="hidden sm:inline">Trang chủ</span>
                <span className="sm:hidden">🏠</span>
              </Link>
              <Link
                to="/about"
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  isActive('/about')
                    ? 'bg-jade-500 text-white shadow-soft'
                    : 'text-jade-700 hover:bg-jade-50'
                }`}
              >
                <span className="hidden sm:inline">Giới thiệu</span>
                <span className="sm:hidden">ℹ️</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-white/90 backdrop-blur-md border-t border-jade-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid md:grid-cols-3 gap-10 mb-8">
            <div>
              <h4 className="font-bold text-jade-800 mb-4">Về dự án</h4>
              <p className="text-sm text-jade-600/80 leading-relaxed">
                Hệ thống nhận diện món ăn đặc sản Việt Nam sử dụng công nghệ AI 
                để giúp bạn khám phá ẩm thực truyền thống.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-jade-800 mb-4">Công nghệ</h4>
              <ul className="space-y-2 text-sm text-jade-600/80">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-jade-500 rounded-full mr-3"></span>
                  ReactJS 18
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-jade-500 rounded-full mr-3"></span>
                  TailwindCSS 3
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-jade-500 rounded-full mr-3"></span>
                  React Leaflet
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-jade-800 mb-4">Liên hệ</h4>
              <p className="text-sm text-jade-600/80 leading-relaxed">
                Có câu hỏi hoặc góp ý? Chúng tôi rất vui được lắng nghe từ bạn!
              </p>
            </div>
          </div>
          <div className="border-t border-jade-200 pt-6 text-center">
            <p className="text-sm text-jade-600/70">
              © 2025 Vietnamese Food Recognition System. Made with ❤️ in Vietnam
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;



