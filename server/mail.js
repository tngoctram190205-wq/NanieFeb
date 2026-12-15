/*
 * Phần xử lý form liên hệ, dùng chung cho:
 * - server/index.js (chạy trên máy bằng npm run dev / npm start)
 * - api/contact.js (chạy trên Vercel khi đưa web lên mạng)
 * Mật khẩu email đọc từ biến môi trường (file .env trên máy, hoặc Environment Variables trên Vercel).
 */
import nodemailer from 'nodemailer';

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

let transporter = null;

export function isMailReady() {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

// "Người đưa thư": đăng nhập Gmail bằng App Password để gửi email
function getTransporter() {
  if (!transporter && isMailReady()) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
    });
  }
  return transporter;
}

// Nhận dữ liệu form, gửi email. Trả về { status, body } để trả lời trình duyệt.
export async function handleContact(body = {}) {
  const error = validate(body);
  if (error) return { status: 400, body: { error } };

  const mailer = getTransporter();
  if (!mailer) {
    return { status: 503, body: { error: 'Máy chủ chưa được cấu hình gửi email.' } };
  }

  // Bỏ ký tự xuống dòng trong tên để không chèn được gì vào tiêu đề email
  const name = body.name.trim().replace(/[\r\n]+/g, ' ');
  const email = body.email.trim();
  const message = body.message.trim();
  const { GMAIL_USER } = process.env;

  try {
    await mailer.sendMail({
      from: `"Portfolio" <${GMAIL_USER}>`,
      to: process.env.MAIL_TO || GMAIL_USER,
      replyTo: email, // bấm "Trả lời" trong Gmail sẽ trả lời thẳng người gửi
      subject: `[Portfolio] Lời nhắn từ ${name}`,
      text: `Họ tên: ${name}\nEmail: ${email}\n\n${message}`,
    });
    return { status: 200, body: { ok: true } };
  } catch (err) {
    console.error('Gửi email thất bại:', err.message);
    return { status: 500, body: { error: 'Không gửi được email lúc này.' } };
  }
}
