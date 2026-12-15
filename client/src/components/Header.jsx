import { Link } from 'react-router-dom';
import { profile } from '../data/content.js';
import './Header.css';

// Các link trên thanh đầu trang. "id" phải khớp với id của từng phần trên trang chủ.
const NAV_ITEMS = [
  { id: 'gioi-thieu', label: 'Giới thiệu' },
  { id: 'du-an', label: 'Dự án' },
  { id: 'ky-nang', label: 'Kỹ năng' },
  { id: 'kinh-nghiem', label: 'Kinh nghiệm' },
  { id: 'lien-he', label: 'Liên hệ' },
];

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__name">
          {profile.name}
        </Link>
        <nav className="header__nav" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => (
            <Link key={item.id} to={`/#${item.id}`}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
