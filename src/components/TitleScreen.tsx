import React, { useState } from 'react';
import {
  BookHeart,
  BookOpen,
  Compass,
  Info,
  Play,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DAYS, SCENARIOS } from '../data/scenarios';
import { SavedProgress } from '../types/game';
import { assetUrl } from '../utils/assets';
import {
  TOTAL_SCENARIOS,
  calculateConvertedScore,
  calculateRawScore,
} from '../utils/scoring';

interface TitleScreenProps {
  progress: SavedProgress;
  onStartNew: () => void;
  onContinue: () => void;
  onJumpToScenario: (scenarioIndex: number) => void;
  onOpenNotebook: () => void;
  onOpenHandbook: () => void;
  onToggleSound: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  progress,
  onStartNew,
  onContinue,
  onJumpToScenario,
  onOpenNotebook,
  onOpenHandbook,
  onToggleSound,
}) => {
  const [showChapters, setShowChapters] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const completedCount = progress.completedScenarioIds.length;
  const hasProgress = completedCount > 0 || progress.currentScenarioIndex > 0;
  const currentScore = calculateConvertedScore(
    calculateRawScore(progress.firstAttemptPoints)
  );

  const currentScenarioId = SCENARIOS[progress.currentScenarioIndex]?.id;

  return (
    <div className="title-shell">
      <header className="title-topbar">
        <div className="title-masthead">
          <span className="title-masthead-mark" aria-hidden="true">
            <ShieldCheck size={15} />
          </span>
          <span>Dự án Giáo dục Kỹ năng — Nhóm 2 (TDSTKN)</span>
        </div>

        <div className="hud-group">
          <button
            type="button"
            className="hud-icon-btn"
            onClick={onOpenNotebook}
            aria-label="Mở Sổ tay An toàn"
          >
            <BookOpen size={15} />
            <span>Sổ tay ({progress.unlockedKnowledgeIds.length}/{TOTAL_SCENARIOS})</span>
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={() => setShowInfo(true)}
            aria-label="Thông tin trò chơi và các Mục tiêu Phát triển Bền vững"
          >
            <Info size={15} />
            <span>Giới thiệu</span>
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={onToggleSound}
            aria-label={progress.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
          >
            {progress.soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
        </div>
      </header>

      <main className="title-grid">
        <section>
          <div className="title-kicker">
            Nhập vai góc nhìn thứ nhất • 7 Ngày • {TOTAL_SCENARIOS} Tình huống
          </div>

          <h1 className="title-display">Lăng Kính An Toàn</h1>
          <p className="title-subtitle">7 Ngày Trong Thân Phận Mới</p>

          <p className="title-lead">
            Mỗi sáng thức dậy trong một hoàn cảnh và danh tính khác nhau, bạn sẽ quan sát
            bối cảnh, lắng nghe và đưa ra quyết định trước những tình huống quấy rối,
            body shaming hay xâm phạm quyền riêng tư để bảo vệ mình và những người xung quanh.
          </p>

          <div className="title-actions-row">
            {hasProgress ? (
              <>
                <button
                  type="button"
                  className="btn-ink btn-primary"
                  onClick={onContinue}
                >
                  <Play size={17} />
                  <span>
                    Tiếp tục ({completedCount}/{TOTAL_SCENARIOS} • {currentScore}đ)
                  </span>
                </button>
                <button
                  type="button"
                  className="btn-ink btn-secondary"
                  onClick={onStartNew}
                >
                  <RotateCcw size={16} />
                  <span>Chơi lại</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn-ink btn-primary"
                onClick={onStartNew}
              >
                <Play size={17} />
                <span>Bắt đầu Ngày 1</span>
              </button>
            )}

            <button
              type="button"
              className="btn-ink btn-safe"
              onClick={onOpenHandbook}
            >
              <BookHeart size={17} />
              <span>Cẩm Nang An Toàn</span>
            </button>

            <button
              type="button"
              className="btn-ghost-link"
              onClick={() => setShowChapters(true)}
            >
              <Compass size={16} />
              <span>Chọn Ngày (1–7)</span>
            </button>
          </div>

          <div className="journey-strip" aria-label="Lộ trình 7 ngày trải nghiệm">
            <div className="journey-strip-head">
              <span>LỘ TRÌNH 7 THÂN PHẬN</span>
              <span className="tabular-nums">
                Hoàn thành {completedCount}/{TOTAL_SCENARIOS} chặng • ~20 phút
              </span>
            </div>
            <div className="journey-days-row">
              {DAYS.map((day) => {
                const firstIdx = SCENARIOS.findIndex((s) => s.id === day.scenarioIds[0]);
                const doneInDay = day.scenarioIds.filter((id) =>
                  progress.completedScenarioIds.includes(id)
                ).length;
                const isDone = doneInDay === day.scenarioIds.length;
                const isCurrent = currentScenarioId
                  ? day.scenarioIds.includes(currentScenarioId)
                  : false;

                return (
                  <button
                    key={day.day}
                    type="button"
                    className={`journey-day-chip ${isDone ? 'is-done' : ''} ${
                      !isDone && isCurrent ? 'is-current' : ''
                    }`}
                    title={`Ngày ${day.day}: ${day.title} (${day.personaName})`}
                    onClick={() => onJumpToScenario(firstIdx >= 0 ? firstIdx : 0)}
                  >
                    <span className="journey-day-num">N{day.day}</span>
                    <span className="journey-day-role">
                      {day.personaName.split('&')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section>
          <figure className="title-hero-card" style={{ margin: 0 }}>
            <div className="title-hero-frame">
              <img
                src={assetUrl('assets/characters/hero_cover.png')}
                alt="Minh họa các bạn học sinh đồng hành trong Lăng Kính An Toàn"
              />
            </div>
            <figcaption className="title-hero-caption">
              <span>“Bất kỳ ai cũng xứng đáng được tôn trọng, lắng nghe và bảo vệ an toàn.”</span>
              <span style={{ fontWeight: 700, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                THCS &amp; THPT
              </span>
            </figcaption>
          </figure>
        </section>
      </main>

      <footer className="title-footer">
        <span>Hỗ trợ khẩn cấp trẻ em miễn phí 24/7: Tổng đài Quốc gia 111</span>
      </footer>

      {showChapters && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chapters-title"
          onClick={() => setShowChapters(false)}
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 14,
              }}
            >
              <h2
                id="chapters-title"
                style={{ fontFamily: 'var(--raw-font-display)', margin: 0, fontSize: '1.4rem' }}
              >
                Chọn Ngày & Tình huống
              </h2>
              <button
                type="button"
                className="btn-ink btn-secondary"
                style={{ padding: '7px 14px', minHeight: 38 }}
                onClick={() => setShowChapters(false)}
              >
                Đóng
              </button>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              {DAYS.map((day) => {
                const dayScenarios = day.scenarioIds
                  .map((id) => ({
                    idx: SCENARIOS.findIndex((s) => s.id === id),
                    sc: SCENARIOS.find((s) => s.id === id),
                  }))
                  .filter((item): item is { idx: number; sc: (typeof SCENARIOS)[number] } =>
                    Boolean(item.sc && item.idx >= 0)
                  );
                const firstScenarioIdx = dayScenarios[0]?.idx ?? 0;
                const doneInDay = day.scenarioIds.filter((id) =>
                  progress.completedScenarioIds.includes(id)
                ).length;

                return (
                  <div
                    key={day.day}
                    className="surface-soft"
                    style={{
                      padding: 14,
                      display: 'grid',
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 14,
                        flexWrap: 'wrap',
                      }}
                    >
                      <div style={{ flex: 1, minWidth: 'min(100%, 220px)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <span
                            className="pill-badge"
                            style={{
                              padding: '2px 8px',
                              fontSize: '0.75rem',
                              backgroundColor:
                                doneInDay === day.scenarioIds.length
                                  ? 'var(--status-safe-bg)'
                                  : 'var(--raw-amber-100)',
                              color:
                                doneInDay === day.scenarioIds.length
                                  ? 'var(--status-safe)'
                                  : 'var(--status-warn)',
                            }}
                          >
                            Ngày {day.day} ({doneInDay}/{day.scenarioIds.length})
                          </span>
                          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                            Thân phận: {day.personaName}
                          </span>
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{day.title}</div>
                      </div>

                      <button
                        type="button"
                        className="btn-ink btn-primary"
                        style={{ padding: '8px 14px', minHeight: 38, fontSize: '0.86rem' }}
                        onClick={() => {
                          setShowChapters(false);
                          onJumpToScenario(firstScenarioIdx);
                        }}
                      >
                        Vào Ngày {day.day}
                      </button>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 8,
                        paddingTop: 8,
                        borderTop: '1px dashed rgba(54, 37, 32, 0.16)',
                      }}
                    >
                      {dayScenarios.map(({ idx, sc }) => (
                        <button
                          key={sc.id}
                          type="button"
                          className="explore-view-pill"
                          onClick={() => {
                            setShowChapters(false);
                            onJumpToScenario(idx);
                          }}
                        >
                          {sc.title}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {showInfo && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-title"
          onClick={() => setShowInfo(false)}
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 14,
              }}
            >
              <h2
                id="info-title"
                style={{ fontFamily: 'var(--raw-font-display)', margin: 0, fontSize: '1.4rem' }}
              >
                Về dự án & Luật chơi
              </h2>
              <button
                type="button"
                className="btn-ink btn-secondary"
                style={{ padding: '7px 14px', minHeight: 38 }}
                onClick={() => setShowInfo(false)}
              >
                Đóng
              </button>
            </div>

            <div style={{ display: 'grid', gap: 10, lineHeight: 1.6, fontSize: '0.94rem' }}>
              <div className="surface-soft" style={{ padding: 14 }}>
                <strong>1. Ý tưởng cốt lõi (Nhóm 2 — TDSTKN)</strong>
                <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)' }}>
                  Người chơi liên tục thức dậy trong thân phận của những người khác nhau qua 7 ngày
                  ({TOTAL_SCENARIOS} tình huống thực tế), nhận ra rằng bất kỳ ai cũng có thể đối diện với hành vi
                  quấy rối, miệt thị ngoại hình hoặc xâm phạm quyền riêng tư.
                </p>
              </div>

              <div className="surface-soft" style={{ padding: 14 }}>
                <strong>2. Quy trình 5 bước mỗi tình huống</strong>
                <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)' }}>
                  (1) Nhận diện thân phận ngày mới → (2) Khám phá điểm tương tác trong bối cảnh →
                  (3) Theo dõi hội thoại góc nhìn thứ nhất → (4) Chọn 1 trong 4 phương án → (5) Xem
                  kết quả, cách xử lý an toàn & mở khóa Thẻ Kiến Thức.
                </p>
              </div>

              <div className="surface-soft" style={{ padding: 14 }}>
                <strong>3. Gắn kết Mục tiêu Phát triển Bền vững (Liên Hợp Quốc)</strong>
                <p style={{ margin: '6px 0 0', color: 'var(--text-secondary)' }}>
                  Trò chơi đóng góp trực tiếp vào <strong>Mục tiêu 3</strong> (Sức khỏe tinh thần &amp; an
                  toàn số), <strong>Mục tiêu 4</strong> (Giáo dục chất lượng &amp; môi trường học đường
                  an toàn), <strong>Mục tiêu 5</strong> (Bình đẳng giới &amp; chống quấy rối),{' '}
                  <strong>Mục tiêu 10</strong> (Giảm bất bình đẳng), <strong>Mục tiêu 11</strong> (Không gian
                  đô thị an toàn) và <strong>Mục tiêu 16</strong> (Bảo vệ quyền riêng tư &amp; công lý).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
