import React, { useState } from 'react';
import {
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import { soundEngine } from '../../utils/sound';
import { TitleCoralSpark } from '../BotanicalAccents';

export interface ActivityRegistration {
  ticketCode: string;
  fullName: string;
  role: string;
  email: string;
  phone: string;
  activityTitle: string;
  organization: string;
  createdAt: string;
}

const REGISTRATIONS_STORAGE_KEY = 'lang_kinh_an_toan_registrations_v1';

const ACTIVITY_OPTIONS = [
  {
    id: 'talkshow',
    title: 'Buổi giao lưu Kỹ năng Tự bảo vệ học đường',
    schedule: 'Thứ Bảy hằng tuần • Trực tuyến miễn phí',
    description:
      'Trao đổi cùng Nhóm 2 và khách mời về cách nhận diện quấy rối, giữ ranh giới cá nhân và ứng xử an toàn trên mạng.',
    tone: 'is-blush',
    Icon: Users,
  },
  {
    id: 'classroom',
    title: 'Ngày hội trải nghiệm 7 Ngày An Toàn cho lớp học',
    schedule: 'Theo lịch đăng ký của trường / lớp THCS & THPT',
    description:
      'Hỗ trợ giáo viên tổ chức tiết sinh hoạt chuyên đề tương tác cùng trò chơi nhập vai Lăng Kính An Toàn.',
    tone: 'is-sage',
    Icon: Sparkles,
  },
  {
    id: 'handbook',
    title: 'Đăng ký nhận bộ Cẩm nang in & tài liệu sinh hoạt',
    schedule: 'Gửi bản in khổ lớn cho góc truyền thông lớp học',
    description:
      'Cung cấp bản in màu Cẩm nang An Toàn — Lăng Kính Nhỏ phục vụ thư viện trường và câu lạc bộ học sinh.',
    tone: 'is-gold',
    Icon: BookOpenCheck,
  },
] as const;

function loadRegistrations(): ActivityRegistration[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(REGISTRATIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ActivityRegistration[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const RegistrationPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('Học sinh THCS');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedActivity, setSelectedActivity] = useState<string>(ACTIVITY_OPTIONS[0].title);
  const [organization, setOrganization] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [latestTicket, setLatestTicket] = useState<ActivityRegistration | null>(null);
  const [savedCount, setSavedCount] = useState(() => loadRegistrations().length);

  const handleSelectActivityCard = (title: string) => {
    soundEngine.playTap();
    setSelectedActivity(title);
    setLatestTicket(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.replace(/\s+/g, '');

    if (!cleanName) {
      setErrorMsg('Vui lòng nhập họ và tên người đăng ký.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Vui lòng nhập địa chỉ hộp thư điện tử hợp lệ.');
      return;
    }
    if (!/^\d{9,11}$/.test(cleanPhone)) {
      setErrorMsg('Vui lòng nhập số điện thoại hợp lệ (9–11 chữ số).');
      return;
    }

    const ticket: ActivityRegistration = {
      ticketCode: `LK-${String(Date.now()).slice(-5)}`,
      fullName: cleanName,
      role,
      email: cleanEmail,
      phone: cleanPhone,
      activityTitle: selectedActivity,
      organization: organization.trim() || 'Đăng ký cá nhân',
      createdAt: new Date().toLocaleDateString('vi-VN'),
    };

    const existing = loadRegistrations();
    const updated = [ticket, ...existing];
    try {
      window.localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore quota errors
    }

    soundEngine.playSafe();
    setSavedCount(updated.length);
    setLatestTicket(ticket);
    setErrorMsg(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setOrganization('');
  };

  return (
    <section id="dang-ky" className="site-section site-section-band" aria-labelledby="register-title">
      <div className="site-register-header">
        <h2 id="register-title" className="site-page-title">
          <span>Đăng ký tham gia hoạt động</span>
          <TitleCoralSpark />
        </h2>
        <p className="site-page-italic-sub">
          Đồng hành cùng Nhóm 2 trong các buổi chia sẻ kỹ năng, sinh hoạt lớp và nhận bộ Cẩm nang
          An toàn
        </p>
      </div>

      <div className="site-register-grid">
        {/* Cột trái: 3 hoạt động có thể bấm chọn */}
        <div className="site-activity-list" aria-label="Các hoạt động đang mở đăng ký">
          {ACTIVITY_OPTIONS.map(({ id, title, schedule, description, tone, Icon }) => {
            const active = selectedActivity === title;
            return (
              <button
                key={id}
                type="button"
                className={`site-activity-card ${tone} ${active ? 'is-selected' : ''}`}
                onClick={() => handleSelectActivityCard(title)}
                aria-pressed={active}
              >
                <div className="site-activity-icon" aria-hidden="true">
                  <Icon size={21} />
                </div>
                <div className="site-activity-copy">
                  <div className="site-activity-schedule">
                    <CalendarDays size={13} aria-hidden="true" />
                    <span>{schedule}</span>
                  </div>
                  <h3 className="site-activity-title">{title}</h3>
                  <p className="site-activity-desc">{description}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Cột phải: Biểu mẫu đăng ký */}
        <div className="site-register-form-card">
          {latestTicket ? (
            <div className="site-ticket-card" role="status" aria-live="polite">
              <div className="site-ticket-badge">
                <CheckCircle2 size={20} aria-hidden="true" />
                <span>Đăng ký tham gia thành công!</span>
              </div>

              <div className="site-ticket-code">Mã phiếu xác nhận: #{latestTicket.ticketCode}</div>

              <dl className="site-ticket-details">
                <div>
                  <dt>Người tham gia</dt>
                  <dd>
                    {latestTicket.fullName} ({latestTicket.role})
                  </dd>
                </div>
                <div>
                  <dt>Hoạt động đã chọn</dt>
                  <dd>{latestTicket.activityTitle}</dd>
                </div>
                <div>
                  <dt>Thông tin liên hệ</dt>
                  <dd>
                    {latestTicket.email} • {latestTicket.phone}
                  </dd>
                </div>
                <div>
                  <dt>Đơn vị / Ghi chú</dt>
                  <dd>{latestTicket.organization}</dd>
                </div>
              </dl>

              <p className="site-ticket-note">
                Nhóm 2 sẽ gửi thông tin lịch trình chi tiết qua hộp thư của bạn trước ngày diễn ra
                hoạt động. (Đã lưu {savedCount} lượt đăng ký trên thiết bị.)
              </p>

              <button
                type="button"
                className="site-btn-coral site-btn-lg"
                style={{ width: '100%' }}
                onClick={() => setLatestTicket(null)}
              >
                Đăng ký thêm hoạt động khác
              </button>
            </div>
          ) : (
            <form className="site-form-stack" onSubmit={handleSubmit} noValidate>
              <h3 className="site-composer-title">Điền thông tin đăng ký</h3>

              <div className="site-form-row-2">
                <div className="site-field">
                  <label htmlFor="reg-name" className="site-field-label">
                    Họ và tên *
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    className="site-input"
                    placeholder="Ví dụ: Trần Minh Khôi"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div className="site-field">
                  <label htmlFor="reg-role" className="site-field-label">
                    Đối tượng tham gia *
                  </label>
                  <select
                    id="reg-role"
                    className="site-input"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="Học sinh THCS">Học sinh THCS</option>
                    <option value="Học sinh THPT">Học sinh THPT</option>
                    <option value="Phụ huynh">Phụ huynh</option>
                    <option value="Giáo viên / Nhà trường">Giáo viên / Nhà trường</option>
                  </select>
                </div>
              </div>

              <div className="site-form-row-2">
                <div className="site-field">
                  <label htmlFor="reg-email" className="site-field-label">
                    Hộp thư điện tử *
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    className="site-input"
                    placeholder="tenban@vidu.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="site-field">
                  <label htmlFor="reg-phone" className="site-field-label">
                    Số điện thoại *
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    className="site-input"
                    placeholder="09xxxxxxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="site-field">
                <label htmlFor="reg-activity" className="site-field-label">
                  Hoạt động muốn tham gia *
                </label>
                <select
                  id="reg-activity"
                  className="site-input"
                  value={selectedActivity}
                  onChange={(e) => setSelectedActivity(e.target.value)}
                >
                  {ACTIVITY_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.title}>
                      {opt.title}
                    </option>
                  ))}
                  <option value="Tham gia cả chuỗi hoạt động đồng hành">
                    Tham gia cả chuỗi hoạt động đồng hành
                  </option>
                </select>
              </div>

              <div className="site-field">
                <label htmlFor="reg-org" className="site-field-label">
                  Trường / Lớp hoặc lời nhắn
                </label>
                <textarea
                  id="reg-org"
                  rows={2}
                  className="site-input site-textarea"
                  placeholder="Ví dụ: Lớp 8A2 – Trường THCS Nguyễn Trường Tộ"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                />
              </div>

              {errorMsg && (
                <div className="site-form-error" role="alert">
                  {errorMsg}
                </div>
              )}

              <button type="submit" className="site-btn-coral site-btn-lg" style={{ width: '100%' }}>
                <Send size={16} aria-hidden="true" />
                <span>Gửi đăng ký tham gia</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
