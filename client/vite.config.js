import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Khi chạy "npm run dev", mọi yêu cầu bắt đầu bằng /api
// sẽ được chuyển sang server Express (cổng 3001) để xử lý form liên hệ.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
