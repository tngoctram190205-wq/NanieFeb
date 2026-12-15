/*
 * Cuộn mượt tới một phần của trang.
 * Dùng hiệu ứng "chậm – nhanh – chậm" (ease-in-out) để chuyển động trông tự nhiên.
 */

// Đường cong tốc độ: bắt đầu chậm, nhanh dần, rồi chậm lại khi gần tới nơi
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let animationId = null;
let scrolling = false;

// Cho các phần khác biết trang có đang tự cuộn hay không
export const isAutoScrolling = () => scrolling;

// Người dùng tự lăn chuột / chạm màn hình giữa chừng thì dừng hiệu ứng
function stop() {
  if (animationId) cancelAnimationFrame(animationId);
  animationId = null;
  if (scrolling) {
    scrolling = false;
    window.dispatchEvent(new Event('smoothscrollend'));
  }
  window.removeEventListener('wheel', stop);
  window.removeEventListener('touchstart', stop);
  window.removeEventListener('keydown', stop);
}

// Vị trí cần cuộn tới: đầu phần đó, chừa chỗ cho thanh đầu trang
function targetY(el) {
  const header = document.querySelector('.header');
  const offset = (header ? header.offsetHeight : 0) + 16;
  const y = el.getBoundingClientRect().top + window.scrollY - offset;
  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(y, maxY));
}

export function smoothScrollTo(el, { instant = false } = {}) {
  stop();
  const startY = window.scrollY;
  const endY = targetY(el);
  const distance = endY - startY;

  // Người dùng bật chế độ "giảm chuyển động" trong máy -> cuộn ngay, không hiệu ứng
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (instant || reduceMotion || Math.abs(distance) < 2) {
    window.scrollTo({ top: endY, behavior: 'instant' });
    window.dispatchEvent(new Event('smoothscrollend'));
    return;
  }

  // Thời gian trượt: xa thì lâu hơn một chút, trong khoảng 0,45 – 0,9 giây
  const duration = Math.min(900, Math.max(450, Math.abs(distance) * 0.35));
  const startTime = performance.now();
  scrolling = true;
  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });
  window.addEventListener('keydown', stop);

  const step = (now) => {
    const progress = Math.min(1, (now - startTime) / duration);
    window.scrollTo({ top: startY + distance * easeInOutCubic(progress), behavior: 'instant' });
    if (progress < 1) {
      animationId = requestAnimationFrame(step);
    } else {
      stop();
    }
  };
  animationId = requestAnimationFrame(step);
}
