import { NavLink } from 'react-router-dom';
import { Home, Calculator } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { chapterGroups } from '../config/chapterGroups';

export default function Sidebar({ isOpen, setIsOpen }) {
  const { currentUser } = useAuth();
  const close = () => setIsOpen(false);
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <nav id="chapter-navigation" className="sidebar-nav hub-nav" aria-label="Điều hướng chính">
        <NavLink to="/" className="nav-link" onClick={close}><Home size={18} />Trang chủ</NavLink>
        <NavLink to="/calculators" className="nav-link" onClick={close}><Calculator size={18} />Máy tính kết cấu</NavLink>
        {chapterGroups.map(group => (
          <section key={group.name}>
            <h2>{group.name}</h2>
            {group.chapters.map(chapter => (
              <NavLink key={chapter.path} to={chapter.path} className="nav-link" onClick={close}>
                <span className="directory-code">{chapter.code}</span>{chapter.label}
              </NavLink>
            ))}
          </section>
        ))}
      </nav>
      {/* Sidebar Footer Account Section */}
      <div 
        style={{ 
          padding: '16px 20px', 
          borderTop: '1px solid var(--border-glass)', 
          marginTop: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}
      >
        {currentUser ? (
          <NavLink 
            to="/auth" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              textDecoration: 'none', 
              color: 'var(--text-primary)',
              width: '100%',
              overflow: 'hidden'
            }}
            onClick={() => setIsOpen(false)}
          >
            <div 
              style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%', 
                background: 'var(--accent-gradient)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 'bold',
                fontSize: '0.85rem',
                flexShrink: 0
              }}
            >
              {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {currentUser.name}
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {currentUser.email}
              </span>
            </div>
          </NavLink>
        ) : (
          <NavLink 
            to="/auth" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              textDecoration: 'none', 
              color: 'var(--text-secondary)',
              fontSize: '0.88rem',
              fontWeight: '600',
              transition: 'color var(--transition)'
            }}
            onClick={() => setIsOpen(false)}
          >
            Đăng nhập hệ thống
          </NavLink>
        )}
      </div>
    </aside>
  );
}
