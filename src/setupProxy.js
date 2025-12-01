/**
 * Proxy configuration cho React development server
 * Để forward requests từ /ai/* đến backend server
 * 
 * File này sẽ tự động được load bởi react-scripts
 */

const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  // Proxy requests bắt đầu với /ai/ đến backend server
  app.use(
    '/ai',
    createProxyMiddleware({
      target: process.env.REACT_APP_API_URL || 'http://localhost:8000',
      changeOrigin: true,
      // pathRewrite: {
      //   '^/ai': '/ai', // Giữ nguyên path
      // },
      onProxyReq: (proxyReq, req, res) => {
        console.log(`[Proxy] ${req.method} ${req.url} → ${proxyReq.protocol}//${proxyReq.host}${proxyReq.path}`);
      },
      onError: (err, req, res) => {
        console.error('[Proxy Error]', err.message);
        res.status(500).json({
          error: 'Proxy Error',
          message: err.message,
          hint: 'Đảm bảo backend server đang chạy tại ' + (process.env.REACT_APP_API_URL || 'http://localhost:8000')
        });
      }
    })
  );
};

