import { useState, useEffect, useLayoutEffect, useRef, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Skeleton from './components/Skeleton';
import { AuthProvider } from './context/AuthContext';

// Lazy loading tất cả 13 routes (Home + Pháp lý + 8 chuyên đề lý thuyết + Lý thuyết nâng cao + Calculators + Auth)
const Home = lazy(() => import('./pages/Home'));
const LegalStandards = lazy(() => import('./pages/LegalStandards'));
const EngineeringFoundations = lazy(() => import('./pages/EngineeringFoundations'));
const LoadsCombinations = lazy(() => import('./pages/LoadsCombinations'));
const RCComponents = lazy(() => import('./pages/RCComponents'));
const SteelComponents = lazy(() => import('./pages/SteelComponents'));
const MasonryComponents = lazy(() => import('./pages/MasonryComponents'));
const GlobalStability = lazy(() => import('./pages/GlobalStability'));
const GeotechnicalFoundations = lazy(() => import('./pages/GeotechnicalFoundations'));
const ParametersDefinitions = lazy(() => import('./pages/ParametersDefinitions'));
const AdvancedTheories = lazy(() => import('./pages/AdvancedTheories'));
const InteractiveCalculators = lazy(() => import('./pages/InteractiveCalculators'));
const Auth = lazy(() => import('./pages/Auth'));

function PageFallback() {
  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <Skeleton height="38px" width="40%" borderRadius="8px" />
      <Skeleton height="20px" width="70%" borderRadius="6px" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.25rem', marginTop: '1rem' }}>
        <Skeleton height="150px" borderRadius="12px" />
        <Skeleton height="150px" borderRadius="12px" />
        <Skeleton height="150px" borderRadius="12px" />
      </div>
      <Skeleton height="320px" width="100%" borderRadius="12px" style={{ marginTop: '1rem' }} />
    </div>
  );
}

function PageContent({ children }) {
  const container = useRef(null);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    container.current.scrollTop = 0;
  }, [pathname]);

  return <div className="page-content" ref={container}>{children}</div>;
}

import './styles/index.css';
import './styles/layout.css';
import './styles/phase2.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Theme state: default to 'dark' if no preference
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme : 'dark';
  });

  // Apply theme to document body and save to localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);


  // Global Formula Copy functionality
  useEffect(() => {
    const handleCopy = (e) => {
      const btn = e.target.closest('.formula-copy-button');
      if (!btn) return;
      
      const container = btn.parentElement;
      const clone = container.cloneNode(true);
      const btnClone = clone.querySelector('.copy-btn');
      if (btnClone) btnClone.remove();
      
      let text = clone.textContent.trim();
      text = text.replace(/\n/g, ' '); 
      
      navigator.clipboard.writeText(text);
      
      const svg = btn.querySelector('svg');
      const originalHtml = svg.innerHTML;
      svg.innerHTML = '<polyline points="20 6 9 17 4 12"></polyline>'; 
      setTimeout(() => {
        svg.innerHTML = originalHtml;
      }, 2000);
    };

    const markScrollableMath = new ResizeObserver(entries => {
      entries.forEach(({ target }) => {
        const needsScroll = target.scrollWidth > target.clientWidth + 1;
        if (needsScroll && target.clientWidth) {
          target.tabIndex = 0;
          target.setAttribute('role', 'region');
          target.setAttribute('aria-label', 'Công thức, cuộn ngang để xem đầy đủ');
        } else {
          target.removeAttribute('tabindex');
          target.removeAttribute('role');
          target.removeAttribute('aria-label');
        }
      });
    });
    const observer = new MutationObserver(records => {
      records.forEach(({ removedNodes }) => removedNodes.forEach(node => {
        if (node.nodeType !== Node.ELEMENT_NODE || node.isConnected) return;
        if (node.hasAttribute('data-scroll-math')) markScrollableMath.unobserve(node);
        node.querySelectorAll('[data-scroll-math]').forEach(formula => markScrollableMath.unobserve(formula));
      }));
      document.querySelectorAll('.formula-line:not([data-scroll-math]), .formula-block:not([data-scroll-math]), .katex-display:not([data-scroll-math])').forEach(formula => {
        formula.dataset.scrollMath = '';
        markScrollableMath.observe(formula);
      });
      const formulas = document.querySelectorAll('div[style*="Cambria Math"]:not(.has-copy-btn), .formula-card:not(.has-copy-btn), .formula-block:not(.has-copy-btn)');
      formulas.forEach(f => {
        f.classList.add('has-copy-btn');
        if (window.getComputedStyle(f).position === 'static') {
          f.style.position = 'relative';
        }
        
        const btn = document.createElement('button');
        btn.className = 'copy-btn formula-copy-button';
        btn.type = 'button';
        btn.title = 'Sao chép công thức';
        btn.setAttribute('aria-label', btn.title);
        btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
        f.appendChild(btn);
      });
    });

    document.addEventListener('click', handleCopy);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('click', handleCopy);
      observer.disconnect();
      markScrollableMath.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <AuthProvider>
      <Router>
      {theme === 'light' && (
        <div className="bg-animation">
          <div className="bg-orb bg-orb-1"></div>
          <div className="bg-orb bg-orb-2"></div>
          <div className="bg-orb bg-orb-3"></div>
        </div>
      )}
      <div className="app-container">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        {isSidebarOpen && (
          <div className="sidebar-backdrop" onClick={() => setIsSidebarOpen(false)}></div>
        )}
        <main className="main-content">
          <Header 
            isSidebarOpen={isSidebarOpen}
            toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
            theme={theme}
            toggleTheme={toggleTheme}
          />
          <PageContent>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/legal-standards" element={<LegalStandards />} />
                <Route path="/engineering-foundations" element={<EngineeringFoundations />} />
                <Route path="/loads-combinations" element={<LoadsCombinations />} />
                <Route path="/rc-components" element={<RCComponents />} />
                <Route path="/steel-components" element={<SteelComponents />} />
                <Route path="/masonry-components" element={<MasonryComponents />} />
                <Route path="/global-stability" element={<GlobalStability />} />
                <Route path="/geotechnical-foundations" element={<GeotechnicalFoundations />} />
                <Route path="/parameters" element={<ParametersDefinitions />} />
                <Route path="/advanced-theories" element={<AdvancedTheories />} />
                <Route path="/calculators" element={<InteractiveCalculators />} />
                <Route path="/auth" element={<Auth />} />
              </Routes>
            </Suspense>
          </PageContent>
        </main>
      </div>
    </Router>
  </AuthProvider>
  );
}

export default App;
