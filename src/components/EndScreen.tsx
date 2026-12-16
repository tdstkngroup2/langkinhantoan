import React from 'react';
import { Award, BookOpen, Home, RotateCcw, ShieldCheck } from 'lucide-react';
import { SCENARIOS } from '../data/scenarios';
import { SavedProgress } from '../types/game';
import { MAX_RAW_SCORE, TOTAL_SCENARIOS, calculateConvertedScore, calculateRawScore, getRankForScore } from '../utils/scoring';

interface EndScreenProps {
  progress: SavedProgress;
  onReplay: () => void;
  onBackHome: () => void;
  onOpenNotebook: () => void;
}

export const EndScreen: React.FC<EndScreenProps> = ({
  progress,
  onReplay,
  onBackHome,
  onOpenNotebook,
}) => {
  const rawScore = calculateRawScore(progress.firstAttemptPoints);
  const convertedScore = calculateConvertedScore(rawScore);
  const rank = getRankForScore(convertedScore);

  return (
    <div
      className="title-shell"
      style={{ justifyContent: 'flex-start', paddingTop: 28, paddingBottom: 40 }}
    >
      <div style={{ maxWidth: 960, width: '100%', margin: '0 auto' }}>
        <div
          className="card-ink"
          style={{
            padding: 'clamp(20px, 3vw, 32px)',
            backgroundColor: 'var(--bg-surface)',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div style={{ flex: 1, minWidth: 'min(100%, 260px)' }}>
              <div
                className="pill-badge"
                style={{
                  backgroundColor: 'var(--status-safe-bg)',
                  color: 'var(--status-safe)',
                }}
              >
                <Award size={15} />
                <span>Hoàn thành hành trình 7 Ngày — {TOTAL_SCENARIOS} Tình huống</span>
              </div>

              <h1
                style={{
                  fontFamily: 'var(--raw-font-display)',
                  fontSize: 'clamp(1.7rem, 3vw, 2.35rem)',
                  margin: '12px 0 8px',
                }}
              >
                Danh hiệu: {rank.title}
              </h1>

              <p
                style={{
                  margin: 0,
                  lineHeight: 1.6,
                  color: 'var(--text-secondary)',
                  fontSize: '0.98rem',
                }}
              >
                {rank.summary}
              </p>
            </div>

            <div
              className="surface-soft"
              style={{
                minWidth: 'min(100%, 220px)',
                padding: '18px 22px',
                textAlign: 'center',
                backgroundColor: 'var(--bg-canvas)',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                ĐIỂM AN TOÀN QUY ĐỔI
              </div>
              <div
                className="tabular-nums"
                style={{
                  fontFamily: 'var(--raw-font-display)',
                  fontSize: '3rem',
                  fontWeight: 800,
                  lineHeight: 1.05,
                  color: rank.badgeColor,
                  margin: '6px 0 4px',
                }}
              >
                {convertedScore}
                <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>/100</span>
              </div>
              <div
                className="tabular-nums"
                style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)' }}
              >
                Điểm gốc lần đầu: {rawScore}/{MAX_RAW_SCORE}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
            <button type="button" className="btn-ink btn-primary" onClick={onReplay}>
              <RotateCcw size={17} />
              <span>Chơi lại từ đầu</span>
            </button>
            <button type="button" className="btn-ink btn-safe" onClick={onOpenNotebook}>
              <BookOpen size={17} />
              <span>Xem Sổ Tay An Toàn ({progress.unlockedKnowledgeIds.length}/{TOTAL_SCENARIOS})</span>
            </button>
            <button type="button" className="btn-ink btn-secondary" onClick={onBackHome}>
              <Home size={17} />
              <span>Về màn hình chính</span>
            </button>
          </div>
        </div>

        <div className="card-ink" style={{ padding: 20, backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <ShieldCheck size={20} color="var(--status-safe)" />
            <h2 style={{ fontFamily: 'var(--raw-font-display)', margin: 0, fontSize: '1.25rem' }}>
              Tổng kết điểm từng tình huống (lần chọn đầu tiên)
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))',
              gap: 10,
            }}
          >
            {SCENARIOS.map((sc) => {
              const pts = progress.firstAttemptPoints[sc.id];
              const hasAttempt = typeof pts === 'number';
              const isFull = pts === 10;

              return (
                <div
                  key={sc.id}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 12,
                    border: '1.5px solid var(--border-soft)',
                    borderLeft: `4px solid ${
                      isFull
                        ? 'var(--status-safe)'
                        : hasAttempt
                          ? 'var(--status-warn)'
                          : 'var(--border-soft)'
                    }`,
                    backgroundColor: isFull
                      ? 'var(--status-safe-bg)'
                      : hasAttempt
                        ? 'var(--raw-amber-100)'
                        : 'var(--bg-canvas)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      Ngày {sc.day} • #{sc.number}
                    </div>
                    <div
                      style={{
                        fontSize: '0.86rem',
                        fontWeight: 700,
                        lineHeight: 1.35,
                      }}
                    >
                      {sc.title.replace(/^Tình huống \d+:\s*/, '')}
                    </div>
                  </div>
                  <span
                    className="pill-badge"
                    style={{
                      padding: '3px 9px',
                      fontSize: '0.78rem',
                      flexShrink: 0,
                    }}
                  >
                    {hasAttempt ? `+${pts}` : 'Chưa làm'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
