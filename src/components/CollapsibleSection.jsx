import { useLocation } from 'react-router-dom';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function CollapsibleSection({ title, children, defaultOpen = false, icon: Icon }) {
  const { pathname } = useLocation();
  const storageKey = typeof title === 'string' ? `structure-hub:section-open:${pathname}:${title}` : null;
  const [isOpen, setIsOpen] = useState(() => {
    const saved = storageKey && sessionStorage.getItem(storageKey);
    return saved == null ? defaultOpen : saved === 'true';
  });

  function toggle() {
    setIsOpen(!isOpen);
    if (storageKey) sessionStorage.setItem(storageKey, String(!isOpen));
  }

  return (
    <div className="collapsible-card">
      <button 
        className={`collapsible-header ${isOpen ? 'open' : ''}`}
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
      >
        <div className="collapsible-title">
          {Icon && <Icon size={20} className="collapsible-icon" />}
          <h3>{title}</h3>
        </div>
        <div className={`chevron-container ${isOpen ? 'open' : ''}`}>
          <ChevronDown size={24} className="collapsible-chevron" />
        </div>
      </button>
      
      <div className={`collapsible-content-wrapper ${isOpen ? 'open' : ''}`} inert={!isOpen}>
        <div className="collapsible-content-inner">
          <div className="card-content">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
