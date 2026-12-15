import { useState } from 'react';
import { profile } from '../data/content.js';
import Text from './Text.jsx';
import './Contact.css';

const EMPTY = { name: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Kiểm tra dữ liệu trước khi gửi. Trả về danh sách lỗi theo từng ô.
function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Vui lòng nhập họ tên.';
  if (!values.email.trim()) errors.email = 'Vui lòng nhập email.';
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Email chưa đúng định dạng.';
  if (!values.message.trim()) errors.message = 'Vui lòng nhập lời nhắn.';
  else if (values.message.length > 5000) errors.message = 'Lời nhắn tối đa 5000 ký tự.';
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  // status: 'idle' (chưa gửi) | 'sending' (đang gửi) | 'success' | 'error'
  const [status, setStatus] = useState('idle');
  const [serverMessage, setServerMessage] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    // Gõ lại thì xoá lỗi của ô đó
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('sending');
    setServerMessage('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000), // chờ tối đa 15 giây
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Máy chủ đang gặp sự cố.');
      setStatus('success');
      setValues(EMPTY);
    } catch (err) {
      setStatus('error');
      setServerMessage(
        err.name === 'TimeoutError' || err.name === 'TypeError'
          ? 'Không kết nối được máy chủ.'
          : err.message
      );
    }
  }

  return (
    <section id="lien-he" className="section">
      <div className="container contact">
        <div className="contact__info">
          <h2 className="section-title">Liên hệ</h2>
          <p className="contact__lead">
            Bạn có cơ hội phù hợp hoặc muốn trao đổi thêm? Hãy gửi lời nhắn, tôi sẽ phản hồi qua email.
          </p>

          <dl className="contact__list">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                {profile.linkedin ? (
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    {profile.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
                  </a>
                ) : (
                  <Text>{'[CẦN BỔ SUNG]'}</Text>
                )}
              </dd>
            </div>
          </dl>

          {profile.cvFile ? (
            <a href={profile.cvFile} download className="btn btn--primary">
              Tải CV (PDF)
            </a>
          ) : (
            <p className="contact__cv-missing">
              Nút Tải CV: <Text>{'[CẦN BỔ SUNG]'}</Text>
            </p>
          )}
        </div>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="form__field">
            <label htmlFor="name">Họ tên</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && <p id="name-error" className="form__error">{errors.name}</p>}
          </div>

          <div className="form__field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && <p id="email-error" className="form__error">{errors.email}</p>}
          </div>

          <div className="form__field">
            <label htmlFor="message">Lời nhắn</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              value={values.message}
              onChange={handleChange}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message && <p id="message-error" className="form__error">{errors.message}</p>}
          </div>

          <button type="submit" className="btn btn--primary form__submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Đang gửi…' : 'Gửi lời nhắn'}
          </button>

          {/* aria-live: trình đọc màn hình sẽ đọc thông báo này khi nó thay đổi */}
          <div aria-live="polite">
            {status === 'success' && (
              <p className="form__status form__status--success">
                ✓ Đã gửi thành công. Cảm ơn bạn, tôi sẽ phản hồi sớm!
              </p>
            )}
            {status === 'error' && (
              <p className="form__status form__status--error">
                ✗ Gửi thất bại: {serverMessage} Vui lòng thử lại, hoặc email trực tiếp tới{' '}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
