import { RankTier, SavedProgress } from '../types/game';

export const TOTAL_SCENARIOS = 14;
export const MAX_POINTS_PER_SCENARIO = 10;
export const MAX_RAW_SCORE = TOTAL_SCENARIOS * MAX_POINTS_PER_SCENARIO; // 140

export const RANK_TIERS: RankTier[] = [
  {
    id: 'expert',
    title: 'Chuyên gia bảo vệ',
    minScore: 90,
    maxScore: 100,
    summary:
      'Bạn nắm rất vững các nguyên tắc nhận diện rủi ro, giữ bình tĩnh, thu thập bằng chứng và tìm kiếm sự hỗ trợ đúng lúc cho cả bản thân lẫn người xung quanh.',
    badgeColor: '#1F7258',
  },
  {
    id: 'safe',
    title: 'Người chơi an toàn',
    minScore: 80,
    maxScore: 89,
    summary:
      'Bạn có phản xạ tự bảo vệ tốt và biết cách đặt ranh giới an toàn. Hãy ôn lại một vài tình huống còn phân vân để ứng phó trọn vẹn hơn nữa.',
    badgeColor: '#2C5F84',
  },
  {
    id: 'learning',
    title: 'Đang học cách tự bảo vệ',
    minScore: 60,
    maxScore: 79,
    summary:
      'Bạn đã nhận ra nhiều dấu hiệu bất ổn nhưng đôi lúc vẫn còn e ngại hoặc chọn cách tự xử lý đơn độc. Đừng ngần ngại chia sẻ với thầy cô, gia đình và người đáng tin cậy.',
    badgeColor: '#A86407',
  },
  {
    id: 'needs_knowledge',
    title: 'Cần trang bị thêm kiến thức',
    minScore: 0,
    maxScore: 59,
    summary:
      'Hãy xem lại Sổ Tay An Toàn và thử trải nghiệm lại từng ngày. Luôn nhớ: bạn có quyền được tôn trọng và luôn xứng đáng được bảo vệ.',
    badgeColor: '#DC5846',
  },
];

export function calculateRawScore(firstAttemptPoints: Record<string, number>): number {
  return Object.values(firstAttemptPoints).reduce((sum, pts) => sum + pts, 0);
}

export function calculateConvertedScore(rawScore: number): number {
  const clamped = Math.max(0, Math.min(MAX_RAW_SCORE, rawScore));
  return Math.round((clamped / MAX_RAW_SCORE) * 100);
}

export function getRankForScore(convertedScore: number): RankTier {
  const found = RANK_TIERS.find(
    (tier) => convertedScore >= tier.minScore && convertedScore <= tier.maxScore
  );
  return found ?? RANK_TIERS[RANK_TIERS.length - 1];
}

const STORAGE_KEY = 'lang_kinh_an_toan_progress_v2';

export const DEFAULT_PROGRESS: SavedProgress = {
  firstAttemptPoints: {},
  firstAttemptChoices: {},
  unlockedKnowledgeIds: [],
  completedScenarioIds: [],
  currentScenarioIndex: 0,
  soundEnabled: true,
};

export function loadProgress(): SavedProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: SavedProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
