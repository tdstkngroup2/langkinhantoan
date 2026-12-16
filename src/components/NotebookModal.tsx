import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Lock,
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
import { SCENARIOS } from '../data/scenarios';
import { TOTAL_SCENARIOS } from '../utils/scoring';

interface NotebookModalProps {
  isOpen: boolean;
  unlockedIds: string[];
  onClose: () => void;
}

type NotebookTab = 'cards' | 'handbook';

export const NotebookModal: React.FC<NotebookModalProps> = ({
  isOpen,
  unlockedIds,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<NotebookTab>('cards');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notebook-heading"
      onClick={onClose}
    >
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 14,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                border: '2px solid var(--border-ink)',
                backgroundColor: 'var(--status-safe-bg)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <BookOpen size={20} color="#1F7258" />
            </div>
            <div>
              <h2
                id="notebook-heading"
                style={{
                  fontFamily: 'var(--raw-font-display)',
                  margin: 0,
                  fontSize: '1.35rem',
                }}
              >
                Sổ Tay Kiến Thức An Toàn
              </h2>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                Đã mở khóa {unlockedIds.length} / {TOTAL_SCENARIOS} thẻ kỹ năng • Cẩm nang Nhóm 2
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn-ink btn-secondary"
            style={{ padding: '7px 14px' }}
            onClick={onClose}
            aria-label="Đóng sổ tay"
          >
            <X size={16} />
            <span>Đóng</span>
          </button>
        </div>

        {/* 2-Tab Navigation */}
        <div
          role="tablist"
          aria-label="Mục lục Sổ tay An toàn"
          style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            marginBottom: 16,
            paddingBottom: 12,
            borderBottom: '2px solid rgba(42, 27, 20, 0.1)',
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cards'}
            className={`btn-ink ${activeTab === 'cards' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 14px', fontSize: '0.88rem' }}
            onClick={() => setActiveTab('cards')}
          >
            <CheckCircle2 size={15} />
            <span>
              Thẻ Tình Huống ({unlockedIds.length}/{TOTAL_SCENARIOS})
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'handbook'}
            className={`btn-ink ${activeTab === 'handbook' ? 'btn-safe' : 'btn-secondary'}`}
            style={{ padding: '8px 14px', fontSize: '0.88rem' }}
            onClick={() => setActiveTab('handbook')}
          >
            <PhoneCall size={15} />
            <span>Cẩm Nang &amp; Tổng Đài 111</span>
          </button>
        </div>

        {activeTab === 'cards' ? (
          <>
            {unlockedIds.length === 0 && (
              <div
                className="card-ink"
                style={{
                  padding: 14,
                  marginBottom: 14,
                  backgroundColor: 'var(--raw-amber-100)',
                  boxShadow: 'var(--shadow-card-sm)',
                  fontSize: '0.92rem',
                }}
              >
                Hãy hoàn thành các tình huống trong từng ngày để thu thập đầy đủ {TOTAL_SCENARIOS}{' '}
                Thẻ Kiến Thức Tự Bảo Vệ. Bạn cũng có thể chuyển sang tab{' '}
                <strong>Cẩm Nang &amp; Tổng Đài 111</strong> để đọc tài liệu hướng dẫn đầy đủ bất cứ
                lúc nào.
              </div>
            )}

            <div style={{ display: 'grid', gap: 12 }}>
              {SCENARIOS.map((sc) => {
                const unlocked = unlockedIds.includes(sc.id);
                return (
                  <div
                    key={sc.id}
                    className="card-ink"
                    style={{
                      padding: 14,
                      boxShadow: 'var(--shadow-card-sm)',
                      backgroundColor: unlocked ? 'var(--bg-surface)' : 'var(--bg-surface-muted)',
                      opacity: unlocked ? 1 : 0.78,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        marginBottom: 6,
                        flexWrap: 'wrap',
                      }}
                    >
                      <span
                        className="pill-badge"
                        style={{
                          padding: '2px 10px',
                          fontSize: '0.75rem',
                          backgroundColor: unlocked
                            ? 'var(--status-safe-bg)'
                            : 'var(--bg-surface)',
                          color: unlocked ? 'var(--status-safe)' : 'var(--text-muted)',
                        }}
                      >
                        {unlocked ? <CheckCircle2 size={13} /> : <Lock size={13} />}
                        <span>
                          Ngày {sc.day} • Tình huống {sc.number}
                        </span>
                      </span>

                      {unlocked && (
                        <span
                          style={{
                            fontSize: '0.74rem',
                            color: 'var(--text-muted)',
                            fontWeight: 600,
                          }}
                        >
                          {sc.knowledgeCard.sdgTag}
                        </span>
                      )}
                    </div>

                    {unlocked ? (
                      <>
                        <h3 style={{ margin: '4px 0 6px', fontSize: '1rem' }}>
                          {sc.knowledgeCard.heading}
                        </h3>
                        <p
                          style={{
                            margin: '0 0 8px',
                            fontSize: '0.9rem',
                            lineHeight: 1.55,
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {sc.knowledgeCard.message}
                        </p>
                        <ul
                          style={{
                            margin: 0,
                            paddingLeft: 18,
                            fontSize: '0.86rem',
                            color: 'var(--text-primary)',
                            display: 'grid',
                            gap: 4,
                          }}
                        >
                          {sc.knowledgeCard.keyTips.map((tip) => (
                            <li key={tip}>{tip}</li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <p
                        style={{
                          margin: '4px 0 0',
                          fontSize: '0.88rem',
                          color: 'var(--text-muted)',
                        }}
                      >
                        <strong>{sc.title}</strong> — Hoàn thành tình huống này để mở khóa thẻ kiến
                        thức.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <div style={{ display: 'grid', gap: 14 }}>
            {/* Hotline 111 Priority Callout */}
            <div
              className="card-ink"
              style={{
                padding: 16,
                backgroundColor: 'var(--status-safe-bg)',
                boxShadow: 'var(--shadow-card-sm)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  flexWrap: 'wrap',
                  marginBottom: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <PhoneCall size={20} color="#1F7258" />
                  <h3
                    style={{
                      margin: 0,
                      fontSize: '1.05rem',
                      color: 'var(--status-safe)',
                      fontFamily: 'var(--raw-font-display)',
                    }}
                  >
                    {HOTLINE_111.title}
                  </h3>
                </div>
                <span
                  className="pill-badge"
                  style={{
                    backgroundColor: '#1F7258',
                    color: '#FFFFFF',
                    fontSize: '0.9rem',
                  }}
                >
                  Gọi {HOTLINE_111.number} • 24/24 Miễn phí
                </span>
              </div>
              <p
                style={{
                  margin: '0 0 10px',
                  fontSize: '0.9rem',
                  lineHeight: 1.55,
                  color: 'var(--text-primary)',
                }}
              >
                {HOTLINE_111.description}
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
                  gap: 8,
                }}
              >
                {SUPPORT_CHANNELS.map((ch) => (
                  <div
                    key={ch.source}
                    style={{
                      padding: '8px 10px',
                      borderRadius: 10,
                      border: '1.5px solid var(--border-ink)',
                      backgroundColor: '#FFFDF8',
                      fontSize: '0.82rem',
                    }}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                      {ch.source}
                    </div>
                    <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                      {ch.whenToContact}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 10 Golden Rules */}
            <div
              className="card-ink"
              style={{
                padding: 16,
                backgroundColor: 'var(--raw-amber-100)',
                boxShadow: 'var(--shadow-card-sm)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <Sparkles size={18} color="#8D5205" />
                <h3
                  style={{
                    margin: 0,
                    fontSize: '1.02rem',
                    fontFamily: 'var(--raw-font-display)',
                  }}
                >
                  10 Nguyên Tắc Vàng Tự Bảo Vệ Bản Thân
                </h3>
              </div>
              <ol
                style={{
                  margin: 0,
                  paddingLeft: 20,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                  gap: '6px 18px',
                  fontSize: '0.88rem',
                  lineHeight: 1.5,
                }}
              >
                {GOLDEN_RULES.map((rule) => (
                  <li key={rule} style={{ fontWeight: 600 }}>
                    {rule}
                  </li>
                ))}
              </ol>
            </div>

            {/* Detailed Handbook Sections (Phần I -> V) */}
            {HANDBOOK_SECTIONS.map((sec) => (
              <section
                key={sec.id}
                className="card-ink"
                style={{
                  padding: 16,
                  backgroundColor: 'var(--bg-surface)',
                  boxShadow: 'var(--shadow-card-sm)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span
                    className="pill-badge"
                    style={{
                      padding: '2px 10px',
                      fontSize: '0.75rem',
                      backgroundColor: 'var(--raw-cream-200)',
                    }}
                  >
                    {sec.partLabel}
                  </span>
                  <h3 style={{ margin: 0, fontSize: '1rem', fontFamily: 'var(--raw-font-display)' }}>
                    {sec.title}
                  </h3>
                </div>

                <p
                  style={{
                    margin: '0 0 10px',
                    fontSize: '0.9rem',
                    lineHeight: 1.55,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {sec.intro}
                </p>

                {sec.highlightNote && (
                  <div
                    style={{
                      padding: '8px 12px',
                      borderRadius: 10,
                      border: '1.5px solid var(--border-ink)',
                      backgroundColor: 'var(--raw-cream-100)',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      marginBottom: 10,
                      lineHeight: 1.5,
                    }}
                  >
                    {sec.highlightNote}
                  </div>
                )}

                <div style={{ display: 'grid', gap: 10 }}>
                  {sec.subsections.map((sub) => (
                    <div key={sub.title}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 4 }}>
                        {sub.title}
                      </div>
                      <ul
                        style={{
                          margin: 0,
                          paddingLeft: 18,
                          display: 'grid',
                          gap: 3,
                          fontSize: '0.86rem',
                          lineHeight: 1.5,
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {sub.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {sec.comparisonRows && (
                  <div style={{ marginTop: 12, overflowX: 'auto' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 6 }}>
                      Bảng phân biệt Quấy rối và Bắt nạt
                    </div>
                    <table
                      style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        fontSize: '0.84rem',
                      }}
                    >
                      <thead>
                        <tr style={{ backgroundColor: 'var(--raw-cream-200)' }}>
                          <th
                            style={{
                              border: '1.5px solid var(--border-ink)',
                              padding: '6px 8px',
                              textAlign: 'left',
                            }}
                          >
                            Tiêu chí
                          </th>
                          <th
                            style={{
                              border: '1.5px solid var(--border-ink)',
                              padding: '6px 8px',
                              textAlign: 'left',
                            }}
                          >
                            Quấy rối
                          </th>
                          <th
                            style={{
                              border: '1.5px solid var(--border-ink)',
                              padding: '6px 8px',
                              textAlign: 'left',
                            }}
                          >
                            Bắt nạt
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {sec.comparisonRows.map((row) => (
                          <tr key={row.criteria}>
                            <td
                              style={{
                                border: '1.5px solid var(--border-ink)',
                                padding: '6px 8px',
                                fontWeight: 700,
                              }}
                            >
                              {row.criteria}
                            </td>
                            <td
                              style={{
                                border: '1.5px solid var(--border-ink)',
                                padding: '6px 8px',
                              }}
                            >
                              {row.harassment}
                            </td>
                            <td
                              style={{
                                border: '1.5px solid var(--border-ink)',
                                padding: '6px 8px',
                              }}
                            >
                              {row.bullying}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {/* Legal & International References */}
            <div
              className="card-ink"
              style={{
                padding: 14,
                backgroundColor: 'var(--bg-surface-muted)',
                boxShadow: 'var(--shadow-card-sm)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <ShieldCheck size={16} color="#1F7258" />
                <strong style={{ fontSize: '0.9rem' }}>Tài liệu tham khảo &amp; Pháp lý</strong>
              </div>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  fontSize: '0.82rem',
                  lineHeight: 1.5,
                  color: 'var(--text-secondary)',
                  display: 'grid',
                  gap: 3,
                }}
              >
                {HANDBOOK_REFERENCES.map((ref) => (
                  <li key={ref}>{ref}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
