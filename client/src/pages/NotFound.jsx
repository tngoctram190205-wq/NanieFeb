import { Link } from 'react-router-dom';

// Hiện ra khi đường link không tồn tại
export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Không tìm thấy trang</h1>
        <p style={{ marginBottom: 24 }}>Đường link này không tồn tại hoặc đã được đổi.</p>
        <Link to="/" className="btn btn--primary">
          Về trang chủ
        </Link>
      </div>
    </section>
  );
}
