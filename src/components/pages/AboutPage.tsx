import React from 'react';
import { BookOpen, Eye, Gamepad2, HeartHandshake, Shield } from 'lucide-react';
import { SitePage } from '../../types/navigation';
import { assetUrl } from '../../utils/assets';
import { TitleCoralSpark } from '../BotanicalAccents';

interface AboutPageProps {
  onNavigate: (page: SitePage) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <section id="ve-du-an" className="site-section site-section-band" aria-labelledby="about-title">
      <div className="site-about-hero">
        <div className="site-about-copy">
          <h2 id="about-title" className="site-page-title">
            <span>Về dự án</span>
            <TitleCoralSpark />
          </h2>

          <p className="site-body-text">
            Lăng Kính An Toàn là dự án của Nhóm 2 – ULIS, được thực hiện trong khuôn khổ môn học
            Tư duy Đổi mới Sáng tạo. Dự án hướng tới cách tiếp cận gần gũi, sinh động hơn nhằm
            giúp nữ sinh vị thành niên nhận diện những tình huống không an toàn như quấy rối, bắt
            nạt, miệt thị ngoại hình hay xâm phạm quyền riêng tư; từ đó hiểu về ranh giới cá nhân, lựa
            chọn cách ứng xử phù hợp và biết tìm kiếm sự hỗ trợ khi cần thiết.
          </p>
        </div>

        <div className="site-about-visual">
          <div className="site-sketchbook-stack">
            <div className="site-sketchbook-back" aria-hidden="true" />
            <div className="site-sketchbook-front">
              <img
                src={assetUrl('assets/characters/about_reading.png')}
                alt="Nữ sinh ngồi đọc sách bên cửa sổ cùng biểu tượng chiếc khiên bảo vệ"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="site-values-grid" aria-label="Ba giá trị cốt lõi">
        <article className="site-value-pill is-blush">
          <div className="site-value-icon" aria-hidden="true">
            <Eye size={19} />
          </div>
          <h3 className="site-value-title">Nhận diện tình huống</h3>
        </article>

        <article className="site-value-pill is-sage">
          <div className="site-value-icon" aria-hidden="true">
            <Shield size={19} />
          </div>
          <h3 className="site-value-title">Hiểu về ranh giới</h3>
        </article>

        <article className="site-value-pill is-gold">
          <div className="site-value-icon" aria-hidden="true">
            <HeartHandshake size={19} />
          </div>
          <h3 className="site-value-title">Chủ động tìm kiếm hỗ trợ</h3>
        </article>
      </div>

      <div className="site-approach-section" aria-labelledby="approach-heading">
        <div className="site-section-divider">
          <span className="site-divider-line" aria-hidden="true" />
          <h3 id="approach-heading" className="site-section-heading">
            Một dự án – Hai cách tiếp cận
          </h3>
          <span className="site-divider-line" aria-hidden="true" />
        </div>

        <div className="site-approach-grid">
          <article className="site-approach-card is-blush">
            <div className="site-approach-head">
              <span className="site-approach-icon" aria-hidden="true">
                <Gamepad2 size={24} />
              </span>
              <div className="site-approach-copy">
                <h4 className="site-approach-title">Trò chơi trực tuyến</h4>
                <p className="site-approach-desc">
                  Trải nghiệm 7 ngày, 14 tình huống qua hình thức nhập vai – giải đố.
                </p>
                <button
                  type="button"
                  className="site-inline-pill-link"
                  onClick={() => onNavigate('journey')}
                >
                  <span>Khám phá trò chơi</span>
                </button>
              </div>
            </div>
          </article>

          <article className="site-approach-card is-sage">
            <div className="site-approach-head">
              <span className="site-approach-icon" aria-hidden="true">
                <BookOpen size={24} />
              </span>
              <div className="site-approach-copy">
                <h4 className="site-approach-title">Cẩm nang an toàn</h4>
                <p className="site-approach-desc">
                  Kiến thức hữu ích, dễ hiểu và có thể xem lại khi bạn cần.
                </p>
                <button
                  type="button"
                  className="site-inline-pill-link is-sage"
                  onClick={() => onNavigate('handbook')}
                >
                  <span>Xem cẩm nang</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div className="site-closing-banner">
        <p>Bất kỳ ai cũng xứng đáng được tôn trọng, lắng nghe và bảo vệ an toàn.</p>
      </div>
    </section>
  );
};
