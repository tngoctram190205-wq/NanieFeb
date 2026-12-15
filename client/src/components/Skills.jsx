import { Link } from 'react-router-dom';
import { skills, tools, projects } from '../data/content.js';
import Text from './Text.jsx';
import './Skills.css';

// Đổi slug -> tên dự án để hiện link
function projectTitle(slug) {
  const p = projects.find((x) => x.slug === slug);
  // Tên dự án mẫu có chứa "[CẦN BỔ SUNG]" -> bỏ phần đó cho gọn
  return p ? p.title.replace('[CẦN BỔ SUNG]', '').trim() : null;
}

function SkillList({ title, items }) {
  return (
    <div className="skills__group">
      <h3 className="skills__group-title">{title}</h3>
      <ul className="skills__list">
        {items.map((item) => {
          // Chỉ giữ những slug có dự án thật sự tồn tại
          const used = item.usedIn.filter((slug) => projectTitle(slug));
          return (
            <li key={item.name} className="skills__item">
              <span className="skills__name">
                <Text>{item.name}</Text>
              </span>
              <span className="skills__used">
                Đã dùng trong:{' '}
                {used.length === 0 ? (
                  <Text>{'[CẦN BỔ SUNG]'}</Text>
                ) : (
                  used.map((slug, i) => (
                    <span key={slug}>
                      {i > 0 && ', '}
                      <Link to={`/du-an/${slug}`}>{projectTitle(slug)}</Link>
                    </span>
                  ))
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="ky-nang" className="section">
      <div className="container">
        <h2 className="section-title">Kỹ năng &amp; công cụ</h2>
        <div className="skills">
          <SkillList title="Kỹ năng" items={skills} />
          <SkillList title="Công cụ" items={tools} />
        </div>
      </div>
    </section>
  );
}
