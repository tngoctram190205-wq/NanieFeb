import { profile } from '../data/content.js';

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        padding: '24px 0',
        color: 'var(--muted)',
        fontSize: '0.875rem',
      }}
    >
      <div className="container">
        © {new Date().getFullYear()} {profile.name}
      </div>
    </footer>
  );
}
