import React from 'react';
import { SITE_NAV_ITEMS, SitePage } from '../types/navigation';

interface SiteFooterProps {
  onNavigate: (page: SitePage) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="site-footer-credit">
          Sản phẩm cuối kỳ môn Tư duy Đổi mới Sáng tạo – ULIS | Nhóm 2
        </p>

        <nav className="site-footer-links" aria-label="Liên kết chân trang">
          {SITE_NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.sectionId}`}
              className="site-footer-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};
