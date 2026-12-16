import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronRight,
  Heart,
  UserCheck,
  Users,
} from 'lucide-react';
import { assetUrl } from '../../utils/assets';

interface HandbookPageProps {
  onOpenInteractiveBook: () => void;
}

const HANDBOOK_TOC = [
  { title: 'Hiểu về ranh giới cá nhân', color: '#D97970' },
  { title: 'Nhận diện nguy cơ và tình huống không an toàn', color: '#D9922B' },
  { title: 'Ứng xử an toàn & không gian mạng', color: '#4C8C6B' },
  { title: 'Khi cần tìm kiếm sự giúp đỡ & 10 nguyên tắc', color: '#2D5C7C' },
];

export const HandbookPage: React.FC<HandbookPageProps> = ({ onOpenInteractiveBook }) => {
  return (
    <section id="cam-nang" className="site-section site-section-band" aria-labelledby="handbook-title">
      <div className="site-handbook-top">
        <div className="site-handbook-intro">
          <h2 id="handbook-title" className="site-page-title">
            Cẩm nang an toàn
          </h2>
          <p className="site-handbook-sub">Kiến thức nhỏ – Hành trang cần thiết</p>
        </div>

        <div className="site-topic-cards">
          <div className="site-topic-card is-blush">
            <span className="site-topic-icon" aria-hidden="true">
              <UserCheck size={22} />
            </span>
            <span>Ranh giới cá nhân</span>
          </div>

          <div className="site-topic-card is-sage">
            <span className="site-topic-icon" aria-hidden="true">
              <AlertTriangle size={22} />
            </span>
            <span>Nhận diện tình huống không an toàn</span>
          </div>

          <div className="site-topic-card is-gold">
            <span className="site-topic-icon" aria-hidden="true">
              <Users size={22} />
            </span>
            <span>Tìm kiếm sự hỗ trợ</span>
          </div>
        </div>
      </div>

      <div className="site-handbook-body">
        <div className="site-handbook-visual-seamless">
          <img
            src={assetUrl('assets/characters/handbook_open_book.png')}
            alt="Minh họa cuốn sách mở với biểu tượng chiếc khiên và trái tim an toàn"
          />
        </div>

        <div className="site-handbook-panel-grid">
          <div className="site-toc-box">
            <h3 className="site-toc-heading">Danh mục nội dung</h3>
            <ul className="site-toc-list">
              {HANDBOOK_TOC.map((item) => (
                <li key={item.title}>
                  <button
                    type="button"
                    className="site-toc-row-btn"
                    onClick={onOpenInteractiveBook}
                  >
                    <span className="site-toc-left">
                      <span
                        className="site-toc-dot"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </span>
                    <ChevronRight size={15} className="site-toc-chevron" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-handbook-right-col">
            <div className="site-handbook-message">
              <span className="site-handbook-heart" aria-hidden="true">
                <Heart size={18} />
              </span>
              <p>
                Bạn có quyền được tôn trọng. Khi cảm thấy không an toàn, hãy tìm đến người lớn
                đáng tin cậy hoặc nguồn hỗ trợ phù hợp.
              </p>
            </div>

            <div className="site-handbook-cta-stack">
              <a
                href={assetUrl('Cam-Nang-An-Toan-Lang-Kinh-Nho.pdf')}
                target="_blank"
                rel="noopener noreferrer"
                className="site-btn-coral site-btn-lg"
                style={{ width: '100%' }}
              >
                <BookOpen size={17} aria-hidden="true" />
                <span>Mở cẩm nang</span>
              </a>

              <button
                type="button"
                className="site-inline-link-sub"
                onClick={onOpenInteractiveBook}
              >
                Đọc bản tương tác 12 trang
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
