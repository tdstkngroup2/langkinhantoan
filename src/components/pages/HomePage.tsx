import React from 'react';
import { BookOpen, Calendar, Clock, Play, Sparkles } from 'lucide-react';
import { SitePage } from '../../types/navigation';
import { assetUrl } from '../../utils/assets';
import { TitleCoralSpark } from '../BotanicalAccents';

interface HomePageProps {
  onNavigate: (page: SitePage) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <section id="trang-chu" className="site-section site-section-hero" aria-labelledby="home-hero-title">
      <div className="site-hero">
        <div className="site-hero-copy">
          <h1 id="home-hero-title" className="site-hero-title">
            <span className="site-hero-title-main">
              Lăng Kính An Toàn:
              <TitleCoralSpark />
            </span>
            <span className="site-hero-title-sub">7 Ngày Trong Thân Phận Mới</span>
          </h1>

          <p className="site-hero-lead">
            Bước vào những góc nhìn khác nhau, khám phá các tình huống trong cuộc sống và đưa ra
            lựa chọn để hiểu và bảo vệ bản thân.
          </p>

          <div className="site-hero-actions">
            <button
              type="button"
              className="site-btn-coral site-btn-lg"
              onClick={() => onNavigate('journey')}
            >
              <Play size={16} fill="currentColor" aria-hidden="true" />
              <span>Khám phá hành trình</span>
            </button>

            <button
              type="button"
              className="site-btn-sage site-btn-lg"
              onClick={() => onNavigate('handbook')}
            >
              <BookOpen size={17} aria-hidden="true" />
              <span>Tìm hiểu cẩm nang</span>
            </button>
          </div>
        </div>

        <div className="site-hero-media">
          <div className="site-hero-artwork">
            <img
              src={assetUrl('assets/characters/hero_cover.png')}
              alt="Minh họa ba bạn nữ sinh cùng đồng hành trước sân trường trong Lăng Kính An Toàn"
            />
          </div>
        </div>
      </div>

      <div className="site-quick-strip" aria-label="Thông tin nhanh về hành trình">
        <div className="site-quick-item">
          <span className="site-quick-icon is-blush" aria-hidden="true">
            <Calendar size={18} />
          </span>
          <span>07 ngày</span>
        </div>

        <div className="site-quick-divider" aria-hidden="true" />

        <div className="site-quick-item">
          <span className="site-quick-icon is-gold" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          <span>14 tình huống</span>
        </div>

        <div className="site-quick-divider" aria-hidden="true" />

        <div className="site-quick-item">
          <span className="site-quick-icon is-sage" aria-hidden="true">
            <Clock size={18} />
          </span>
          <span>~20 phút trải nghiệm</span>
        </div>
      </div>
    </section>
  );
};
