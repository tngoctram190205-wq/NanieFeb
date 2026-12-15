/*
 * Server Express: CHỈ làm 1 việc là nhận form liên hệ và gửi email về cho bạn.
 * Mật khẩu email đọc từ file .env (không bao giờ ghi thẳng vào code).
 */
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import nodemailer from 'nodemailer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env'), quiet: true });

const PORT = Number(process.env.PORT) || 3001;
const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
const MAIL_TO = process.env.MAIL_TO || GMAIL_USER;

const mailReady = Boolean(GMAIL_USER && GMAIL_APP_PASSWORD);
if (!mailReady) {
  console.warn(
    '⚠  Chưa cấu hình email: hãy tạo file server/.env (xem server/.env.example). ' +
      'Form liên hệ sẽ báo lỗi cho tới khi cấu hình xong.'
  );
}

// "Người đưa thư": đăng nhập Gmail bằng App Password để gửi email
const transporter = mailReady
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
    })
  : null;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Kiểm tra dữ liệu gửi lên. Trả về câu báo lỗi, hoặc null nếu hợp lệ.
function validate({ name, email, message }) {
  if (typeof name !== 'string' || !name.trim()) return 'Thiếu họ tên.';
  if (name.length > 100) return 'Họ tên quá dài.';
  if (typeof email !== 'string' || !EMAIL_PATTERN.test(email.trim())) return 'Email không hợp lệ.';
  if (email.length > 200) return 'Email quá dài.';
  if (typeof message !== 'string' || !message.trim()) return 'Thiếu lời nhắn.';
  if (message.length > 5000) return 'Lời nhắn tối đa 5000 ký tự.';
  return null;
}

const app = express();
app.use(express.json({ limit: '20kb' }));

app.post('/api/contact', async (req, res) => {
  const body = req.body || {};
  const error = validate(body);
  if (error) return res.status(400).json({ error });

  if (!transporter) {
    return res.status(503).json({ error: 'Máy chủ chưa được cấu hình gửi email.' });
  }

  // Bỏ ký tự xuống dòng trong tên để không chèn được gì vào tiêu đề email
  const name = body.name.trim().replace(/[\r\n]+/g, ' ');
  const email = body.email.trim();
  const message = body.message.trim();

  try {
    await transporter.sendMail({
      from: `"Portfolio" <${GMAIL_USER}>`,
      to: MAIL_TO,
      replyTo: email, // bấm "Trả lời" trong Gmail sẽ trả lời thẳng người gửi
      subject: `[Portfolio] Lời nhắn từ ${name}`,
      text: `Họ tên: ${name}\nEmail: ${email}\n\n${message}`,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('Gửi email thất bại:', err.message);
    res.status(500).json({ error: 'Không gửi được email lúc này.' });
  }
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
