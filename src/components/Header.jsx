import { matchesSearch } from '../utils/searchText';
import { chapterGroups } from '../config/chapterGroups';
import { moduleSearch } from '../config/moduleSearch';
import { phase2ModuleLinks } from './phase2ModuleLinks';

const searchIndex = [
  { title: 'Danh mục máy tính kết cấu', path: '/calculators' },
  ...chapterGroups.flatMap(group => group.chapters.map(chapter => ({
    title: chapter.label, keywords: chapter.description, path: chapter.path,
  }))),
  ...moduleSearch.map(item => ({
    ...item, path: `/calculators?module=${item.id}`, keywords: phase2ModuleLinks.find(link => link.id === item.id)?.title,
  })),
  { title: 'Mô men quán tính, tiết diện và vòng tròn Mohr', path: '/engineering-foundations' },
];
import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, Sun, Moon, LogIn, LogOut, User as UserIcon, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Logo from './icons/Logo';

export default function Header({ isSidebarOpen, toggleSidebar, theme, toggleTheme }) {
  const { currentUser, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();


  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getInitial = (name) => name ? name.charAt(0).toUpperCase() : 'U';

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key !== 'Escape') return;
      if (dropdownOpen) {
        setDropdownOpen(false);
        dropdownRef.current?.querySelector('button')?.focus();
      }
      if (isSidebarOpen) {
        toggleSidebar();
        document.querySelector('.menu-toggle')?.focus();
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [dropdownOpen, isSidebarOpen, toggleSidebar]);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    function handleSearchOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearch(false);
      }
    }
    document.addEventListener('mousedown', handleSearchOutside);
    return () => document.removeEventListener('mousedown', handleSearchOutside);
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim()) {
      const results = searchIndex.filter(item => 
        matchesSearch(query, [item.title, item.keywords, item.alias, item.code, item.standard])
      );
      setSearchResults(results);
      setShowSearch(true);
    } else {
      setShowSearch(false);
    }
  };

  return (
    <header className="header">
      <div className="header-identity">
        <button type="button" className="menu-toggle" onClick={toggleSidebar}
          aria-label="Menu chuyên đề" aria-expanded={isSidebarOpen} aria-controls="chapter-navigation">
          <Menu size={22} />
        </button>
        <Link className="header-brand" to="/" aria-label="STRUCTURE-HUB, Trang chủ">
          <Logo size={24} color="currentColor" /><span className="brand-name">Structure Hub</span>
        </Link>
      </div>

      <div className="header-actions">
        <div className="search-bar header-search" ref={searchRef}>
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            aria-label="Tìm trên toàn ứng dụng"
            placeholder="Tìm kiếm"
            value={searchQuery}
            onChange={handleSearch}
            onFocus={() => { if (searchQuery.trim()) setShowSearch(true); }}
            onKeyDown={event => { if (event.key === 'Escape') setShowSearch(false); }}
          />
          {showSearch && (
            <div className="header-search-results">
              {!searchResults.length && <p role="status">Không tìm thấy kết quả.</p>}
              {searchResults.map((result, index) => (
                <Link
                  key={index}
                  to={result.path}
                  onClick={() => setShowSearch(false)}
                  className="search-result-item"
                >
                  {result.title}
                </Link>
              ))}
            </div>
          )}
        </div>

        <button type="button" className="header-icon-button" onClick={toggleTheme} aria-label="Đổi chế độ sáng tối">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {currentUser ? (
          <div className="user-dropdown-container" ref={dropdownRef} style={{ position: 'relative' }}>
            <button 
              type="button"
              className="header-icon-button header-account"
              aria-label="Tài khoản"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent-formula)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '14px'
              }}>
                {getInitial(currentUser.name)}
              </div>
              <span className="header-account-label">
                {currentUser.name?.split(' ')[0]}
              </span>
              <ChevronDown className="header-account-label" size={16} />
            </button>

            {dropdownOpen && (
              <div className="user-dropdown-menu" style={{
                position: 'absolute', top: '100%', right: '0', marginTop: '10px',
                width: '240px', background: 'var(--bg-card)', border: '1px solid var(--border-glass)',
                borderRadius: '16px', boxShadow: 'var(--shadow-soft)', backdropFilter: 'blur(var(--glass-blur))',
                padding: '8px', zIndex: 100, animation: 'fadeIn 0.2s ease-out'
              }}>
                <div style={{ padding: '12px', borderBottom: '1px solid var(--border-glass)', marginBottom: '8px' }}>
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{currentUser.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px', wordBreak: 'break-all' }}>{currentUser.email}</div>
                </div>
                <button 
                  onClick={() => { setDropdownOpen(false); navigate('/auth'); }}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', background: 'transparent', border: 'none', borderRadius: '8px', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.9rem', textAlign: 'left', transition: 'background 0.2s' }}
                  className="dropdown-item"
                >
                  <UserIcon size={18} /> Hồ sơ của tôi
                </button>
                <button 
                  onClick={() => { setDropdownOpen(false); logout(); navigate('/'); }}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', background: 'transparent', border: 'none', borderRadius: '8px', color: 'var(--red)', cursor: 'pointer', fontSize: '0.9rem', textAlign: 'left', transition: 'background 0.2s' }}
                  className="dropdown-item"
                >
                  <LogOut size={18} /> Đăng xuất
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/auth" className="header-login header-icon-button" aria-label="Đăng nhập">
            <LogIn size={18} />
            <span className="header-account-label">Đăng nhập</span>
          </Link>
        )}
      </div>
    </header>
  );
}
