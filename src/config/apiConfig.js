/**
 * API Configuration
 * Cấu hình endpoint cho AI server
 */

// API Base URL - có thể thay đổi tùy theo môi trường
export const API_CONFIG = {
  // Endpoint nhận diện món ăn
  RECOGNIZE_ENDPOINT: '/ai/recognise/',
  
  // Base URL (nếu cần - mặc định sẽ dùng same-origin)
  BASE_URL: 'https://foodserverai-production.up.railway.app',
  
  // Timeout cho request (ms)
  TIMEOUT: 30000,
  
  // Các setting khác
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ACCEPTED_IMAGE_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
};

export default API_CONFIG;

