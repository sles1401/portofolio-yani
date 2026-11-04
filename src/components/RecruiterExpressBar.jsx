import React, { useRef } from 'react';
import { sound } from '../utils/audio';

export const RecruiterExpressBar = ({ onOpenModal, activeModal, onToggleDebug, debugVision, onToggleView }) => {
  const scrollContainerRef = useRef(null);

  const scrollNav = (direction) => {
    sound.playNavTick();
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'QUESTS', label: 'Quests', sub: 'Case Studies & Test Reports', icon: '📜' },
    { id: 'TERMINAL', label: 'Playwright', sub: 'Live Automation Demo', icon: '💻' },
    { id: 'BESTIARY', label: 'Bestiary', sub: 'Bug & Anomaly Tracker', icon: '👾' },
    { id: 'VISUAL_REGRESSION', label: 'Visual Diff', sub: 'Regression Slider', icon: '🔍' },
    { id: 'ROI_CALC', label: 'ROI Calc', sub: 'QA Business Value & Cost Preserved', icon: '📈' },
    { id: 'INTERVIEW', label: 'Interview', sub: 'NPC Scenarios', icon: '💬' },
    { id: 'LICENSE_CARD', label: 'Seeker ID', sub: 'Export PNG', icon: '🪪' },
    { id: 'DISPATCH', label: 'Dispatch', sub: 'Hire Suryani', icon: '📮' }
  ];

  return (
    <nav className="recruiter-express-bar" aria-label="Recruiter Express Fast Navigation">
      {/* Left Brand Chip (Fixed, Non-Shrinking, No-Overlap) */}
      <div className="express-brand-chip">
        <span className="express-icon">⚡</span>
        <div className="express-brand-text">
          <strong>RECRUITER EXPRESS CONTROLLER</strong>
          <small>Akses Cepat 1-Klik Tools QA Seeker &amp; Dialog JRPG</small>
        </div>
      </div>

      {/* Middle Scrollable Section with Nav Arrows & Strict Boundaries */}
      <div className="express-scroll-wrapper">
        <button
          type="button"
          className="express-scroll-arrow-btn scroll-arrow-left"
          onClick={() => scrollNav('left')}
          title="Geser Tombol ke Kiri"
          aria-label="Scroll controller left"
        >
          ‹
        </button>

        <div className="express-buttons-group" ref={scrollContainerRef}>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`express-nav-btn ${activeModal === item.id ? 'active' : ''}`}
              onClick={() => {
                sound.playSelect();
                onOpenModal(item.id);
              }}
            >
              <span className="btn-icon">{item.icon}</span>
              <div className="btn-text-wrap">
                <span className="btn-title">{item.label}</span>
                <span className="btn-sub">{item.sub}</span>
              </div>
            </button>
          ))}

          {/* Vision 2.0 Button */}
          <button
            type="button"
            className={`express-nav-btn debug-nav-btn ${debugVision ? 'debug-active' : ''}`}
            onClick={() => {
              sound.playScan();
              onToggleDebug();
            }}
            title="Toggle Haga Debug Vision 2.0 [Shortcut: D]"
          >
            <span className="btn-icon">👁️</span>
            <div className="btn-text-wrap">
              <span className="btn-title">Vision [D]</span>
              <span className="btn-sub">{debugVision ? 'ACTIVE' : 'OFF'}</span>
            </div>
          </button>

          {/* Toggle Docket */}
          <button
            type="button"
            className="express-nav-btn docket-nav-btn"
            onClick={() => {
              sound.playSelect();
              onToggleView();
            }}
            title="Toggle Mode B: Recruiter Docket [Shortcut: M]"
          >
            <span className="btn-icon">📄</span>
            <div className="btn-text-wrap">
              <span className="btn-title">Clean Resume</span>
              <span className="btn-sub">Case Studies [M]</span>
            </div>
          </button>
        </div>

        <button
          type="button"
          className="express-scroll-arrow-btn scroll-arrow-right"
          onClick={() => scrollNav('right')}
          title="Geser Tombol ke Kanan"
          aria-label="Scroll controller right"
        >
          ›
        </button>
      </div>

      {/* Right Shortcut Hints (Fixed, Non-Shrinking, No-Overlap) */}
      <div className="express-shortcuts-hint">
        <span>[M] Clean Resume</span>
        <span>•</span>
        <span>[D] Vision 2.0</span>
        <span>•</span>
        <span>[ESC] Reset</span>
      </div>
    </nav>
  );
};
