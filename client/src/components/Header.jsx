import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data/content.js';
import { isAutoScrolling } from '../utils/scroll.js';
import './Header.css';

// Các link trên thanh đầu trang. "id" phải khớp với id của từng phần trên trang chủ.
const NAV_ITEMS = [
  { id: 'gioi-thieu', label: 'Giới thiệu' },
  { id: 'du-an', label: 'Dự án' },
  { id: 'ky-nang', label: 'Kỹ năng' },
  { id: 'kinh-nghiem', label: 'Kinh nghiệm' },
  { id: 'lien-he', label: 'Liên hệ' },
];

// Tìm phần đang được xem: phần cuối cùng có đầu mục đã đi qua
// "vạch đọc" (ngay dưới thanh đầu trang, khoảng 1/3 màn hình).
function findActiveSection() {
  const header = document.querySelector('.header');
  const line = (header ? header.offsetHeight : 0) + window.innerHeight * 0.3;

  // Đã cuộn tới cuối trang -> chọn phần cuối (Liên hệ), vì nó có thể không lên tới vạch
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (atBottom) return NAV_ITEMS[NAV_ITEMS.length - 1].id;

  let active = null; // null = đang ở Hero, chưa gạch chân mục nào
  for (const item of NAV_ITEMS) {
    const el = document.getElementById(item.id);
    if (el && el.getBoundingClientRect().top <= line) active = item.id;
  }
  return active;
}

export default function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [active, setActive] = useState(null);

  // Trên trang chủ: theo dõi việc cuộn để đổi gạch chân
  useEffect(() => {
    if (!isHome) return;

    let frame = null;
    const update = () => {
      frame = null;
      // Trong lúc đang trượt tới một mục đã bấm, giữ nguyên gạch chân của mục đó
      // để nó không "nhảy" qua các mục ở giữa
      if (!isAutoScrolling()) setActive(findActiveSection());
    };
    // Gom nhiều lần cuộn liên tiếp thành 1 lần tính cho nhẹ máy
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('smoothscrollend', update);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('smoothscrollend', update);
    };
  }, [isHome]);

  // Trang chi tiết dự án thì gạch chân "Dự án"; trang khác thì không gạch mục nào
  const current = isHome ? active : pathname.startsWith('/du-an/') ? 'du-an' : null;

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__name">
          {profile.name}
        </Link>
        <nav className="header__nav" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              className={current === item.id ? 'is-active' : undefined}
              aria-current={current === item.id ? 'location' : undefined}
              // Bấm vào là gạch chân ngay, không chờ trượt xong
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
