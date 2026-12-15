import { Link } from 'react-router-dom';
import { profile } from '../data/content.js';
import Text from './Text.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <p className="hero__eyebrow">
          {profile.role} · {profile.location}
        </p>
        <h1 className="hero__name">{profile.name}</h1>
        <p className="hero__tagline">
          <Text>{profile.tagline}</Text>
        </p>
        <div className="hero__actions">
          <Link to="/#du-an" className="btn btn--primary">
            Xem dự án
          </Link>
          <Link to="/#lien-he" className="btn btn--outline">
            Liên hệ
          </Link>
        </div>
      </div>
    </section>
  );
}
