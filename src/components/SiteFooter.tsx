import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  FileText,
  Mail,
  MapPin,
  PhoneCall,
  Scale,
  ShieldCheck,
  X,
} from 'lucide-react';
import { HANDBOOK_REFERENCES } from '../data/handbook';
import { SITE_NAV_ITEMS, SitePage } from '../types/navigation';
import { assetUrl } from '../utils/assets';
import { soundEngine } from '../utils/sound';

interface SiteFooterProps {
  onNavigate: (page: SitePage) => void;
  onOpenPdfViewer?: () => void;
  onOpenInteractiveBook?: () => void;
}

type LegalTopic = 'terms' | 'privacy' | 'disclaimer';

const LEGAL_CONTENT: Record<
  LegalTopic,
  {
    title: string;
    subtitle: string;
    sections: { heading: string; bullets: string[] }[];
  }
> = {
  terms: {
    title: 'Điều khoản sử dụng',
    subtitle: 'Áp dụng cho trang thông tin, trò chơi nhập vai và cẩm nang Lăng Kính An Toàn',
    sections: [
      {
        heading: '1. Mục đích sử dụng',
        bullets: [
          'Trang thông tin, trò chơi và cẩm nang được xây dựng phục vụ mục đích giáo dục kỹ năng sống và nâng cao nhận thức cộng đồng hoàn toàn miễn phí, phi thương mại.',
          'Học sinh, phụ huynh và giáo viên có thể tự do sử dụng nội dung cho hoạt động học tập, sinh hoạt ngoại khóa và truyền thông an toàn học đường có ghi rõ nguồn Nhóm 2 – ULIS.',
        ],
      },
      {
        heading: '2. Quy tắc ứng xử & Nội dung',
        bullets: [
          'Không sao chép, chỉnh sửa nội dung nhằm xuyên tạc thông điệp bảo vệ trẻ em, cổ súy bạo lực hoặc miệt thị cá nhân.',
          'Các tình huống và nhân vật trong trò chơi được xây dựng nhằm mô phỏng kỹ năng ứng xử an toàn, không nhắm tới cá nhân hay tổ chức có thật nào.',
        ],
      },
      {
        heading: '3. Quyền sở hữu & Cập nhật',
        bullets: [
          'Nhóm thực hiện có quyền cập nhật, hiệu đính nội dung tình huống và cẩm nang để phù hợp hơn với quy định pháp luật hiện hành và thực tế giáo dục.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Chính sách bảo mật',
    subtitle: 'Cam kết không thu thập dữ liệu cá nhân và bảo vệ tuyệt đối sự riêng tư của người học',
    sections: [
      {
        heading: '1. Không thu thập dữ liệu về máy chủ',
        bullets: [
          'Trang thông tin hoạt động hoàn toàn ở phía trình duyệt, không yêu cầu đăng ký tài khoản, không thu thập họ tên, số điện thoại, hình ảnh hay dữ liệu định vị của người dùng.',
          'Không sử dụng tệp theo dõi quảng cáo hay chia sẻ dữ liệu người truy cập cho bất kỳ bên thứ ba nào.',
        ],
      },
      {
        heading: '2. Lưu trữ cục bộ trên thiết bị',
        bullets: [
          'Tiến trình chơi các ngày, điểm rèn luyện và tùy chọn bật/tắt âm thanh chỉ được lưu tạm thời ngay trong bộ nhớ trình duyệt của bạn.',
          'Bạn có thể đặt lại toàn bộ tiến trình bằng nút “Chơi lại từ đầu” hoặc xóa dữ liệu trình duyệt bất kỳ lúc nào.',
        ],
      },
      {
        heading: '3. Tôn trọng quyền riêng tư trẻ em',
        bullets: [
          'Mọi nội dung thiết kế tuân thủ tinh thần Điều 21 Luật Trẻ em năm 2016 (số 102/2016/QH13) về quyền bất khả xâm phạm đời sống riêng tư và bí mật cá nhân.',
        ],
      },
    ],
  },
  disclaimer: {
    title: 'Miễn trừ & Nguồn tham khảo',
    subtitle: 'Giới hạn trách nhiệm giáo dục và danh mục tài liệu đối chiếu chính thức',
    sections: [
      {
        heading: '1. Tuyên bố miễn trừ trách nhiệm',
        bullets: [
          'Các tình huống mô phỏng và lời khuyên trong cẩm nang mang tính chất tham khảo, trang bị kỹ năng phòng ngừa ban đầu; không thay thế cho tư vấn tâm lý chuyên sâu, can thiệp y tế hoặc tư vấn pháp lý chính thức.',
          'Khi đang đối mặt với tình huống nguy hiểm khẩn cấp hoặc hành vi xâm hại ngoài đời thực, hãy liên hệ ngay người lớn đáng tin cậy, cơ quan công an địa phương hoặc gọi Tổng đài Quốc gia Bảo vệ Trẻ em 111 (miễn phí 24/24).',
        ],
      },
      {
        heading: '2. Nguồn tài liệu đối chiếu',
        bullets: HANDBOOK_REFERENCES,
      },
    ],
  },
};

export const SiteFooter: React.FC<SiteFooterProps> = ({
  onNavigate,
  onOpenPdfViewer,
  onOpenInteractiveBook,
}) => {
  const [legalDoc, setLegalDoc] = useState<LegalTopic | null>(null);

  useEffect(() => {
    if (!legalDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalDoc]);

  const openLegal = (topic: LegalTopic) => {
    soundEngine.playTap();
    setLegalDoc(topic);
  };

  const activeContent = legalDoc ? LEGAL_CONTENT[legalDoc] : null;

  return (
    <>
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="site-footer-grid">
            {/* Cột 1: Giới thiệu dự án */}
            <div className="site-footer-col site-footer-brand-col">
              <div className="site-footer-brand-head">
                <img
                  src={assetUrl('assets/brand/logo.png')}
                  alt=""
                  width={38}
                  height={38}
                  className="site-footer-logo"
                />
                <div>
                  <div className="site-footer-brand-name">Lăng Kính An Toàn</div>
                  <div className="site-footer-brand-sub">7 Ngày Trong Thân Phận Mới</div>
                </div>
              </div>

              <p className="site-footer-desc">
                Dự án giáo dục kỹ năng sống giúp học sinh THCS &amp; THPT nhận diện sớm hành vi
                quấy rối, miệt thị ngoại hình, bắt nạt và xâm phạm quyền riêng tư thông qua trải
                nghiệm nhập vai và cẩm nang thực hành.
              </p>

              <p className="site-footer-credit">
                Sản phẩm cuối kỳ môn Tư duy Đổi mới Sáng tạo – ULIS | Nhóm 2
              </p>
            </div>

            {/* Cột 2: Điều hướng & Tài nguyên */}
            <div className="site-footer-col">
              <h3 className="site-footer-col-title">Khám phá</h3>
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
                {onOpenPdfViewer && (
                  <button
                    type="button"
                    className="site-footer-link site-footer-link-btn"
                    onClick={onOpenPdfViewer}
                  >
                    Trình xem Cẩm nang
                  </button>
                )}
                {onOpenInteractiveBook && (
                  <button
                    type="button"
                    className="site-footer-link site-footer-link-btn"
                    onClick={onOpenInteractiveBook}
                  >
                    Sách tranh tương tác 12 trang
                  </button>
                )}
              </nav>
            </div>

            {/* Cột 3: Liên hệ & Hỗ trợ khẩn cấp */}
            <div className="site-footer-col">
              <h3 className="site-footer-col-title">Liên hệ &amp; Hỗ trợ</h3>
              <ul className="site-footer-contact-list">
                <li>
                  <Mail size={15} className="site-footer-contact-icon" aria-hidden="true" />
                  <div>
                    <span className="site-footer-contact-label">Hộp thư nhóm dự án:</span>{' '}
                    <a
                      href="mailto:tdstkngroup2@gmail.com"
                      className="site-footer-link"
                    >
                      tdstkngroup2@gmail.com
                    </a>
                  </div>
                </li>
                <li>
                  <MapPin size={15} className="site-footer-contact-icon" aria-hidden="true" />
                  <div>
                    Trường Đại học Ngoại ngữ – ĐHQGHN (ULIS), Hà Nội
                  </div>
                </li>
                <li className="site-footer-hotline-box">
                  <PhoneCall size={15} className="site-footer-contact-icon" aria-hidden="true" />
                  <div>
                    <strong>Tổng đài Quốc gia Bảo vệ Trẻ em:</strong>{' '}
                    <a href="tel:111" className="site-footer-hotline-num">
                      111
                    </a>{' '}
                    <span>(Miễn phí 24/24 toàn quốc)</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Cột 4: Điều khoản & Pháp lý */}
            <div className="site-footer-col">
              <h3 className="site-footer-col-title">Điều khoản &amp; Bảo mật</h3>
              <div className="site-footer-links">
                <button
                  type="button"
                  className="site-footer-link site-footer-link-btn"
                  onClick={() => openLegal('terms')}
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>Điều khoản sử dụng</span>
                </button>
                <button
                  type="button"
                  className="site-footer-link site-footer-link-btn"
                  onClick={() => openLegal('privacy')}
                >
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>Chính sách bảo mật</span>
                </button>
                <button
                  type="button"
                  className="site-footer-link site-footer-link-btn"
                  onClick={() => openLegal('disclaimer')}
                >
                  <Scale size={14} aria-hidden="true" />
                  <span>Miễn trừ &amp; Nguồn tham khảo</span>
                </button>
              </div>
              <p className="site-footer-legal-note">
                Trang tĩnh phi lợi nhuận, không thu thập thông tin cá nhân người học.
              </p>
            </div>
          </div>

          <div className="site-footer-bottom">
            <span>
              © 2026 Lăng Kính An Toàn — Nhóm 2 (Tư duy Đổi mới Sáng tạo – ULIS). Phục vụ mục
              đích giáo dục cộng đồng.
            </span>
            <span>Tuân thủ quyền riêng tư trẻ em theo Điều 21 Luật Trẻ em 2016.</span>
          </div>
        </div>
      </footer>

      {legalDoc && activeContent && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-legal-title"
          onClick={() => setLegalDoc(null)}
        >
          <div className="modal-sheet site-legal-modal" onClick={(e) => e.stopPropagation()}>
            <div className="site-legal-header">
              <div className="site-legal-title-wrap">
                <div className="site-legal-icon" aria-hidden="true">
                  <BookOpen size={19} />
                </div>
                <div>
                  <h2 id="footer-legal-title" className="site-legal-title">
                    {activeContent.title}
                  </h2>
                  <p className="site-legal-subtitle">{activeContent.subtitle}</p>
                </div>
              </div>

              <button
                type="button"
                className="btn-ink btn-secondary"
                style={{ padding: '7px 14px' }}
                onClick={() => setLegalDoc(null)}
                aria-label="Đóng thông tin pháp lý"
              >
                <X size={16} />
                <span>Đóng</span>
              </button>
            </div>

            <div className="site-legal-tabs" role="tablist" aria-label="Danh mục thông tin pháp lý">
              {(
                [
                  { id: 'terms', label: 'Điều khoản sử dụng' },
                  { id: 'privacy', label: 'Chính sách bảo mật' },
                  { id: 'disclaimer', label: 'Miễn trừ & Tham khảo' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={legalDoc === tab.id}
                  className={`btn-ink ${legalDoc === tab.id ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '7px 13px', fontSize: '0.84rem' }}
                  onClick={() => openLegal(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="site-legal-body">
              {activeContent.sections.map((sec) => (
                <section key={sec.heading} className="site-legal-section">
                  <h3>{sec.heading}</h3>
                  <ul>
                    {sec.bullets.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
