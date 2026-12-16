import React, { useMemo, useState } from 'react';
import { MessageSquareHeart, Send, Star, ThumbsUp, Users } from 'lucide-react';
import { soundEngine } from '../../utils/sound';
import { TitleCoralSpark } from '../BotanicalAccents';

export interface CommunityReview {
  id: string;
  author: string;
  role: string;
  location: string;
  rating: number;
  highlightTag: string;
  comment: string;
  dateLabel: string;
  tone: 'is-blush' | 'is-sage' | 'is-gold' | 'is-sky';
}

const REVIEWS_STORAGE_KEY = 'lang_kinh_an_toan_reviews_v1';

const INITIAL_REVIEWS: CommunityReview[] = [
  {
    id: 'r1',
    author: 'Minh Châu',
    role: 'Học sinh lớp 8',
    location: 'Hà Nội',
    rating: 5,
    highlightTag: 'Thích phần Tình huống Ngày 1 & Ngày 4',
    comment:
      'Chơi xong Ngày 1 và Ngày 4 mình mới nhận ra nhiều câu trêu chọc tưởng đùa vui lại là miệt thị ngoại hình. Phần hướng dẫn chặn và lưu bằng chứng rất dễ áp dụng.',
    dateLabel: '12/2026',
    tone: 'is-blush',
  },
  {
    id: 'r2',
    author: 'Gia Bảo',
    role: 'Học sinh lớp 10',
    location: 'Hải Phòng',
    rating: 5,
    highlightTag: 'Ấn tượng với Ngày 2 & Ngày 7',
    comment:
      'Tình huống đi xe công nghệ buổi tối và thoát khỏi thang máy làm mình phải suy nghĩ kỹ. Mình thích nhất là được chọn từng ngày lẻ và xem lại thẻ kiến thức trong sổ tay.',
    dateLabel: '12/2026',
    tone: 'is-sky',
  },
  {
    id: 'r3',
    author: 'Cô Thanh Hương',
    role: 'Giáo viên chủ nhiệm THCS',
    location: 'Hà Nội',
    rating: 5,
    highlightTag: 'Ứng dụng trong tiết sinh hoạt lớp',
    comment:
      'Hình ảnh minh họa ấm áp, câu chữ hoàn toàn tiếng Việt gần gũi với học sinh. Mình đã đưa bộ cẩm nang 7 trang vào tiết sinh hoạt để cả lớp cùng thảo luận về ranh giới cá nhân.',
    dateLabel: '12/2026',
    tone: 'is-sage',
  },
  {
    id: 'r4',
    author: 'Chị Thu Trang',
    role: 'Phụ huynh học sinh lớp 7',
    location: 'Bắc Ninh',
    rating: 5,
    highlightTag: 'Cùng con học kỹ năng tự bảo vệ',
    comment:
      'Con gái mình vốn ngại chia sẻ chuyện ở trường, nhưng khi hai mẹ con cùng đọc cẩm nang và chơi thử Ngày 5 ở nhà một mình, con đã cởi mở hơn hẳn và ghi nhớ số Tổng đài 111.',
    dateLabel: '12/2026',
    tone: 'is-gold',
  },
  {
    id: 'r5',
    author: 'Quỳnh Anh',
    role: 'Học sinh lớp 11',
    location: 'Nam Định',
    rating: 4,
    highlightTag: 'Trình xem cẩm nang tiện lợi',
    comment:
      'Trình xem cẩm nang ngay trên trang rất tiện, cuộn đọc mượt mà trên điện thoại không cần tải thêm phần mềm. Mong nhóm sớm mở rộng thêm tình huống khi đi làm thêm hè.',
    dateLabel: '12/2026',
    tone: 'is-blush',
  },
  {
    id: 'r6',
    author: 'Thầy Đức Minh',
    role: 'Cố vấn tâm lý học đường',
    location: 'Hà Nội',
    rating: 5,
    highlightTag: 'Cơ chế thử lại mang tính giáo dục cao',
    comment:
      'Cách tính điểm dựa trên lần chọn đầu tiên nhưng vẫn cho thử lại để học cách xử lý đúng giúp học sinh không bị áp lực điểm số mà vẫn ghi nhớ bài học sâu sắc.',
    dateLabel: '12/2026',
    tone: 'is-sage',
  },
];

function loadSavedReviews(): CommunityReview[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CommunityReview[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const FeedbackPage: React.FC = () => {
  const [userReviews, setUserReviews] = useState<CommunityReview[]>(() => loadSavedReviews());
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('Học sinh THCS');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const allReviews = useMemo(
    () => [...userReviews, ...INITIAL_REVIEWS],
    [userReviews]
  );

  const averageRating = useMemo(() => {
    const sum = allReviews.reduce((acc, item) => acc + item.rating, 0);
    return (sum / Math.max(1, allReviews.length)).toFixed(1);
  }, [allReviews]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = authorName.trim();
    const cleanComment = comment.trim();

    if (!cleanName) {
      setErrorMsg('Vui lòng nhập tên của bạn trước khi gửi đánh giá.');
      return;
    }
    if (cleanComment.length < 10) {
      setErrorMsg('Vui lòng chia sẻ cảm nhận tối thiểu 10 ký tự.');
      return;
    }

    const tones: CommunityReview['tone'][] = ['is-blush', 'is-sage', 'is-gold', 'is-sky'];
    const newEntry: CommunityReview = {
      id: `user-${Date.now()}`,
      author: cleanName,
      role: authorRole,
      location: 'Cộng đồng trực tuyến',
      rating,
      highlightTag: 'Đánh giá mới gửi',
      comment: cleanComment,
      dateLabel: 'Hôm nay',
      tone: tones[userReviews.length % tones.length],
    };

    const nextUserReviews = [newEntry, ...userReviews];
    setUserReviews(nextUserReviews);
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(nextUserReviews));
    } catch {
      // Ignore storage quota errors cleanly
    }

    soundEngine.playSafe();
    setAuthorName('');
    setComment('');
    setRating(5);
    setErrorMsg(null);
    setSubmittedNotice(true);
  };

  return (
    <section id="danh-gia" className="site-section" aria-labelledby="feedback-title">
      <div className="site-reviews-header">
        <div>
          <h2 id="feedback-title" className="site-page-title">
            <span>Đánh giá từ người trải nghiệm</span>
            <TitleCoralSpark />
          </h2>
          <p className="site-page-italic-sub">
            Phản hồi thực tế từ học sinh, phụ huynh và thầy cô sau khi sử dụng trò chơi &amp; cẩm
            nang
          </p>
        </div>

        <div className="site-reviews-summary" aria-label="Thống kê đánh giá chung">
          <div className="site-rating-big">
            <span className="site-rating-score">{averageRating}</span>
            <span className="site-rating-max">/5</span>
          </div>
          <div className="site-rating-meta">
            <div className="site-stars-row" aria-label={`Điểm trung bình ${averageRating} trên 5 sao`}>
              {Array.from({ length: 5 }, (_, idx) => (
                <Star
                  key={idx}
                  size={15}
                  fill={idx < Math.round(Number(averageRating)) ? '#D9922B' : 'none'}
                  color="#995C08"
                  aria-hidden="true"
                />
              ))}
            </div>
            <div className="site-rating-count">
              <Users size={13} aria-hidden="true" />
              <span>{allReviews.length} phản hồi đã chia sẻ</span>
            </div>
          </div>
        </div>
      </div>

      <div className="site-reviews-metrics" aria-label="Chỉ số hài lòng nổi bật">
        <div className="site-metric-pill is-sage">
          <ThumbsUp size={15} aria-hidden="true" />
          <span>96% học sinh thấy dễ hiểu và áp dụng được ngay</span>
        </div>
        <div className="site-metric-pill is-gold">
          <MessageSquareHeart size={15} aria-hidden="true" />
          <span>94% phụ huynh &amp; thầy cô đánh giá phù hợp lứa tuổi</span>
        </div>
      </div>

      <div className="site-reviews-layout">
        <div className="site-reviews-grid" aria-label="Danh sách đánh giá của người dùng">
          {allReviews.map((review) => (
            <article key={review.id} className={`site-review-card ${review.tone}`}>
              <div className="site-review-top">
                <div>
                  <h3 className="site-review-author">{review.author}</h3>
                  <div className="site-review-role">
                    {review.role} • {review.location}
                  </div>
                </div>
                <div className="site-review-stars" aria-label={`${review.rating} trên 5 sao`}>
                  {Array.from({ length: 5 }, (_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      fill={idx < review.rating ? '#D9922B' : 'none'}
                      color="#995C08"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <span className="site-review-tag">{review.highlightTag}</span>
              <p className="site-review-text">“{review.comment}”</p>
              <div className="site-review-date">{review.dateLabel}</div>
            </article>
          ))}
        </div>

        <aside className="site-review-composer" aria-label="Gửi đánh giá mới">
          <h3 className="site-composer-title">Gửi cảm nhận của bạn</h3>
          <p className="site-composer-sub">
            Ý kiến đóng góp giúp Nhóm 2 hoàn thiện thêm các tình huống và cẩm nang.
          </p>

          <form className="site-form-stack" onSubmit={handleSubmitReview} noValidate>
            <div className="site-field">
              <label htmlFor="review-author" className="site-field-label">
                Tên của bạn *
              </label>
              <input
                id="review-author"
                type="text"
                className="site-input"
                placeholder="Ví dụ: Ngọc Lan"
                value={authorName}
                onChange={(e) => {
                  setAuthorName(e.target.value);
                  setSubmittedNotice(false);
                }}
              />
            </div>

            <div className="site-field">
              <label htmlFor="review-role" className="site-field-label">
                Vai trò của bạn
              </label>
              <select
                id="review-role"
                className="site-input"
                value={authorRole}
                onChange={(e) => setAuthorRole(e.target.value)}
              >
                <option value="Học sinh THCS">Học sinh THCS</option>
                <option value="Học sinh THPT">Học sinh THPT</option>
                <option value="Phụ huynh">Phụ huynh</option>
                <option value="Giáo viên / Cố vấn">Giáo viên / Cố vấn</option>
              </select>
            </div>

            <div className="site-field">
              <span className="site-field-label">Mức độ hài lòng</span>
              <div className="site-star-picker" role="group" aria-label="Chọn số sao đánh giá">
                {[1, 2, 3, 4, 5].map((starVal) => (
                  <button
                    key={starVal}
                    type="button"
                    className={`site-star-btn ${starVal <= rating ? 'is-selected' : ''}`}
                    onClick={() => {
                      soundEngine.playTap();
                      setRating(starVal);
                    }}
                    aria-label={`${starVal} sao`}
                    aria-pressed={starVal <= rating}
                  >
                    <Star
                      size={18}
                      fill={starVal <= rating ? '#D9922B' : 'none'}
                      color="#995C08"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="site-field">
              <label htmlFor="review-comment" className="site-field-label">
                Nội dung đánh giá *
              </label>
              <textarea
                id="review-comment"
                rows={3}
                className="site-input site-textarea"
                placeholder="Chia sẻ điều bạn thích hoặc mong muốn cải thiện..."
                value={comment}
                onChange={(e) => {
                  setComment(e.target.value);
                  setSubmittedNotice(false);
                }}
              />
            </div>

            {errorMsg && (
              <div className="site-form-error" role="alert">
                {errorMsg}
              </div>
            )}

            {submittedNotice && (
              <div className="site-form-success" role="status">
                Cảm ơn bạn! Đánh giá của bạn đã được hiển thị ở danh sách bên cạnh.
              </div>
            )}

            <button type="submit" className="site-btn-sage site-btn-lg" style={{ width: '100%' }}>
              <Send size={15} aria-hidden="true" />
              <span>Gửi đánh giá</span>
            </button>
          </form>
        </aside>
      </div>
    </section>
  );
};
