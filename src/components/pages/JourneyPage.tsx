import React from 'react';
import {
  Backpack,
  Heart,
  Lightbulb,
  MessageCircle,
  Play,
  Search,
  ShieldCheck,
  Smartphone,
  Sprout,
} from 'lucide-react';
import { assetUrl } from '../../utils/assets';
import { TitleCoralSpark } from '../BotanicalAccents';

interface JourneyPageProps {
  onStartDayOne: () => void;
}

const DAY_CARDS = [
  { day: 1, label: 'Ngày 1', tone: 'is-blush', Icon: Backpack },
  { day: 2, label: 'Ngày 2', tone: 'is-sky', Icon: Smartphone },
  { day: 3, label: 'Ngày 3', tone: 'is-sage', Icon: MessageCircle },
  { day: 4, label: 'Ngày 4', tone: 'is-gold', Icon: ShieldCheck },
  { day: 5, label: 'Ngày 5', tone: 'is-blush', Icon: Search },
  { day: 6, label: 'Ngày 6', tone: 'is-rose', Icon: Heart },
  { day: 7, label: 'Ngày 7', tone: 'is-sage', Icon: Sprout },
] as const;

export const JourneyPage: React.FC<JourneyPageProps> = ({ onStartDayOne }) => {
  return (
    <section id="hanh-trinh-7-ngay" className="site-section" aria-labelledby="journey-title">
      <div className="site-journey-header">
        <h2 id="journey-title" className="site-page-title">
          <span>Khám phá hành trình 7 ngày</span>
          <TitleCoralSpark />
        </h2>
        <p className="site-page-italic-sub">Mỗi ngày là một góc nhìn mới</p>
      </div>

      <div className="site-days-track-wrap" aria-label="Bảy ngày trong hành trình">
        <div className="site-days-connector" aria-hidden="true" />
        <div className="site-days-grid">
          {DAY_CARDS.map(({ day, label, tone, Icon }) => (
            <div key={day} className={`site-day-card ${tone}`}>
              <span className="site-day-floating-tab">{label}</span>
              <div className="site-day-icon-plain" aria-hidden="true">
                <Icon size={34} strokeWidth={1.75} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="site-journey-overview" aria-label="Thông tin tổng quan và cách chơi">
        <div className="site-journey-meta-top">
          7 ngày – 14 tình huống – khoảng 20 phút trải nghiệm
        </div>

        <div className="site-journey-row">
          <div className="site-journey-preview">
            <img
              src={assetUrl('assets/events/cg_s1_teasing_window.png')}
              alt="Nhân vật quan sát tình huống trong bối cảnh lớp học"
            />
          </div>

          <div className="site-observe-card">
            <div className="site-observe-title">Quan sát tình huống</div>
            <p className="site-observe-sub">Nhìn kỹ, hiểu rõ vấn đề và bối cảnh xung quanh...</p>
          </div>

          <div className="site-action-hints">
            <div className="site-hint-pill is-gold">
              <span className="site-hint-left">
                <Lightbulb size={16} aria-hidden="true" />
                <span>Suy nghĩ</span>
              </span>
            </div>

            <div className="site-hint-pill is-blush">
              <span className="site-hint-left">
                <Heart size={16} aria-hidden="true" />
                <span>Lựa chọn cách ứng xử</span>
              </span>
            </div>
          </div>

          <div className="site-start-wrap">
            <button
              type="button"
              className="site-btn-coral site-btn-lg"
              onClick={onStartDayOne}
            >
              <Play size={16} fill="currentColor" aria-hidden="true" />
              <span>Bắt đầu Ngày 1</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
