// Hiển thị một đoạn chữ. Nếu trong chữ có "[CẦN BỔ SUNG]" thì tô vàng phần đó
// để bạn dễ nhìn ra chỗ còn thiếu thông tin.
const MARK = '[CẦN BỔ SUNG]';

export default function Text({ children }) {
  if (typeof children !== 'string' || !children.includes(MARK)) {
    return children;
  }
  const parts = children.split(MARK);
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && <mark className="todo">{MARK}</mark>}
    </span>
  ));
}
