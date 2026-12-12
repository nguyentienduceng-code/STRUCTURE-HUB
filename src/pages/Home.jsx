import { calculatorGroupIds, moduleSearch } from '../config/moduleSearch';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone, User } from 'lucide-react';
import { chapterGroups } from '../config/chapterGroups';

export default function Home() {
  return (
    <div className="hub-directory">
      <h1>Tra cứu kết cấu</h1>
      <Link to="/calculators" className="directory-tools">
        <span><strong>Máy tính kết cấu</strong><small>{moduleSearch.length} công cụ theo {calculatorGroupIds.length} nhóm chuyên môn</small></span>
        <ArrowRight aria-hidden="true" />
      </Link>
      <h2>Thư viện chuyên đề</h2>
      <div className="directory-groups">
        {chapterGroups.map(group => (
          <section key={group.name}>
            <h3>{group.name}</h3>
            {group.chapters.map(chapter => (
              <Link key={chapter.path} to={chapter.path}>
                <span className="directory-code">{chapter.code}</span>
                <span>{chapter.label}</span>
              </Link>
            ))}
          </section>
        ))}
      </div>
      <details className="directory-author"><summary>Tác giả và liên hệ</summary>
      <section id="author" style={{ 
        marginTop: '60px', 
        padding: '24px 40px', 
        background: 'var(--bg-card)', 
        borderRadius: '24px', 
        border: '1px solid var(--border-glass)',
        boxShadow: 'var(--shadow-soft)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
            border: '2px solid var(--bg-primary)',
            flexShrink: 0
          }}>
            <User size={28} color="#fff" />
          </div>
          <div style={{ textAlign: 'left' }}>
            <h2 style={{ margin: '0 0 4px 0', fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-primary)' }}>
              Nguyễn Tiến Đức
            </h2>
            <p style={{ margin: '0', fontSize: '0.95rem', fontWeight: '600', color: 'var(--accent-primary)', letterSpacing: '0.02em' }}>
              Engineer Manager - Structural
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <a href="mailto:nguyentienduc.e@gmail.com" style={{ 
            display: 'flex', alignItems: 'center', gap: '8px', 
            background: 'var(--bg-glass)', border: '1px solid var(--border-glass)',
            padding: '10px 20px', borderRadius: '30px', color: 'var(--text-primary)',
            textDecoration: 'none', fontSize: '0.95rem', fontWeight: '600', transition: 'all 0.3s ease'
          }} className="author-link">
            <Mail size={18} color="var(--accent-primary)" /> Email
          </a>
          <a href="tel:0981019694" style={{ 
            display: 'flex', alignItems: 'center', gap: '8px', 
            background: 'var(--bg-glass)', border: '1px solid var(--border-glass)',
            padding: '10px 20px', borderRadius: '30px', color: 'var(--text-primary)',
            textDecoration: 'none', fontSize: '0.95rem', fontWeight: '600', transition: 'all 0.3s ease'
          }} className="author-link">
            <Phone size={18} color="var(--accent-primary)" /> Hotline
          </a>
          <a href="https://zalo.me/0981019694" target="_blank" rel="noopener noreferrer" style={{ 
            display: 'flex', alignItems: 'center', gap: '8px', 
            background: 'rgba(0, 104, 255, 0.1)', border: '1px solid rgba(0, 104, 255, 0.3)',
            padding: '10px 20px', borderRadius: '30px', color: '#0068ff',
            textDecoration: 'none', fontSize: '0.95rem', fontWeight: '600', transition: 'all 0.3s ease'
          }} className="author-link-zalo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.384 10.32c-.084-5.268-4.344-9.396-9.66-9.396-5.46 0-9.84 4.164-9.84 9.396 0 2.58.984 4.908 2.628 6.648L3.3 22.032c-.156.348-.024.78.3.936.12.06.252.084.384.084.216 0 .432-.084.588-.228l4.332-3.888c1.032.288 2.136.444 3.276.444 1.404 0 2.748-.288 3.96-.804l.144-.06.144.06c1.212.516 2.556.804 3.96.804 5.46 0 9.84-4.164 9.84-9.396 0-5.232-4.38-9.396-9.84-9.396zM11.724 17.52c-4.488 0-8.16-3.444-8.16-7.716 0-4.272 3.672-7.716 8.16-7.716 4.488 0 8.16 3.444 8.16 7.716 0 4.272-3.672 7.716-8.16 7.716z" />
              <path d="M14.652 8.76H8.784c-.468 0-.84.372-.84.84s.372.84.84.84h4.152l-4.752 4.092c-.228.192-.36.48-.36.78 0 .468.372.84.84.84h5.868c.468 0 .84-.372.84-.84s-.372-.84-.84-.84H10.536l4.752-4.092c.228-.192.36-.48.36-.78 0-.468-.372-.84-.84-.84z" />
            </svg>
            Zalo
          </a>
          <a href="https://www.facebook.com/nguyen.tien.uc.749949" target="_blank" rel="noopener noreferrer" style={{ 
            display: 'flex', alignItems: 'center', gap: '8px', 
            background: 'rgba(24, 119, 242, 0.1)', border: '1px solid rgba(24, 119, 242, 0.3)',
            padding: '10px 20px', borderRadius: '30px', color: '#1877F2',
            textDecoration: 'none', fontSize: '0.95rem', fontWeight: '600', transition: 'all 0.3s ease'
          }} className="author-link-fb">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg> Facebook
          </a>

        </div>
      </section>
      </details>
    </div>
  );
}
