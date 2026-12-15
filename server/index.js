/*
 * Server Express: CHỈ làm 1 việc là nhận form liên hệ và gửi email về cho bạn.
 * Mật khẩu email đọc từ file .env (không bao giờ ghi thẳng vào code).
 * Phần gửi email nằm trong mail.js (dùng chung với bản chạy trên Vercel).
 */
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env'), quiet: true });

// Nạp mail.js SAU khi đọc .env
const { handleContact, isMailReady } = await import('./mail.js');

const PORT = Number(process.env.PORT) || 3001;

if (!isMailReady()) {
  console.warn(
    '⚠  Chưa cấu hình email: hãy tạo file server/.env (xem server/.env.example). ' +
      'Form liên hệ sẽ báo lỗi cho tới khi cấu hình xong.'
  );
}

const app = express();
app.use(express.json({ limit: '20kb' }));

app.post('/api/contact', async (req, res) => {
  const { status, body } = await handleContact(req.body || {});
  res.status(status).json(body);
});

// Khi đã build giao diện (client/dist), server phục vụ luôn trang web
// để chạy thật chỉ cần 1 lệnh. Khi phát triển thì Vite lo phần này.
const distDir = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  // Mọi đường link khác (ví dụ /du-an/abc) đều trả về index.html để React xử lý
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

// Link /api không tồn tại
app.use('/api', (req, res) => res.status(404).json({ error: 'Không tìm thấy.' }));

// Dữ liệu gửi lên sai định dạng JSON hoặc quá lớn
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 500).json({ error: 'Yêu cầu không hợp lệ.' });
});

app.listen(PORT, () => {
  console.log(`✓ Server đang chạy tại http://localhost:${PORT}`);
});
