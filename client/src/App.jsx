import { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { smoothScrollTo } from './utils/scroll.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import NotFound from './pages/NotFound.jsx';

// Lo việc cuộn trang khi chuyển link:
// - Link có dấu # (ví dụ /#du-an): cuộn tới đúng phần đó
// - Link không có # : cuộn lên đầu trang
// Cùng một trang thì trượt mượt; vừa chuyển sang trang khác thì nhảy thẳng tới nơi
// (tránh phải trượt qua cả trang dài).
function ScrollManager() {
  // "key" đổi sau mỗi lần bấm link, nên bấm lại cùng một link vẫn cuộn đúng chỗ
  const { pathname, hash, key } = useLocation();
  const prevPathname = useRef(null);

  useEffect(() => {
    const samePage = prevPathname.current === pathname;
    prevPathname.current = pathname;

    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    smoothScrollTo(target || document.body, { instant: !samePage });
  }, [pathname, hash, key]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/du-an/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
