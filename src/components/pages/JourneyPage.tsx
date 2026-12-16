import React from 'react';
import {
  Backpack,
  Check,
  Heart,
  Lightbulb,
  MessageCircle,
  Play,
  Search,
  ShieldCheck,
  Smartphone,
  Sprout,
} from 'lucide-react';
import { DAYS } from '../../data/scenarios';
import { assetUrl } from '../../utils/assets';
import { TitleCoralSpark } from '../BotanicalAccents';

interface JourneyPageProps {
  completedScenarioIds: string[];
  onStartDay: (dayNumber: number) => void;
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

export const JourneyPage: React.FC<JourneyPageProps> = ({
  completedScenarioIds,
  onStartDay,
  onStartDayOne,
}) => {
  return (
    <section id="hanh-trinh-7-ngay" className="site-section" aria-labelledby="journey-title">
      <div className="site-journey-header">
        <h2 id="journey-title" className="site-page-title">
          <span>Khám phá hành trình 7 ngày</span>
          <TitleCoralSpark />
        </h2>
        <p className="site-page-italic-sub">Mỗi ngày là một góc nhìn mới</p>
        <p className="site-days-helper">
          Bấm chọn bất kỳ ngày nào bên dưới để chơi riêng từng ngày
        </p>
      </div>

      <div className="site-days-track-wrap" aria-label="Bảy ngày trong hành trình">
        <div className="site-days-connector" aria-hidden="true" />
        <div className="site-days-grid">
          {DAY_CARDS.map(({ day, label, tone, Icon }) => {
            const chapter = DAYS.find((d) => d.day === day);
            const shortTitle = chapter?.shortTitle ?? label;
            const scenarioIds = chapter?.scenarioIds ?? [];
            const doneCount = scenarioIds.filter((id) =>
              completedScenarioIds.includes(id)
            ).length;
            const isDone = scenarioIds.length > 0 && doneCount === scenarioIds.length;

            return (
              <button
                key={day}
                type="button"
                className={`site-day-card ${tone}${isDone ? ' is-done' : ''}`}
                onClick={() => onStartDay(day)}
                aria-label={
                  isDone
                    ? `${label}: ${shortTitle} — Đã xong, bấm để chơi lại`
                    : `${label}: ${shortTitle} — Chọn chơi`
                }
              >
                <span className="site-day-floating-tab">{label}</span>
                <div className="site-day-icon-plain" aria-hidden="true">
                  <Icon size={28} strokeWidth={1.75} />
                </div>
                <span className="site-day-short-title">{shortTitle}</span>
                {isDone ? (
                  <span className="site-day-done-tag">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                    <span>Đã xong</span>
                  </span>
                ) : doneCount > 0 ? (
                  <span className="site-day-progress-tag">
                    {doneCount}/{scenarioIds.length} tình huống
                  </span>
                ) : (
                  <span className="site-day-hint-tag">Chọn chơi</span>
                )}
              </button>
            );
          })}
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
