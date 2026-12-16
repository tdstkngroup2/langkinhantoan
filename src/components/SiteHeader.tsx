import React, { useState } from 'react';
import { Menu, Play, X } from 'lucide-react';
import { SITE_NAV_ITEMS, SitePage } from '../types/navigation';
import { assetUrl } from '../utils/assets';

interface SiteHeaderProps {
  activePage: SitePage;
  onNavigate: (page: SitePage) => void;
  onStartJourney: () => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  activePage,
  onNavigate,
  onStartJourney,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelectPage = (page: SitePage) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <button
          type="button"
          className="site-brand-btn"
          onClick={() => handleSelectPage('home')}
          aria-label="Lăng Kính An Toàn — Về trang chủ"
        >
          <span className="site-brand-mark">
            <img
              src={assetUrl('assets/brand/logo.png')}
              alt=""
              width={36}
              height={36}
              className="site-brand-logo-img"
            />
          </span>
          <span className="site-brand-text">
            <span>LĂNG KÍNH</span>
            <span>AN TOÀN</span>
          </span>
        </button>

        <nav className="site-nav-desktop" aria-label="Điều hướng chính">
          {SITE_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.sectionId}`}
                className={`site-nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectPage(item.id);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="site-header-actions">
          <button
            type="button"
            className="site-btn-coral site-header-cta"
            onClick={onStartJourney}
          >
            <Play size={14} fill="currentColor" aria-hidden="true" />
            <span>Bắt đầu hành trình</span>
          </button>

          <button
            type="button"
            className="site-menu-toggle"
            aria-label={menuOpen ? 'Đóng bảng chọn' : 'Mở bảng chọn điều hướng'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="site-nav-mobile" aria-label="Bảng chọn di động">
          {SITE_NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.sectionId}`}
                className={`site-nav-mobile-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectPage(item.id);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
