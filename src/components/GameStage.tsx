import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Eye,
  Home,
  MapPin,
  RotateCcw,
  Shield,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DAYS, SCENARIOS } from '../data/scenarios';
import {
  ChoiceOption,
  SavedProgress,
  Scenario,
  ScenarioPhase,
} from '../types/game';
import { assetUrl } from '../utils/assets';
import {
  TOTAL_SCENARIOS,
  calculateConvertedScore,
  calculateRawScore,
} from '../utils/scoring';
import { soundEngine } from '../utils/sound';
import { CharacterAvatar } from './CharacterAvatar';

interface GameStageProps {
  scenarioIndex: number;
  progress: SavedProgress;
  onRecordFirstAttempt: (scenarioId: string, choice: ChoiceOption) => void;
  onCompleteScenario: (scenarioId: string) => void;
  onAdvanceScenario: (nextIndex: number) => void;
  onFinishGame: () => void;
  onBackHome: () => void;
  onBackToJourney: () => void;
  onOpenNotebook: () => void;
  onToggleSound: () => void;
}

export const GameStage: React.FC<GameStageProps> = ({
  scenarioIndex,
  progress,
  onRecordFirstAttempt,
  onCompleteScenario,
  onAdvanceScenario,
  onFinishGame,
  onBackHome,
  onBackToJourney,
  onOpenNotebook,
  onToggleSound,
}) => {
  const scenario: Scenario = SCENARIOS[scenarioIndex] ?? SCENARIOS[0];
  const dayChapter = useMemo(
    () => DAYS.find((d) => d.day === scenario.day) ?? DAYS[0],
    [scenario.day]
  );

  const isFirstScenarioOfDay = dayChapter.scenarioIds[0] === scenario.id;
  const isLastScenarioOfDay =
    dayChapter.scenarioIds[dayChapter.scenarioIds.length - 1] === scenario.id;
  const allScenariosCompleted = SCENARIOS.every((s) =>
    progress.completedScenarioIds.includes(s.id)
  );

  const [phase, setPhase] = useState<ScenarioPhase>(
    isFirstScenarioOfDay ? 'day_intro' : 'explore'
  );
  const [inspectedHotspots, setInspectedHotspots] = useState<string[]>([]);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [dialogueStep, setDialogueStep] = useState<number>(0); // 0 = introNarration, 1..N = dialogueLines
  const [selectedChoice, setSelectedChoice] = useState<ChoiceOption | null>(null);

  // Reset local scenario state when scenario changes
  useEffect(() => {
    const firstOfDay = dayChapter.scenarioIds[0] === scenario.id;
    setPhase(firstOfDay ? 'day_intro' : 'explore');
    setInspectedHotspots([]);
    setActiveHotspotId(null);
    setDialogueStep(0);
    setSelectedChoice(null);
  }, [scenario.id, dayChapter.scenarioIds]);

  // Preload next scenario scene image, current event CGs, and sprites
  useEffect(() => {
    const nextScenario = SCENARIOS[scenarioIndex + 1];
    if (nextScenario) {
      const img = new Image();
      img.src = assetUrl(nextScenario.sceneImage);
    }
    const imagePaths = new Set<string>();
    if (scenario.dialogueScene) imagePaths.add(scenario.dialogueScene);
    if (scenario.resolutionScene) imagePaths.add(scenario.resolutionScene);
    if (dayChapter.personaSprite) {
      imagePaths.add(`assets/characters/sprites/${dayChapter.personaSprite}.png`);
    }
    if (scenario.introSprite) {
      imagePaths.add(`assets/characters/sprites/${scenario.introSprite}.png`);
    }
    for (const line of scenario.dialogueLines) {
      if (line.sceneImage) imagePaths.add(line.sceneImage);
      if (line.sprite) imagePaths.add(`assets/characters/sprites/${line.sprite}.png`);
    }
    for (const line of scenario.resolutionDialogue) {
      if (line.sprite) imagePaths.add(`assets/characters/sprites/${line.sprite}.png`);
    }
    for (const p of imagePaths) {
      const img = new Image();
      img.src = assetUrl(p);
    }
  }, [scenarioIndex, scenario, dayChapter.personaSprite]);

  const currentScore = calculateConvertedScore(
    calculateRawScore(progress.firstAttemptPoints)
  );

  const activeHotspot = scenario.hotspots.find((h) => h.id === activeHotspotId) ?? null;

  const handleInspectHotspot = (hotspotId: string) => {
    soundEngine.playClue();
    setActiveHotspotId((prev) => (prev === hotspotId ? null : hotspotId));
    setInspectedHotspots((prev) =>
      prev.includes(hotspotId) ? prev : [...prev, hotspotId]
    );
  };

  const handleStartDialogue = () => {
    soundEngine.playTap();
    setDialogueStep(0);
    setPhase('dialogue');
  };

  const handleAdvanceDialogue = () => {
    soundEngine.playTap();
    if (dialogueStep < scenario.dialogueLines.length) {
      setDialogueStep((prev) => prev + 1);
    } else {
      setPhase('choice');
    }
  };

  const handlePickChoice = (choice: ChoiceOption) => {
    if (choice.isOptimal) {
      soundEngine.playSafe();
    } else {
      soundEngine.playWarn();
    }
    onRecordFirstAttempt(scenario.id, choice);
    setSelectedChoice(choice);
    setPhase('feedback');
  };

  const handleGoResolution = () => {
    soundEngine.playSafe();
    onCompleteScenario(scenario.id);
    setPhase('resolution');
  };

  const handleNextScenario = () => {
    soundEngine.playTap();
    if (scenarioIndex + 1 >= SCENARIOS.length) {
      onFinishGame();
    } else {
      onAdvanceScenario(scenarioIndex + 1);
    }
  };

  const firstPointsRecorded = progress.firstAttemptPoints[scenario.id];
  const nextUninspectedIndex = scenario.hotspots.findIndex(
    (h) => !inspectedHotspots.includes(h.id)
  );
  const nextUninspectedHotspot =
    nextUninspectedIndex >= 0 ? scenario.hotspots[nextUninspectedIndex] : null;
  const allHotspotsInspected = nextUninspectedHotspot === null;

  const handleInspectNextHotspot = () => {
    if (!nextUninspectedHotspot) {
      handleStartDialogue();
      return;
    }
    soundEngine.playClue();
    setActiveHotspotId(nextUninspectedHotspot.id);
    setInspectedHotspots((prev) =>
      prev.includes(nextUninspectedHotspot.id)
        ? prev
        : [...prev, nextUninspectedHotspot.id]
    );
  };
  const focusRight =
    phase === 'explore' &&
    (scenario.id === 's12' || scenario.id === 's11' || scenario.id === 's3');

  const currentDialogueLine =
    phase === 'dialogue' && dialogueStep > 0
      ? scenario.dialogueLines[dialogueStep - 1]
      : null;

  const activeSceneImage = (() => {
    if (phase === 'dialogue' || phase === 'choice' || phase === 'feedback') {
      return currentDialogueLine?.sceneImage ?? scenario.dialogueScene ?? scenario.sceneImage;
    }
    if (phase === 'resolution') {
      return scenario.resolutionScene ?? scenario.sceneImage;
    }
    return scenario.sceneImage;
  })();

  const isEventCg = activeSceneImage.includes('assets/events/');
  const isBackdropDimmed =
    phase === 'day_intro' || phase === 'dialogue' || phase === 'choice' || (!isEventCg && phase !== 'explore');

  // Always show the speaking character's emotion sprite on stage during dialogue & choice
  const activeStageSprite = (() => {
    if (phase === 'dialogue') {
      if (currentDialogueLine?.sprite) {
        return {
          sprite: currentDialogueLine.sprite,
          side: currentDialogueLine.stageSide ?? 'center',
          subtle: false,
          alt: currentDialogueLine.speaker,
        };
      }
      if (scenario.introSprite) {
        return {
          sprite: scenario.introSprite,
          side: 'center' as const,
          subtle: false,
          alt: scenario.title,
        };
      }
    }
    if (phase === 'choice') {
      const lastWithSprite = [...scenario.dialogueLines]
        .reverse()
        .find((l) => l.sprite);
      const sp = lastWithSprite?.sprite ?? scenario.introSprite;
      if (sp) {
        return {
          sprite: sp,
          side: lastWithSprite?.stageSide ?? ('center' as const),
          subtle: true,
          alt: scenario.title,
        };
      }
    }
    return null;
  })();

  const isCameraZoomed = phase === 'explore' && activeHotspot !== null;
  const cameraStyle: React.CSSProperties = isCameraZoomed
    ? {
        transformOrigin: `${activeHotspot.x}% ${activeHotspot.y}%`,
        transform: 'scale(1.36)',
      }
    : {
        transformOrigin: '50% 50%',
        transform: 'scale(1)',
      };

  return (
    <div className="game-viewport">
      <div className="scene-camera-rig" style={cameraStyle}>
        <img
          src={assetUrl(activeSceneImage)}
          alt={scenario.locationLabel}
          className={`scene-backdrop ${isBackdropDimmed ? 'is-dimmed' : ''} ${
            isEventCg ? 'is-event-cg' : ''
          } ${focusRight ? 'is-focus-right' : ''}`}
        />

        {isCameraZoomed && (
          <>
            <div
              className="scene-spotlight"
              style={{
                background: `radial-gradient(circle 160px at ${activeHotspot.x}% ${activeHotspot.y}%, transparent 30%, rgba(24, 15, 11, 0.56) 100%)`,
              }}
            />
            <div
              className="inspect-reticle"
              style={{ left: `${activeHotspot.x}%`, top: `${activeHotspot.y}%` }}
            />
          </>
        )}
      </div>
      <div className="scene-scrim" />

      {/* Top HUD */}
      <header className="hud-bar">
        <div className="hud-group">
          <button
            type="button"
            className="hud-icon-btn"
            onClick={onBackHome}
            aria-label="Về trang chủ"
          >
            <Home size={15} />
            <span>Trang chủ</span>
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={onBackToJourney}
            aria-label="Quay lại chọn ngày"
          >
            <Calendar size={15} />
            <span>Chọn ngày</span>
          </button>

          <div className="hud-status-chip">
            <span>
              Ngày {scenario.day}/7 • Tình huống {scenario.number}/{TOTAL_SCENARIOS}
            </span>
          </div>
        </div>

        <div className="hud-group">
          <div
            className="hud-status-chip"
            style={{
              backgroundColor: 'var(--status-safe-bg)',
              color: 'var(--status-safe)',
              borderColor: 'rgba(35, 107, 77, 0.35)',
            }}
            title="Điểm An toàn quy đổi theo lựa chọn đầu tiên"
          >
            <Shield size={15} />
            <span>An toàn: {currentScore}/100</span>
          </div>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={onOpenNotebook}
            aria-label="Mở Sổ tay Kiến thức"
          >
            <BookOpen size={15} />
            <span>Sổ tay ({progress.unlockedKnowledgeIds.length}/{TOTAL_SCENARIOS})</span>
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

      {/* Interactive Hotspot Pins during Exploration */}
      {phase === 'explore' && (
        <div className="hotspot-layer" aria-label="Điểm quan sát trong bối cảnh">
          {scenario.hotspots.map((spot, idx) => {
            const inspected = inspectedHotspots.includes(spot.id);
            const isActive = activeHotspotId === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                className={`hotspot-pin ${inspected ? 'is-inspected' : ''}`}
                style={
                  {
                    '--hx': `${spot.x}%`,
                    '--hy': `${spot.y}%`,
                    opacity: activeHotspot && !isActive ? 0.68 : 1,
                    backgroundColor: isActive ? 'var(--raw-amber-100)' : undefined,
                  } as React.CSSProperties
                }
                onClick={() => handleInspectHotspot(spot.id)}
              >
                <span className="hotspot-index" aria-hidden="true">
                  {inspected ? <CheckCircle2 size={13} /> : idx + 1}
                </span>
                <span>{spot.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Visual-Novel Character Stage Layer */}
      {phase !== 'explore' && (
        <div
          className={`character-stage align-${activeStageSprite?.side ?? 'center'}`}
          aria-hidden="true"
        >
          {activeStageSprite && (
            <img
              key={`${scenario.id}-${phase}-${dialogueStep}-${activeStageSprite.sprite}`}
              src={assetUrl(`assets/characters/sprites/${activeStageSprite.sprite}.png`)}
              alt=""
              className={`stage-sprite-img ${activeStageSprite.subtle ? 'is-subtle' : ''}`}
            />
          )}
        </div>
      )}

      {/* Bottom Interactive Dock */}
      <div className="stage-dock">
        {phase === 'day_intro' && (
          <section className="dialogue-panel" aria-label="Giới thiệu ngày mới">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
              {dayChapter.personaSprite && (
                <CharacterAvatar
                  avatarId="player_female"
                  sprite={dayChapter.personaSprite}
                  size={84}
                />
              )}
              <div style={{ flex: 1, minWidth: 'min(100%, 220px)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                  <span
                    className="pill-badge"
                    style={{ backgroundColor: 'var(--raw-amber-100)', color: 'var(--text-primary)' }}
                  >
                    Ngày {dayChapter.day} — Thức dậy trong thân phận mới
                  </span>
                  <span className="pill-badge" style={{ backgroundColor: 'var(--bg-surface)' }}>
                    Nhân vật: {dayChapter.personaName}
                  </span>
                </div>

                <h2
                  style={{
                    fontFamily: 'var(--raw-font-display)',
                    margin: '0 0 6px',
                    fontSize: 'clamp(1.25rem, 2.2vw, 1.65rem)',
                  }}
                >
                  {dayChapter.title}
                </h2>
                <div
                  style={{
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: 'var(--accent-primary)',
                    marginBottom: 8,
                  }}
                >
                  {dayChapter.personaRole}
                </div>
                <p
                  style={{
                    margin: '0 0 16px',
                    lineHeight: 1.6,
                    color: 'var(--text-secondary)',
                    fontSize: '0.98rem',
                  }}
                >
                  {dayChapter.wakeupBrief}
                </p>

                <button
                  type="button"
                  className="btn-ink btn-primary"
                  onClick={() => {
                    soundEngine.playTap();
                    setPhase('explore');
                  }}
                >
                  <Eye size={17} />
                  <span>Quan sát bối cảnh xung quanh</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {phase === 'explore' && (
          <section className="dialogue-panel explore-panel" aria-label="Khám phá bối cảnh">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 8,
                marginBottom: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={17} color="var(--accent-primary)" />
                <strong style={{ fontSize: '0.96rem' }}>{scenario.locationLabel}</strong>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {activeHotspot && (
                  <button
                    type="button"
                    className="explore-view-pill"
                    style={{ padding: '4px 10px', fontSize: '0.76rem' }}
                    onClick={() => {
                      soundEngine.playTap();
                      setActiveHotspotId(null);
                    }}
                  >
                    Thu nhỏ toàn cảnh
                  </button>
                )}
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  Đã quan sát: {inspectedHotspots.length}/{scenario.hotspots.length} điểm
                </span>
              </div>
            </div>

            <div className="explore-pill-strip" role="group" aria-label="Chọn góc nhìn">
              {scenario.hotspots.map((spot, idx) => {
                const inspected = inspectedHotspots.includes(spot.id);
                const isActive = activeHotspotId === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    className={`explore-view-pill ${isActive ? 'is-active' : ''} ${
                      inspected ? 'is-done' : ''
                    }`}
                    onClick={() => handleInspectHotspot(spot.id)}
                  >
                    {inspected ? <CheckCircle2 size={14} /> : <Eye size={14} />}
                    <span>
                      Góc nhìn {idx + 1}: {spot.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeHotspot ? (
              <div
                key={activeHotspot.id}
                className="surface-soft"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  padding: '11px 14px',
                  marginBottom: 12,
                  animation: 'slide-up 200ms var(--ease-spring)',
                }}
              >
                <CharacterAvatar
                  avatarId="player_female"
                  sprite={scenario.introSprite ?? dayChapter.personaSprite}
                  size={52}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontWeight: 800,
                      fontSize: '0.9rem',
                      color: 'var(--accent-primary-hover)',
                      marginBottom: 4,
                    }}
                  >
                    <Eye size={15} />
                    <span>Đang quan sát: {activeHotspot.label}</span>
                  </div>
                  <p style={{ margin: '0 0 6px', fontSize: '0.92rem', lineHeight: 1.55 }}>
                    {activeHotspot.observation}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.87rem',
                      fontStyle: 'italic',
                      color: 'var(--text-muted)',
                    }}
                  >
                    Suy nghĩ: “{activeHotspot.innerThought}”
                  </p>
                </div>
              </div>
            ) : (
              <p
                style={{
                  margin: '0 0 12px',
                  fontSize: '0.94rem',
                  color: 'var(--text-secondary)',
                }}
              >
                Bấm “Tiếp theo” để lần lượt xem từng góc nhìn (hoặc chạm trực tiếp vào các điểm
                trên khung ảnh) trước khi bước vào tình huống.
              </p>
            )}

            <div className="explore-footer">
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: allHotspotsInspected ? 'var(--status-safe)' : 'var(--text-secondary)' }}>
                {allHotspotsInspected
                  ? `✓ Đã xem đủ ${scenario.hotspots.length}/${scenario.hotspots.length} góc nhìn — Sẵn sàng vào tình huống!`
                  : `Góc nhìn ${inspectedHotspots.length}/${scenario.hotspots.length} — Bấm Tiếp theo để xem lần lượt`}
              </span>
              {nextUninspectedHotspot ? (
                <button
                  type="button"
                  className="btn-ink btn-primary"
                  onClick={handleInspectNextHotspot}
                >
                  <span>Tiếp theo: Xem góc nhìn {nextUninspectedIndex + 1}</span>
                  <ArrowRight size={17} />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-ink btn-primary"
                  onClick={handleStartDialogue}
                >
                  <span>Bước vào tình huống</span>
                  <ArrowRight size={17} />
                </button>
              )}
            </div>
          </section>
        )}

        {phase === 'dialogue' && (
          <section className="dialogue-panel" aria-label="Diễn biến tình huống">
            <div className="dialogue-progress-track" aria-hidden="true">
              <div
                className="dialogue-progress-fill"
                style={{
                  width: `${Math.round(((dialogueStep + 1) / (scenario.dialogueLines.length + 1)) * 100)}%`,
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                marginBottom: 10,
              }}
            >
              <span
                style={{
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {scenario.title}
              </span>
              <span
                className="tabular-nums"
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {dialogueStep + 1} / {scenario.dialogueLines.length + 1}
              </span>
            </div>

            {dialogueStep === 0 ? (
              <p
                style={{
                  margin: '0 0 14px',
                  fontSize: '1rem',
                  lineHeight: 1.65,
                  color: 'var(--text-primary)',
                }}
              >
                {scenario.introNarration}
              </p>
            ) : (
              (() => {
                const line = scenario.dialogueLines[dialogueStep - 1];
                return (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 14,
                      marginBottom: 14,
                    }}
                  >
                    <CharacterAvatar avatarId={line.avatarId} sprite={line.sprite} size={58} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: 8,
                          marginBottom: 4,
                        }}
                      >
                        <span
                          style={{
                            fontWeight: 800,
                            fontSize: '0.9rem',
                            color:
                              line.role === 'player'
                                ? 'var(--status-safe)'
                                : line.role === 'thought'
                                  ? 'var(--status-warn)'
                                  : 'var(--accent-primary)',
                          }}
                        >
                          {line.speaker}
                        </span>
                        {line.emotionLabel && (
                          <span className="emotion-tag">{line.emotionLabel}</span>
                        )}
                      </div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: '1rem',
                          lineHeight: 1.6,
                          fontStyle: line.role === 'thought' ? 'italic' : 'normal',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {line.text}
                      </p>
                    </div>
                  </div>
                );
              })()
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-ink btn-secondary"
                style={{ padding: '9px 14px', fontSize: '0.85rem' }}
                disabled={dialogueStep === 0}
                onClick={() => {
                  soundEngine.playTap();
                  setDialogueStep((prev) => Math.max(0, prev - 1));
                }}
              >
                <ArrowLeft size={16} />
                <span>Thoại trước</span>
              </button>

              <button
                type="button"
                className="btn-ink btn-primary"
                onClick={handleAdvanceDialogue}
              >
                <span>
                  {dialogueStep < scenario.dialogueLines.length
                    ? 'Tiếp tục'
                    : 'Đưa ra lựa chọn'}
                </span>
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        )}

        {phase === 'choice' && (
          <section className="dialogue-panel" aria-label="Lựa chọn cách ứng xử">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <h2
                style={{
                  fontFamily: 'var(--raw-font-display)',
                  margin: 0,
                  fontSize: '1.2rem',
                }}
              >
                Trong tình huống này, bạn sẽ chọn cách ứng xử nào?
              </h2>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                {typeof firstPointsRecorded === 'number'
                  ? `Đã ghi nhận điểm lần đầu: +${firstPointsRecorded}`
                  : 'Lựa chọn đầu tiên sẽ được tính điểm An toàn'}
              </span>
            </div>

            <div className="choices-grid">
              {scenario.choices.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="choice-card"
                  onClick={() => handlePickChoice(option)}
                >
                  <span className="choice-letter">{option.id}</span>
                  <span
                    style={{
                      fontSize: '0.92rem',
                      lineHeight: 1.45,
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {option.text}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {phase === 'feedback' && selectedChoice && (
          <section className="dialogue-panel" aria-label="Kết quả lựa chọn">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 10,
                marginBottom: 10,
              }}
            >
              <div
                className="pill-badge"
                style={{
                  backgroundColor: selectedChoice.isOptimal
                    ? 'var(--status-safe-bg)'
                    : selectedChoice.points >= 3
                      ? 'var(--status-warn-bg)'
                      : 'var(--status-danger-bg)',
                  color: selectedChoice.isOptimal
                    ? 'var(--status-safe)'
                    : selectedChoice.points >= 3
                      ? 'var(--status-warn)'
                      : 'var(--status-danger)',
                }}
              >
                {selectedChoice.isOptimal ? (
                  <CheckCircle2 size={16} />
                ) : (
                  <AlertTriangle size={16} />
                )}
                <span>
                  {selectedChoice.isOptimal
                    ? 'Lựa chọn an toàn tối ưu!'
                    : 'Phương án này còn tiềm ẩn rủi ro'}
                </span>
              </div>

              <span className="pill-badge" style={{ backgroundColor: 'var(--bg-surface)' }}>
                Điểm phương án {selectedChoice.id}: +{selectedChoice.points}đ
                {typeof firstPointsRecorded === 'number' &&
                  firstPointsRecorded !== selectedChoice.points && (
                    <span style={{ color: 'var(--text-muted)', marginLeft: 4 }}>
                      (Lần đầu: +{firstPointsRecorded}đ)
                    </span>
                  )}
              </span>
            </div>

            <div
              className="surface-soft"
              style={{
                padding: '12px 14px',
                marginBottom: 14,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: 4 }}>
                Bạn đã chọn ({selectedChoice.id}): {selectedChoice.text}
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.95rem',
                  lineHeight: 1.55,
                  color: 'var(--text-secondary)',
                }}
              >
                <strong>Kết quả:</strong> {selectedChoice.outcome}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {selectedChoice.isOptimal ? (
                <button
                  type="button"
                  className="btn-ink btn-safe"
                  onClick={handleGoResolution}
                >
                  <span>Xem diễn biến xử lý an toàn & Thẻ kiến thức</span>
                  <ArrowRight size={17} />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn-ink btn-primary"
                    onClick={() => {
                      soundEngine.playTap();
                      setPhase('choice');
                    }}
                  >
                    <RotateCcw size={16} />
                    <span>Thử chọn cách xử lý an toàn hơn</span>
                  </button>
                  <button
                    type="button"
                    className="btn-ink btn-secondary"
                    onClick={handleGoResolution}
                  >
                    <span>Xem luôn đáp án đúng & Kiến thức</span>
                  </button>
                </>
              )}
            </div>
          </section>
        )}

        {phase === 'resolution' && (
          <section
            className="dialogue-panel resolution-panel"
            aria-label="Cách xử lý an toàn và thẻ kiến thức"
          >
            <div style={{ marginBottom: 10 }}>
              <span
                className="pill-badge"
                style={{
                  backgroundColor: 'var(--status-safe-bg)',
                  color: 'var(--status-safe)',
                }}
              >
                <Sparkles size={15} />
                <span>Hướng xử lý an toàn</span>
              </span>
            </div>

            <p style={{ margin: '0 0 10px', fontSize: '0.94rem', fontWeight: 600 }}>
              {scenario.resolutionIntro}
            </p>

            <div style={{ display: 'grid', gap: 8, marginBottom: 14 }}>
              {scenario.resolutionDialogue.map((line, idx) => (
                <div
                  key={`${line.speaker}-${idx}`}
                  className="surface-soft"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    padding: '9px 12px',
                    boxShadow: 'none',
                  }}
                >
                  <CharacterAvatar avatarId={line.avatarId} sprite={line.sprite} size={42} />
                  <div style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
                    <strong style={{ color: 'var(--text-primary)' }}>
                      {line.speaker}
                      {line.emotionLabel ? ` (${line.emotionLabel})` : ''}:{' '}
                    </strong>
                    <span style={{ color: 'var(--text-secondary)' }}>{line.text}</span>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                padding: '14px 16px',
                borderRadius: 14,
                border: '1.5px solid rgba(35, 107, 77, 0.45)',
                backgroundColor: 'var(--status-safe-bg)',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 6,
                  marginBottom: 6,
                }}
              >
                <strong
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    color: 'var(--status-safe)',
                    fontSize: '0.98rem',
                  }}
                >
                  <Shield size={16} />
                  <span>{scenario.knowledgeCard.heading}</span>
                </strong>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  {scenario.knowledgeCard.sdgTag}
                </span>
              </div>
              <p
                style={{
                  margin: '0 0 8px',
                  fontSize: '0.91rem',
                  lineHeight: 1.55,
                  color: 'var(--text-primary)',
                }}
              >
                {scenario.knowledgeCard.message}
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  fontSize: '0.86rem',
                  color: 'var(--text-secondary)',
                  display: 'grid',
                  gap: 3,
                }}
              >
                {scenario.knowledgeCard.keyTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: isLastScenarioOfDay ? 'space-between' : 'flex-end',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
              }}
            >
              {isLastScenarioOfDay && (
                <button
                  type="button"
                  className="btn-ink btn-secondary"
                  onClick={onBackToJourney}
                >
                  <Calendar size={16} />
                  <span>Chọn ngày khác (Đã xong Ngày {scenario.day})</span>
                </button>
              )}

              <button
                type="button"
                className="btn-ink btn-primary"
                onClick={allScenariosCompleted ? onFinishGame : handleNextScenario}
              >
                <span>
                  {allScenariosCompleted || scenarioIndex + 1 >= SCENARIOS.length
                    ? 'Xem Tổng kết Hành trình 7 Ngày'
                    : `Sang Tình huống ${scenario.number + 1}`}
                </span>
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
