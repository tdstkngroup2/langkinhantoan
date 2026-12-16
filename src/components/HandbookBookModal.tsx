import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileText,
  HeartHandshake,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  GOLDEN_RULES,
  HANDBOOK_REFERENCES,
  HANDBOOK_SECTIONS,
  HOTLINE_111,
  SUPPORT_CHANNELS,
} from '../data/handbook';
import { AvatarId, CharacterSpriteId } from '../types/game';
import { assetUrl } from '../utils/assets';
import { soundEngine } from '../utils/sound';
import { CharacterAvatar } from './CharacterAvatar';

interface HandbookBookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ComicDensity = 'airy' | 'balanced' | 'dense';

interface StorybookPageSpec {
  id: string;
  pageNumber: number;
  tabLabel: string;
  chapterBadge: string;
  title: string;
  subtitle: string;
  illustration: string;
  mascotAvatar: AvatarId;
  mascotSprite: CharacterSpriteId;
  mascotQuote: string;
  accentBg: string;
  accentColor: string;
  density: ComicDensity;
  renderRightPage: () => React.ReactNode;
}

const RULE_PASTEL_COLORS = [
  '#FDE8E6',
  '#FDF1D6',
  '#E5F1E5',
  '#E8F1F7',
  '#F9E6DF',
];

export const HandbookBookModal: React.FC<HandbookBookModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [pageIndex, setPageIndex] = useState(0);
  const [flipDir, setFlipDir] = useState<'next' | 'prev'>('next');
  const [viewMode, setViewMode] = useState<'book' | 'overview'>('book');
  const touchStartX = useRef<number | null>(null);

  const secIntro = HANDBOOK_SECTIONS[0];
  const secIdentify = HANDBOOK_SECTIONS[1];
  const secBounds = HANDBOOK_SECTIONS[2];
  const secSkills = HANDBOOK_SECTIONS[3];
  const secSupport = HANDBOOK_SECTIONS[4];

  const pages: StorybookPageSpec[] = [
    {
      id: 'cover',
      pageNumber: 1,
      tabLabel: '1. Mở đầu',
      chapterBadge: 'Trang Bìa • Lời Ngỏ',
      title: 'Cuốn Sách Cẩm Nang Lăng Kính An Toàn',
      subtitle: 'Ấn bản sách tranh giáo dục kỹ năng dành cho học sinh THCS & THPT',
      illustration: 'assets/characters/hero_cover.png',
      mascotAvatar: 'player_female',
      mascotSprite: 'minhanh_relieved',
      mascotQuote:
        '“Bạn có quyền được tôn trọng, được an toàn và được lên tiếng!”',
      accentBg: '#FDE8E6',
      accentColor: '#C85047',
      density: 'balanced',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-balanced">
          <div className="storybook-callout" style={{ backgroundColor: '#FDF1D6' }}>
            <strong>Lời ngỏ dành cho bạn nhỏ</strong>
            <p className="storybook-p">{secIntro.intro}</p>
          </div>
          {secIntro.highlightNote && (
            <div className="storybook-callout" style={{ backgroundColor: '#E5F1E5' }}>
              <strong style={{ color: '#2C7354' }}>Thông điệp cốt lõi</strong>
              <p className="storybook-p">{secIntro.highlightNote}</p>
            </div>
          )}
          <div className="storybook-card comic-card-grow">
            <strong>{secIntro.subsections[0].title}</strong>
            <ul className="storybook-list">
              {secIntro.subsections[0].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'harassment',
      pageNumber: 2,
      tabLabel: '2. Quấy rối',
      chapterBadge: 'Chương 1 • Nhận Diện',
      title: 'Quấy Rối Là Gì? 4 Dạng Thường Gặp',
      subtitle: 'Nhận ra sớm những lời nói, cử chỉ hay tin nhắn khiến bạn bất an',
      illustration: 'assets/events/cg_s2_club_harass.png',
      mascotAvatar: 'player_female',
      mascotSprite: 'havy_determined',
      mascotQuote:
        '“Đùa thôi mà không phải lý do để làm bạn khó chịu hay sợ hãi!”',
      accentBg: '#FDF1D6',
      accentColor: '#9E600A',
      density: 'airy',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-airy">
          <div className="storybook-callout" style={{ backgroundColor: '#FDF1D6' }}>
            <strong>Khái niệm cần nhớ</strong>
            <p className="storybook-p">
              Quấy rối là những hành vi, lời nói, cử chỉ hoặc cách tiếp cận không được mong muốn,
              gây khó chịu, bị xúc phạm, bị đe dọa hoặc xâm phạm quyền riêng tư.
            </p>
          </div>
          <div className="storybook-card comic-card-grow">
            <strong>{secIdentify.subsections[0].title}</strong>
            <ul className="storybook-list">
              {secIdentify.subsections[0].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="storybook-callout" style={{ backgroundColor: '#FDE8E6' }}>
            <strong style={{ color: '#C85047' }}>Quy tắc ranh giới tức thì</strong>
            <p className="storybook-p">
              Hành vi không mong muốn dù chỉ xảy ra 1 lần vẫn là quấy rối — bạn không cần im lặng cho qua.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'bullying',
      pageNumber: 3,
      tabLabel: '3. Bắt nạt',
      chapterBadge: 'Chương 2 • Chuẩn quốc tế',
      title: 'Nhận Diện Bắt Nạt & Bảng Phân Biệt',
      subtitle: '3 đặc điểm theo Quỹ Nhi đồng Liên Hợp Quốc và điểm khác nhau giữa Quấy rối với Bắt nạt',
      illustration: 'assets/events/cg_s1_teasing_window.png',
      mascotAvatar: 'friend_female',
      mascotSprite: 'lan_uncomfortable',
      mascotQuote:
        '“Không nên chỉ dựa vào tần suất để phủ nhận tính nghiêm trọng của hành vi xâm phạm!”',
      accentBg: '#E8F1F7',
      accentColor: '#356384',
      density: 'dense',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-dense">
          <div className="storybook-card">
            <strong>{secIdentify.subsections[1].title}</strong>
            <ul className="storybook-list">
              {secIdentify.subsections[1].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          {secIdentify.comparisonRows && (
            <table className="storybook-table">
              <thead>
                <tr>
                  <th>Tiêu chí</th>
                  <th>Quấy rối</th>
                  <th>Bắt nạt</th>
                </tr>
              </thead>
              <tbody>
                {secIdentify.comparisonRows.map((row) => (
                  <tr key={row.criteria}>
                    <td>
                      <strong>{row.criteria}</strong>
                    </td>
                    <td>{row.harassment}</td>
                    <td>{row.bullying}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ),
    },
    {
      id: 'warnings',
      pageNumber: 4,
      tabLabel: '4. Cảnh báo',
      chapterBadge: 'Chương 3 • Tín Hiệu Đỏ',
      title: '5 Dấu Hiệu Cảnh Báo Cần Chú Ý',
      subtitle: 'Tin vào cảm giác bất an của bản thân và lên tiếng sớm trước khi quá muộn',
      illustration: 'assets/events/cg_s4_rideshare_detour.png',
      mascotAvatar: 'player_male',
      mascotSprite: 'dat_calm',
      mascotQuote:
        '“Cảm giác không thoải mái là tín hiệu đáng được chú ý — đừng chờ chuyện lớn mới nhờ giúp!”',
      accentBg: '#FCE8EB',
      accentColor: '#B3283A',
      density: 'balanced',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-balanced">
          <div className="storybook-card comic-card-grow" style={{ backgroundColor: '#FCE8EB' }}>
            <strong style={{ color: '#B3283A' }}>
              {secIdentify.subsections[2].title}
            </strong>
            <ul className="storybook-list">
              {secIdentify.subsections[2].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          {secIdentify.highlightNote && (
            <div className="storybook-callout" style={{ backgroundColor: '#FDF1D6' }}>
              <strong>Lời nhắc an toàn</strong>
              <p className="storybook-p">{secIdentify.highlightNote}</p>
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'boundaries',
      pageNumber: 5,
      tabLabel: '5. Ranh giới',
      chapterBadge: 'Chương 4 • Vùng An Toàn',
      title: '4 Loại Ranh Giới Cá Nhân Của Bạn',
      subtitle: 'Xác định điều gì làm bạn thoải mái để bảo vệ cơ thể, cảm xúc và thông tin',
      illustration: 'assets/events/cg_s9_family_dinner.png',
      mascotAvatar: 'player_female',
      mascotSprite: 'minhanh_firm',
      mascotQuote:
        '“Tôn trọng ranh giới của người khác cũng quan trọng như bảo vệ ranh giới chính mình!”',
      accentBg: '#E5F1E5',
      accentColor: '#2C7354',
      density: 'airy',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-airy">
          <div className="storybook-callout" style={{ backgroundColor: '#E5F1E5' }}>
            <strong style={{ color: '#2C7354' }}>Ý nghĩa của ranh giới cá nhân</strong>
            <p className="storybook-p">{secBounds.intro}</p>
          </div>
          <div className="storybook-card comic-card-grow">
            <strong>{secBounds.subsections[0].title}</strong>
            <ul className="storybook-list">
              {secBounds.subsections[0].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          {secBounds.highlightNote && (
            <div className="storybook-callout" style={{ backgroundColor: '#E8F1F7' }}>
              <strong style={{ color: '#356384' }}>Quyền riêng tư theo pháp luật</strong>
              <p className="storybook-p">{secBounds.highlightNote}</p>
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'say-no',
      pageNumber: 6,
      tabLabel: '6. Nói KHÔNG',
      chapterBadge: 'Chương 5 • Làm Chủ Bản Thân',
      title: 'Quyền Được Nói KHÔNG Đúng Lúc',
      subtitle: 'Từ chối rõ ràng mà không cần giải thích dài dòng với bất kỳ ai',
      illustration: 'assets/events/cg_s10_stranger_gate.png',
      mascotAvatar: 'player_female',
      mascotSprite: 'havy_determined',
      mascotQuote:
        '“Bạn có quyền từ chối mọi yêu cầu gây khó chịu, kể cả từ người quen hoặc người lớn tuổi hơn!”',
      accentBg: '#F9E6DF',
      accentColor: '#C85047',
      density: 'airy',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-airy">
          <div className="storybook-callout comic-card-grow" style={{ backgroundColor: '#E5F1E5' }}>
            <strong style={{ color: '#2C7354' }}>{secBounds.subsections[1].title}</strong>
            <ul className="storybook-list">
              {secBounds.subsections[1].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="storybook-card" style={{ backgroundColor: '#FFF4F0' }}>
            <strong>Nguyên tắc ứng xử thông minh</strong>
            <p className="storybook-p" style={{ color: 'var(--text-secondary)' }}>
              Nếu cảm thấy việc từ chối trực tiếp có thể khiến tình huống nguy hiểm hơn, đừng cố
              đối đầu — hãy ưu tiên rời khỏi khu vực đó và tìm kiếm sự hỗ trợ ngay.
            </p>
          </div>
          <div className="storybook-callout" style={{ backgroundColor: '#FDF1D6' }}>
            <strong>Lịch sự không đứng trên sự an toàn</strong>
            <p className="storybook-p">
              Với người lạ có dấu hiệu ép buộc, bạn hoàn toàn có quyền dừng giao tiếp và bước tới chỗ đông người.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'law-2016',
      pageNumber: 7,
      tabLabel: '7. Luật 2016',
      chapterBadge: 'Chương 6 • Đồng Thuận & Pháp Luật',
      title: 'Sự Đồng Thuận & Điều 21 Luật Trẻ Em 2016',
      subtitle: 'Im lặng không phải đồng ý — Đời sống riêng tư được pháp luật bảo vệ',
      illustration: 'assets/events/cg_s10_locked_safe.png',
      mascotAvatar: 'player_female',
      mascotSprite: 'havy_relieved',
      mascotQuote:
        '“Điều 21 Luật Trẻ em 2016 bảo vệ bất khả xâm phạm đời sống riêng tư và bí mật cá nhân!”',
      accentBg: '#E8F1F7',
      accentColor: '#356384',
      density: 'dense',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-dense">
          <div className="storybook-card">
            <strong>{secBounds.subsections[2].title}</strong>
            <ul className="storybook-list">
              {secBounds.subsections[2].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="storybook-callout comic-card-grow" style={{ backgroundColor: '#FDF1D6' }}>
            <strong>{secBounds.subsections[3].title}</strong>
            <ul className="storybook-list">
              {secBounds.subsections[3].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'five-steps',
      pageNumber: 8,
      tabLabel: '8. 5 Bước',
      chapterBadge: 'Chương 7 • Tự Bảo Vệ',
      title: '5 Bước Ứng Phó Khi Bị Quấy Rối & Bắt Nạt',
      subtitle: 'Linh hoạt thoát nguy hiểm trước, tuyệt đối không tự đổ lỗi cho bản thân',
      illustration: 'assets/events/cg_s12_lobby_safe.png',
      mascotAvatar: 'player_female',
      mascotSprite: 'lan_relieved',
      mascotQuote:
        '“Tìm kiếm sự giúp đỡ không phải yếu đuối — đó là cách chủ động bảo vệ an toàn của mình!”',
      accentBg: '#E5F1E5',
      accentColor: '#2C7354',
      density: 'balanced',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-balanced">
          <div className="storybook-callout comic-card-grow" style={{ backgroundColor: '#E5F1E5' }}>
            <strong style={{ color: '#2C7354' }}>{secSkills.subsections[0].title}</strong>
            <ul className="storybook-list">
              {secSkills.subsections[0].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="storybook-card">
            <strong>{secSkills.subsections[1].title}</strong>
            <ul className="storybook-list">
              {secSkills.subsections[1].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'cyber-safety',
      pageNumber: 9,
      tabLabel: '9. An toàn mạng',
      chapterBadge: 'Chương 8 • Không Gian Số',
      title: 'Kỹ Năng An Toàn Trên Không Gian Mạng',
      subtitle: 'Giữ bí mật tài khoản, lưu bằng chứng và dùng nút Chặn & Báo cáo',
      illustration: 'assets/events/cg_s8_evidence_mom.png',
      mascotAvatar: 'mother',
      mascotSprite: 'mother_warm',
      mascotQuote:
        '“Khi bị công kích trên mạng: Không đôi co, lưu lại chứng cứ, Chặn & Báo cáo rồi báo người lớn!”',
      accentBg: '#E8F1F7',
      accentColor: '#356384',
      density: 'balanced',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-balanced">
          <div className="storybook-card comic-card-grow">
            <strong>{secSkills.subsections[2].title}</strong>
            <ul className="storybook-list">
              {secSkills.subsections[2].bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="storybook-callout" style={{ backgroundColor: '#FCE8EB' }}>
            <strong style={{ color: '#B3283A' }}>Nếu liên quan đến ảnh riêng tư</strong>
            <p className="storybook-p">
              Tuyệt đối không gửi hoặc chuyển tiếp ảnh nhạy cảm của người khác. Chụp lại đường dẫn,
              tên tài khoản vi phạm và nhờ cha mẹ hoặc cơ quan chức năng xử lý.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'peer-support',
      pageNumber: 10,
      tabLabel: '10. Hỗ trợ bạn',
      chapterBadge: 'Chương 9 • Bạn Đồng Hành',
      title: 'Cách Lắng Nghe & Hỗ Trợ Bạn Bè Đúng Cách',
      subtitle: 'Không đứng ngoài thờ ơ, cũng không tự ý đối đầu gây căng thẳng thêm',
      illustration: 'assets/events/cg_s10_cafe_phone.png',
      mascotAvatar: 'player_female',
      mascotSprite: 'minhanh_relieved',
      mascotQuote:
        '“Lắng nghe bình tĩnh và khẳng định rằng người bị hại không hề có lỗi!”',
      accentBg: '#FDF1D6',
      accentColor: '#9E600A',
      density: 'dense',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-dense">
          {secSupport.subsections.map((sub) => (
            <div key={sub.title} className="storybook-card comic-card-grow">
              <strong>{sub.title}</strong>
              <ul className="storybook-list">
                {sub.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'hotline-111',
      pageNumber: 11,
      tabLabel: '11. Số 111',
      chapterBadge: 'Chương 10 • Trợ Giúp 24/24',
      title: 'Tổng Đài Quốc Gia 111 & Kênh Trợ Giúp',
      subtitle: 'Luôn có gia đình, thầy cô và tổng đài bảo vệ trẻ em miễn phí 24/24 bên bạn',
      illustration: 'assets/events/cg_s4_convenience_safe.png',
      mascotAvatar: 'staff',
      mascotSprite: 'staff_helpful',
      mascotQuote:
        '“Khi có nguy hiểm khẩn cấp, hãy tìm ngay người lớn tin cậy hoặc gọi Tổng đài 111!”',
      accentBg: '#E5F1E5',
      accentColor: '#2C7354',
      density: 'dense',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-dense">
          <div className="storybook-callout" style={{ backgroundColor: '#E5F1E5' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 6,
                flexWrap: 'wrap',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800, color: '#1F7258' }}>
                <PhoneCall size={15} />
                {HOTLINE_111.title}
              </span>
              <span className="pill-badge" style={{ backgroundColor: '#1F7258', color: '#FFFFFF' }}>
                111 • Miễn phí 24/24
              </span>
            </div>
            <p className="storybook-p">{HOTLINE_111.description}</p>
          </div>
          <div className="storybook-channels-grid comic-card-grow">
            {SUPPORT_CHANNELS.map((ch) => (
              <div key={ch.source} className="storybook-channel-chip">
                <strong>{ch.source}</strong>
                <div>{ch.whenToContact}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'golden-rules',
      pageNumber: 12,
      tabLabel: '12. Nguyên tắc',
      chapterBadge: 'Trang Cuối • Bìa Sau',
      title: '10 Nguyên Tắc Vàng Tự Bảo Vệ Bản Thân',
      subtitle: 'Ghi nhớ mỗi ngày — Kèm nguồn tài liệu đối chiếu quốc tế & Pháp luật',
      illustration: 'assets/events/cg_s1_teacher_support.png',
      mascotAvatar: 'teacher',
      mascotSprite: 'teacher_kind',
      mascotQuote:
        '“Đừng im lặng trước những hành vi xâm phạm. Đừng thờ ơ trước những người cần giúp đỡ!”',
      accentBg: '#FDF1D6',
      accentColor: '#9E600A',
      density: 'dense',
      renderRightPage: () => (
        <div className="storybook-stack comic-panels-dense">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={15} color="#9E600A" />
            <strong style={{ fontSize: '0.86rem' }}>
              10 Nguyên Tắc Vàng Tự Bảo Vệ Bản Thân
            </strong>
          </div>
          <div className="storybook-rules-grid">
            {GOLDEN_RULES.map((rule, idx) => (
              <div
                key={rule}
                className="storybook-rule-chip"
                style={{
                  backgroundColor: RULE_PASTEL_COLORS[idx % RULE_PASTEL_COLORS.length],
                }}
              >
                <span className="choice-letter book-rule-num">{idx + 1}</span>
                <span>{rule}</span>
              </div>
            ))}
          </div>
          <div className="storybook-card book-ref-card" style={{ backgroundColor: '#FFF4F0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}>
              <ShieldCheck size={13} color="#2C7354" />
              <strong>Tài liệu tham khảo (03/12/2026)</strong>
            </div>
            <div className="book-ref-list">{HANDBOOK_REFERENCES.join(' • ')}</div>
          </div>
        </div>
      ),
    },
  ];

  const goPage = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(pages.length - 1, targetIndex));
    if (clamped === pageIndex) return;
    setFlipDir(clamped > pageIndex ? 'next' : 'prev');
    setPageIndex(clamped);
    soundEngine.playTap();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setFlipDir('next');
        setPageIndex((p) => {
          const next = Math.min(pages.length - 1, p + 1);
          if (next !== p) soundEngine.playTap();
          return next;
        });
      } else if (e.key === 'ArrowLeft') {
        setFlipDir('prev');
        setPageIndex((p) => {
          const prev = Math.max(0, p - 1);
          if (prev !== p) soundEngine.playTap();
          return prev;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, pages.length]);

  if (!isOpen) return null;

  const currentPage = pages[pageIndex];

  const renderUniformBookSpread = (
    pg: StorybookPageSpec,
    idx: number,
    options?: { isInteractiveFlip?: boolean }
  ) => (
    <article
      key={options?.isInteractiveFlip ? `${pg.id}-${flipDir}` : `sheet-${pg.id}`}
      className={`book-sheet book-density-${pg.density}${
        options?.isInteractiveFlip ? ` flip-${flipDir}` : ''
      }`}
    >
      <div className="book-sheet-spread">
        <section className="book-leaf book-leaf-left">
          <div className="book-leaf-inner">
            <div className="book-leaf-header">
              <span
                className="pill-badge"
                style={{
                  backgroundColor: pg.accentBg,
                  color: pg.accentColor,
                  marginBottom: 4,
                }}
              >
                <HeartHandshake size={13} />
                <span>{pg.chapterBadge}</span>
              </span>
              {options?.isInteractiveFlip ? (
                <h2 id="storybook-title" className="book-page-heading">
                  {pg.title}
                </h2>
              ) : (
                <h3 className="book-page-heading">{pg.title}</h3>
              )}
              <p className="book-page-sub">{pg.subtitle}</p>
            </div>

            <div className="book-comic-art">
              <img
                src={assetUrl(pg.illustration)}
                alt={pg.title}
                draggable={false}
              />
              <div className="storybook-mascot-sticker">
                <CharacterAvatar
                  avatarId={pg.mascotAvatar}
                  sprite={pg.mascotSprite}
                  size={40}
                />
              </div>
            </div>

            <div className="storybook-quote-bubble">{pg.mascotQuote}</div>
          </div>
        </section>

        <section className="book-leaf book-leaf-right">
          <div className="book-leaf-inner">{pg.renderRightPage()}</div>
        </section>
      </div>

      <div className="book-folio">
        <span>Cẩm Nang Lăng Kính An Toàn • {pg.chapterBadge}</span>
        <span>
          Trang {idx + 1} / {pages.length}
        </span>
      </div>
    </article>
  );

  return (
    <div
      className="modal-backdrop storybook-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="storybook-title"
      onClick={onClose}
    >
      <div
        className="storybook-shell"
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (viewMode !== 'book' || touchStartX.current === null) return;
          const deltaX = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
          touchStartX.current = null;
          if (deltaX < -48) goPage(pageIndex + 1);
          if (deltaX > 48) goPage(pageIndex - 1);
        }}
      >
        <div className="storybook-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="storybook-badge-icon">
              <BookOpen size={18} color="#2C7354" />
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FFFDFB', opacity: 0.92 }}>
                SÁCH TRANH KỸ NĂNG GIÁO DỤC • NHÓM 2 (TDSTKN)
              </div>
              <div
                style={{
                  fontFamily: 'var(--raw-font-display)',
                  fontSize: 'clamp(0.98rem, 2vw, 1.2rem)',
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                Cẩm Nang An Toàn — Lăng Kính Nhỏ
              </div>
            </div>
          </div>

          <div className="storybook-publish-actions">
            <button
              type="button"
              className={`btn-ink ${viewMode === 'overview' ? 'btn-safe' : 'btn-secondary'}`}
              onClick={() => {
                soundEngine.playTap();
                setViewMode((m) => (m === 'book' ? 'overview' : 'book'));
              }}
              aria-label={viewMode === 'book' ? 'Xem toàn bộ 12 trang' : 'Đọc lật trang'}
            >
              <FileText size={15} />
              <span>{viewMode === 'book' ? 'Xem toàn bộ 12 trang' : 'Đọc lật trang'}</span>
            </button>

            <button
              type="button"
              className="btn-ink btn-secondary"
              onClick={onClose}
              aria-label="Đóng sách cẩm nang"
            >
              <X size={16} />
              <span>Đóng sách</span>
            </button>
          </div>
        </div>

        {viewMode === 'book' && (
          <>
            <nav className="storybook-bookmarks" aria-label="Mục lục trang sách">
              {pages.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`storybook-bookmark ${idx === pageIndex ? 'is-active' : ''}`}
                  onClick={() => goPage(idx)}
                  aria-current={idx === pageIndex ? 'page' : undefined}
                >
                  <span>{p.tabLabel}</span>
                </button>
              ))}
            </nav>

            <div className="storybook-stage">
              {renderUniformBookSpread(currentPage, pageIndex, { isInteractiveFlip: true })}
            </div>

            <div className="storybook-footer">
              <button
                type="button"
                className="btn-ink btn-secondary"
                disabled={pageIndex === 0}
                onClick={() => goPage(pageIndex - 1)}
                aria-label="Trang trước"
              >
                <ArrowLeft size={16} />
                <span>Trang trước</span>
              </button>

              <span className="pill-badge" style={{ backgroundColor: '#FFFDFB' }}>
                Phím ← / → hoặc vuốt để lật trang
              </span>

              {pageIndex < pages.length - 1 ? (
                <button
                  type="button"
                  className="btn-ink btn-primary"
                  onClick={() => goPage(pageIndex + 1)}
                  aria-label="Trang sau"
                >
                  <span>Trang sau</span>
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-ink btn-safe"
                  onClick={onClose}
                  aria-label="Hoàn thành đọc sách"
                >
                  <span>Xong! Quay lại trò chơi</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </>
        )}

        {viewMode === 'overview' && (
          <div
            className="storybook-print-pages is-preview-visible"
            aria-label="Toàn bộ sách 12 trang"
          >
            {pages.map((pg, idx) => renderUniformBookSpread(pg, idx))}
          </div>
        )}
      </div>
    </div>
  );
};
