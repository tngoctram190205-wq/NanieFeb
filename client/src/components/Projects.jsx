import { Link } from 'react-router-dom';
import { projects } from '../data/content.js';
import Text from './Text.jsx';
import './Projects.css';

export default function Projects() {
  return (
    <section id="du-an" className="section section--soft">
      <div className="container">
        <h2 className="section-title">Dự án</h2>
        <div className="projects">
          {projects.map((p) => (
            <Link key={p.slug} to={`/du-an/${p.slug}`} className="project-card">
              <p className="project-card__meta">
                <Text>{p.organization}</Text> · <Text>{p.time}</Text>
              </p>
              <h3 className="project-card__title">
                <Text>{p.title}</Text>
              </h3>
              <p className="project-card__role">
                Vai trò: <Text>{p.role}</Text>
              </p>
              <p className="project-card__summary">
                <Text>{p.summary}</Text>
              </p>
              <span className="project-card__more">Xem chi tiết →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
