import { profile, about } from '../data/content.js';
import Text from './Text.jsx';
import './About.css';

export default function About() {
  return (
    <section id="gioi-thieu" className="section">
      <div className="container about">
        <div className="about__photo">
          {profile.photo ? (
            <img src={profile.photo} alt={`Ảnh chân dung ${profile.name}`} />
          ) : (
            // Chưa có ảnh: hiện khung trống
            <div className="about__photo-empty">
              Ảnh chân dung
              <Text>{' [CẦN BỔ SUNG]'}</Text>
            </div>
          )}
        </div>
        <div className="about__text">
          <h2 className="section-title">Giới thiệu</h2>
          {about.map((para, i) => (
            <p key={i}>
              <Text>{para}</Text>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
