import { experience, education } from '../data/content.js';
import Text from './Text.jsx';
import './Experience.css';

function Timeline({ title, items }) {
  return (
    <div className="timeline">
      <h3 className="timeline__title">{title}</h3>
      <ol className="timeline__list">
        {items.map((item, i) => (
          <li key={i} className="timeline__item">
            <p className="timeline__time">
              <Text>{item.time}</Text>
            </p>
            <div>
              <h4 className="timeline__role">
                <Text>{item.title}</Text>
              </h4>
              <p className="timeline__org">
                <Text>{item.organization}</Text>
              </p>
              {item.details.length > 0 && (
                <ul className="timeline__details">
                  {item.details.map((d, j) => (
                    <li key={j}>
                      <Text>{d}</Text>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="kinh-nghiem" className="section section--soft">
      <div className="container">
        <h2 className="section-title">Kinh nghiệm &amp; học vấn</h2>
        <div className="experience">
          <Timeline title="Kinh nghiệm" items={experience} />
          <Timeline title="Học vấn" items={education} />
        </div>
      </div>
    </section>
  );
}
