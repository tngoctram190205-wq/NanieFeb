import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { profile, projects } from '../data/content.js';
import Text from '../components/Text.jsx';
import NotFound from './NotFound.jsx';
import './ProjectDetail.css';

// Hiển thị một mục: nếu là danh sách thì ra gạch đầu dòng, nếu là chữ thì ra đoạn văn
function Body({ value, ordered }) {
  if (Array.isArray(value)) {
    const ListTag = ordered ? 'ol' : 'ul';
    return (
      <ListTag className="detail__list">
        {value.map((item, i) => (
          <li key={i}>
            <Text>{item}</Text>
          </li>
        ))}
      </ListTag>
    );
  }
  return (
    <p>
      <Text>{value}</Text>
    </p>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  // Đổi tiêu đề trên tab trình duyệt
  useEffect(() => {
    if (project) document.title = `${project.title} – ${profile.name}`;
    return () => {
      document.title = `${profile.name} – Portfolio MarCom`;
    };
  }, [project]);

  if (!project) return <NotFound />;

  // 6 mục theo đúng thứ tự yêu cầu
  const sections = [
    { label: 'Bối cảnh', value: project.context },
    { label: 'Mục tiêu', value: project.goal },
    { label: 'Vai trò của tôi', value: project.myRole },
    { label: 'Cách làm', value: project.process, ordered: true },
    { label: 'Kết quả', value: project.results },
    { label: 'Bài học', value: project.lessons },
  ];

  return (
    <article className="detail">
      <div className="container">
        <Link to="/#du-an" className="detail__back">
          ← Tất cả dự án
        </Link>

        <header className="detail__header">
          <h1 className="detail__title">
            <Text>{project.title}</Text>
          </h1>
          <dl className="detail__facts">
            <div>
              <dt>Đơn vị</dt>
              <dd><Text>{project.organization}</Text></dd>
            </div>
            <div>
              <dt>Thời gian</dt>
              <dd><Text>{project.time}</Text></dd>
            </div>
            <div>
              <dt>Vai trò</dt>
              <dd><Text>{project.role}</Text></dd>
            </div>
          </dl>
        </header>

        {sections.map((s, i) => (
          <section key={s.label} className="detail__block">
            <h2 className="detail__label">
              <span className="detail__num">{String(i + 1).padStart(2, '0')}</span>
              {s.label}
            </h2>
            <div className="detail__body">
              <Body value={s.value} ordered={s.ordered} />
            </div>
          </section>
        ))}

        <div className="detail__footer">
          <Link to="/#du-an" className="btn btn--outline">
            ← Xem các dự án khác
          </Link>
          <Link to="/#lien-he" className="btn btn--primary">
            Liên hệ với tôi
          </Link>
        </div>
      </div>
    </article>
  );
}
