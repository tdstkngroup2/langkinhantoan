import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it, beforeEach } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import {
  MAX_RAW_SCORE,
  TOTAL_SCENARIOS,
  calculateConvertedScore,
  calculateRawScore,
  getRankForScore,
  RANK_TIERS,
} from '../src/utils/scoring';
import { DAYS, SCENARIOS } from '../src/data/scenarios';
import { HANDBOOK_SECTIONS, HOTLINE_111, GOLDEN_RULES } from '../src/data/handbook';
import { App } from '../src/App';

describe('Scoring & Rank System (FINAL PITCH 3 rules)', () => {
  it('defines max raw score as 140 across 14 scenarios over 7 days', () => {
    expect(TOTAL_SCENARIOS).toBe(14);
    expect(MAX_RAW_SCORE).toBe(140);
    expect(SCENARIOS).toHaveLength(14);
    expect(DAYS).toHaveLength(7);
  });

  it('converts raw score out of 140 to 100-point scale accurately', () => {
    expect(calculateConvertedScore(140)).toBe(100);
    expect(calculateConvertedScore(0)).toBe(0);
    expect(calculateConvertedScore(70)).toBe(50);
    expect(calculateConvertedScore(126)).toBe(90);
    expect(calculateConvertedScore(112)).toBe(80);
  });

  it('calculates total raw score from first-attempt map only', () => {
    const attempts = {
      s1: 10,
      s2: 5,
      s4: 10,
      s10: 10,
      s14: 3,
    };
    expect(calculateRawScore(attempts)).toBe(38);
  });

  it('assigns exact rank tiers per document specification', () => {
    expect(RANK_TIERS).toHaveLength(4);
    expect(getRankForScore(100).title).toBe('Chuyên gia bảo vệ');
    expect(getRankForScore(90).title).toBe('Chuyên gia bảo vệ');
    expect(getRankForScore(89).title).toBe('Người chơi an toàn');
    expect(getRankForScore(80).title).toBe('Người chơi an toàn');
    expect(getRankForScore(79).title).toBe('Đang học cách tự bảo vệ');
    expect(getRankForScore(60).title).toBe('Đang học cách tự bảo vệ');
    expect(getRankForScore(59).title).toBe('Cần trang bị thêm kiến thức');
    expect(getRankForScore(0).title).toBe('Cần trang bị thêm kiến thức');
  });
});

describe('Scenario Data, Handbook & Asset Integrity (FINAL PITCH 3)', () => {
  it('ensures every scenario (1..14) has 4 choices, one +10 optimal choice, and existing images', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    expect(fs.existsSync(path.join(publicDir, 'assets/brand/logo.png'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'assets/characters/hero_cover.png'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'assets/characters/about_reading.png'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'assets/characters/handbook_open_book.png'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'Cam-Nang-An-Toan-Lang-Kinh-Nho.pdf'))).toBe(true);

    for (const scenario of SCENARIOS) {
      expect(scenario.choices).toHaveLength(4);
      const letters = scenario.choices.map((c) => c.id).sort();
      expect(letters).toEqual(['A', 'B', 'C', 'D']);

      const optimalChoices = scenario.choices.filter((c) => c.isOptimal);
      expect(optimalChoices).toHaveLength(1);
      expect(optimalChoices[0].points).toBe(10);

      expect(scenario.hotspots.length).toBeGreaterThanOrEqual(2);
      expect(scenario.dialogueLines.length).toBeGreaterThanOrEqual(1);
      expect(scenario.resolutionDialogue.length).toBeGreaterThanOrEqual(1);
      expect(scenario.knowledgeCard.message.length).toBeGreaterThan(20);

      const assetPath = path.join(publicDir, scenario.sceneImage);
      expect(fs.existsSync(assetPath)).toBe(true);

      if (scenario.dialogueScene) {
        expect(fs.existsSync(path.join(publicDir, scenario.dialogueScene))).toBe(true);
      }
      if (scenario.resolutionScene) {
        expect(fs.existsSync(path.join(publicDir, scenario.resolutionScene))).toBe(true);
      }

      const spriteIds = [
        scenario.introSprite,
        ...scenario.dialogueLines.map((l) => l.sprite),
        ...scenario.resolutionDialogue.map((l) => l.sprite),
      ].filter(Boolean);
      expect(spriteIds.length).toBeGreaterThanOrEqual(2);
      for (const sp of spriteIds) {
        const spPath = path.join(publicDir, 'assets/characters/sprites', `${sp}.png`);
        expect(fs.existsSync(spPath)).toBe(true);
      }
    }

    for (const day of DAYS) {
      expect(day.scenarioIds).toHaveLength(2);
      if (day.personaSprite) {
        const spPath = path.join(
          publicDir,
          'assets/characters/sprites',
          `${day.personaSprite}.png`
        );
        expect(fs.existsSync(spPath)).toBe(true);
      }
    }
  });

  it('maps every day scenarioId to s1..s14 in order and matches specific FINAL PITCH 3 details', () => {
    const dayScenarioIds = DAYS.flatMap((d) => d.scenarioIds);
    expect(dayScenarioIds).toEqual(SCENARIOS.map((s) => s.id));
    expect(dayScenarioIds).toEqual(Array.from({ length: 14 }, (_, i) => `s${i + 1}`));

    // New TH4 (rideshare detour) and TH10 (stranger repairman at door)
    const s4 = SCENARIOS[3];
    expect(s4.title).toMatch(/xe công nghệ/i);
    expect(s4.sceneImage).toBe('assets/scenes/bg_rideshare_night.png');

    const s10 = SCENARIOS[9];
    expect(s10.title).toMatch(/sửa chữa|giao hàng|ở nhà một mình/i);
    expect(s10.sceneImage).toBe('assets/scenes/bg_home_gate.png');

    // TH11 keeps exact doc wording ("cái N", "bác gái", "Bác trai")
    const s11 = SCENARIOS[10];
    expect(s11.introNarration).toMatch(/bác gái/);
    expect(s11.dialogueLines.some((l) => l.speaker.includes('Bác trai') && l.text.includes('cái N'))).toBe(true);

    // TH14 option D grants +3 points per FINAL PITCH 3
    const s14 = SCENARIOS[13];
    const s14ChoiceD = s14.choices.find((c) => c.id === 'D');
    expect(s14ChoiceD?.points).toBe(3);

    // Handbook structure from Cẩm nang Kiến thức
    expect(HANDBOOK_SECTIONS.length).toBeGreaterThanOrEqual(5);
    expect(HOTLINE_111.number).toBe('111');
    expect(GOLDEN_RULES).toHaveLength(10);
  });

  it('assigns concrete character names instead of generic player or numbered peer placeholders', () => {
    const forbiddenSpeakers = new Set([
      'Người chơi',
      'Người chơi (Suy nghĩ)',
      'Nhân vật (Suy nghĩ)',
      'Bạn nam 1',
      'Bạn nam 2',
      'Bạn nữ 1',
      'Người bạn',
    ]);

    for (const scenario of SCENARIOS) {
      const allLines = [...scenario.dialogueLines, ...scenario.resolutionDialogue];
      expect(allLines.length).toBeGreaterThan(0);
      for (const line of allLines) {
        expect(forbiddenSpeakers.has(line.speaker)).toBe(false);
      }
    }
  });
});

describe('4-Page Website Spec v2.0 & Gameplay Flow (Integration)', () => {
  beforeEach(() => {
    cleanup();
    window.localStorage.clear();
    window.location.hash = '';
    window.scrollTo = () => {};
  });

  it('renders all 4 sections on a single scroll-down homepage with shared header/footer and spec links', () => {
    render(<App />);

    // All 6 sections exist simultaneously in scroll-down flow
    expect(document.getElementById('trang-chu')).toBeInTheDocument();
    expect(document.getElementById('ve-du-an')).toBeInTheDocument();
    expect(document.getElementById('hanh-trinh-7-ngay')).toBeInTheDocument();
    expect(document.getElementById('cam-nang')).toBeInTheDocument();
    expect(document.getElementById('danh-gia')).toBeInTheDocument();
    expect(document.getElementById('dang-ky')).toBeInTheDocument();

    // Section 1: Trang chủ
    expect(
      screen.getByRole('heading', { name: /Lăng Kính An Toàn:\s*7 Ngày Trong Thân Phận Mới/i })
    ).toBeInTheDocument();
    expect(screen.getByText('07 ngày')).toBeInTheDocument();
    expect(screen.getByText('14 tình huống')).toBeInTheDocument();
    expect(screen.getByText('~20 phút trải nghiệm')).toBeInTheDocument();
    expect(
      screen.getByText(/Sản phẩm cuối kỳ môn Tư duy Đổi mới Sáng tạo – ULIS \| Nhóm 2/i)
    ).toBeInTheDocument();

    // Footer includes project info, contact, emergency hotline 111, and interactive terms/privacy dialogs
    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent(/tdstkngroup2@gmail\.com/i);
    expect(footer).toHaveTextContent(/111/);
    const termsBtn = screen.getByRole('button', { name: /Điều khoản sử dụng/i });
    const privacyBtn = screen.getByRole('button', { name: /Chính sách bảo mật/i });
    expect(termsBtn).toBeInTheDocument();
    expect(privacyBtn).toBeInTheDocument();

    fireEvent.click(termsBtn);
    expect(screen.getByRole('dialog', { name: /Điều khoản sử dụng/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Đóng thông tin pháp lý/i }));
    expect(screen.queryByRole('dialog', { name: /Điều khoản sử dụng/i })).not.toBeInTheDocument();

    fireEvent.click(privacyBtn);
    expect(screen.getByRole('dialog', { name: /Chính sách bảo mật/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Đóng thông tin pháp lý/i }));
    expect(screen.queryByRole('dialog', { name: /Chính sách bảo mật/i })).not.toBeInTheDocument();

    // Header nav anchor links + active state switching
    const homeNav = screen.getByRole('navigation', { name: /Điều hướng chính/i });
    expect(homeNav.querySelector('[aria-current="page"]')?.textContent).toBe('Trang chủ');

    fireEvent.click(homeNav.querySelector('a[href="#ve-du-an"]')!);
    expect(homeNav.querySelector('[aria-current="page"]')?.textContent).toBe('Về dự án');

    // Section 2: Về dự án
    expect(screen.getByRole('heading', { name: /Về dự án/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Nhận diện tình huống/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Hiểu về ranh giới/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Chủ động tìm kiếm hỗ trợ/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Một dự án – Hai cách tiếp cận/i })).toBeInTheDocument();
    expect(screen.queryByText(/body\s*shaming/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Game online/i)).not.toBeInTheDocument();

    // Section 3: Hành trình 7 ngày
    expect(screen.getByRole('heading', { name: /Khám phá hành trình 7 ngày/i })).toBeInTheDocument();
    expect(screen.getByText(/Mỗi ngày là một góc nhìn mới/i)).toBeInTheDocument();
    for (let d = 1; d <= 7; d++) {
      expect(screen.getByText(`Ngày ${d}`)).toBeInTheDocument();
    }
    for (const day of DAYS) {
      const words = day.shortTitle.trim().split(/\s+/);
      expect(words.length).toBeGreaterThanOrEqual(3);
      expect(words.length).toBeLessThanOrEqual(5);
      expect(screen.getByText(day.shortTitle)).toBeInTheDocument();
    }
    expect(screen.getByText(/Quan sát tình huống/i)).toBeInTheDocument();

    // Section 4: Cẩm nang
    expect(screen.getByRole('heading', { name: /Cẩm nang an toàn/i, level: 2 })).toBeInTheDocument();
    expect(screen.getByText(/Kiến thức nhỏ – Hành trang cần thiết/i)).toBeInTheDocument();
    expect(screen.getByText(/Danh mục nội dung/i)).toBeInTheDocument();

    const openPdfBtn = screen.getByRole('button', { name: /Mở cẩm nang/i });
    expect(openPdfBtn).toBeInTheDocument();
  });

  it('opens the built-in PDF viewer inline when clicking Mở cẩm nang and exposes reader controls', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Tìm hiểu cẩm nang/i }));
    fireEvent.click(screen.getByRole('button', { name: /Mở cẩm nang/i }));

    const pdfDialog = screen.getByRole('dialog', { name: /Trình xem Cẩm nang/i });
    expect(pdfDialog).toBeInTheDocument();

    // Controls: always continuous vertical scroll (no view-mode toggle), zoom, download/close
    expect(
      screen.queryByRole('button', { name: /Xem cuộn dọc|Xem từng trang/i })
    ).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Thu nhỏ/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Phóng to/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Vừa khung/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Tải xuống/i })).toHaveAttribute(
      'href',
      expect.stringContaining('Cam-Nang-An-Toan-Lang-Kinh-Nho.pdf')
    );

    fireEvent.click(screen.getByRole('button', { name: /Đóng trình xem Cẩm nang/i }));
    expect(screen.queryByRole('dialog', { name: /Trình xem Cẩm nang/i })).not.toBeInTheDocument();

    // Clicking any item in "Danh mục nội dung" opens the built-in viewer (not the old 12-page modal)
    fireEvent.click(screen.getByRole('button', { name: /Hiểu về ranh giới cá nhân/i }));
    expect(screen.getByRole('dialog', { name: /Trình xem Cẩm nang/i })).toBeInTheDocument();
    expect(screen.queryByText(/Cuốn Sách Cẩm Nang Lăng Kính An Toàn/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Đóng trình xem Cẩm nang/i }));
  });

  it('launches playable 14-scenario game from Journey page, opens Notebook with Hotline 111, and enforces no-skip flow', () => {
    render(<App />);

    // From Trang chủ -> Khám phá hành trình -> Bắt đầu Ngày 1
    fireEvent.click(screen.getByRole('button', { name: /Khám phá hành trình/i }));
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu Ngày 1/i }));

    // Inside GameStage Day 1 Intro: open Sổ tay and verify 2-tab Cẩm nang Kiến thức + Tổng đài 111
    fireEvent.click(screen.getByRole('button', { name: /Mở Sổ tay Kiến thức/i }));
    expect(screen.getByRole('tab', { name: /Thẻ Tình Huống/i })).toBeInTheDocument();
    const handbookTab = screen.getByRole('tab', { name: /Cẩm Nang & Tổng Đài 111/i });
    expect(handbookTab).toBeInTheDocument();
    fireEvent.click(handbookTab);
    expect(screen.getByText(/Tổng đài Quốc gia Bảo vệ Trẻ em 111/i)).toBeInTheDocument();
    expect(screen.getByText(/Luật Trẻ em năm 2016/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Đóng sổ tay/i }));

    // Day 1 Intro -> Explore
    expect(screen.getByText(/Ngày 1: Lớp học/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Quan sát bối cảnh xung quanh/i }));

    // Explore hotspots via sequential Next button: cannot enter situation until ALL viewpoints are viewed
    expect(screen.queryByRole('button', { name: /Bước vào tình huống/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Tiếp theo: Xem góc nhìn 1/i }));
    expect(screen.getByText(/Đã quan sát: 1\/2 điểm/i)).toBeInTheDocument();
    expect(screen.getByText(/Đang quan sát: Bàn học & Ba lô/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Bước vào tình huống/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Tiếp theo: Xem góc nhìn 2/i }));
    expect(screen.getByText(/Đã quan sát: 2\/2 điểm/i)).toBeInTheDocument();
    expect(screen.getByText(/Đang quan sát: Bảng lớp & Bục giảng/i)).toBeInTheDocument();

    const enterBtn = screen.getByRole('button', { name: /Bước vào tình huống/i });
    expect(enterBtn).not.toBeDisabled();
    fireEvent.click(enterBtn);

    // Dialogue: skip button must NOT exist; step through all lines cleanly
    expect(screen.queryByRole('button', { name: /Tới phần lựa chọn/i })).not.toBeInTheDocument();
    const s1Lines = SCENARIOS[0].dialogueLines.length;
    for (let i = 0; i < s1Lines; i++) {
      fireEvent.click(screen.getByRole('button', { name: /Tiếp tục/i }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Đưa ra lựa chọn/i }));

    // Pick suboptimal choice D (0 pts) first, then verify first-attempt lock on retry
    fireEvent.click(screen.getByRole('button', { name: /Cười hùa theo/i }));
    expect(screen.getByText(/Điểm phương án D: \+0đ/i)).toBeInTheDocument();

    // Retry and pick B (+10) per FINAL PITCH 3 wording
    fireEvent.click(screen.getByRole('button', { name: /Thử chọn cách xử lý an toàn hơn/i }));
    fireEvent.click(screen.getByRole('button', { name: /Giả vờ không quan tâm và báo lại thầy cô/i }));
    expect(screen.getByText(/Lựa chọn an toàn tối ưu!/i)).toBeInTheDocument();
    expect(screen.getByText(/\(Lần đầu: \+0đ\)/i)).toBeInTheDocument();

    // Proceed to Resolution & Knowledge Card
    fireEvent.click(screen.getByRole('button', { name: /Xem diễn biến xử lý an toàn/i }));
    expect(screen.getByText(/Bảo vệ bản thân trước/i)).toBeInTheDocument();
  });

  it('opens the animated children storybook Cẩm Nang An Toàn inline from Handbook page and flips pages', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Tìm hiểu cẩm nang/i }));
    const handbookBtn = screen.getByRole('button', { name: /Đọc bản tương tác 12 trang/i });
    expect(handbookBtn).toBeInTheDocument();
    fireEvent.click(handbookBtn);

    // Cover / Page 1 of 12
    expect(screen.getByText(/Cuốn Sách Cẩm Nang Lăng Kính An Toàn/i)).toBeInTheDocument();
    expect(screen.getByText(/Trang 1 \/ 12/i)).toBeInTheDocument();

    // Flip forward to Page 2 & onward cleanly
    const nextBtn = screen.getByRole('button', { name: /Trang sau/i });
    fireEvent.click(nextBtn);
    expect(screen.getByText(/Trang 2 \/ 12/i)).toBeInTheDocument();

    // Jump via bookmark tab to Page 11 (Hotline 111) & Page 12 (10 Golden Rules)
    fireEvent.click(screen.getByRole('button', { name: /11\./i }));
    expect(screen.getByText(/Trang 11 \/ 12/i)).toBeInTheDocument();
    expect(screen.getByText(/Tổng đài Quốc gia Bảo vệ Trẻ em 111/i)).toBeInTheDocument();

    fireEvent.click(nextBtn);
    expect(screen.getByText(/Trang 12 \/ 12/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /10 Nguyên Tắc Vàng Tự Bảo Vệ Bản Thân/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Đóng sách cẩm nang/i }));
    expect(screen.queryByText(/Cuốn Sách Cẩm Nang Lăng Kính An Toàn/i)).not.toBeInTheDocument();
  });

  it('renders unified 12-page book view without any print or download controls', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Tìm hiểu cẩm nang/i }));
    fireEvent.click(screen.getByRole('button', { name: /Đọc bản tương tác 12 trang/i }));

    // Ensure print and download actions are strictly absent
    expect(screen.queryByRole('button', { name: /In \/ Xuất PDF/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Tải E-Book/i })).not.toBeInTheDocument();

    // Toggle full 12-page book reading overview
    fireEvent.click(screen.getByRole('button', { name: /Xem toàn bộ 12 trang/i }));
    expect(screen.getByText(/Trang 1 \/ 12/i)).toBeInTheDocument();
    expect(screen.getByText(/Trang 12 \/ 12/i)).toBeInTheDocument();
  });

  it('allows selecting any individual day to play and shows a done tick tag once that day is completed', () => {
    render(<App />);

    // Pick Day 3 directly from the 7-day strip
    const day3Btn = screen.getByRole('button', { name: /Ngày 3/i });
    expect(day3Btn).toBeInTheDocument();
    expect(day3Btn).not.toHaveTextContent(/Đã xong/i);
    fireEvent.click(day3Btn);

    // Lands directly on Day 3 intro (Scenario 5 of 14)
    expect(screen.getByText(/Ngày 3\/7 • Tình huống 5\/14/i)).toBeInTheDocument();
    expect(screen.getByText(/Ngày 3: Góc khuất nơi công cộng & phòng thử đồ/i)).toBeInTheDocument();

    // Helper to complete current scenario from current phase through resolution
    const completeCurrentScenario = (optimalChoicePattern: RegExp) => {
      const startExplore = screen.queryByRole('button', { name: /Quan sát bối cảnh xung quanh/i });
      if (startExplore) {
        fireEvent.click(startExplore);
      }

      // Inspect all hotspots sequentially
      for (let step = 1; step <= 4; step++) {
        const nextSpot = screen.queryByRole('button', {
          name: new RegExp(`Tiếp theo: Xem góc nhìn ${step}`, 'i'),
        });
        if (!nextSpot) break;
        fireEvent.click(nextSpot);
      }

      fireEvent.click(screen.getByRole('button', { name: /Bước vào tình huống/i }));

      // Step through narration + all dialogue lines
      while (screen.queryByRole('button', { name: /Tiếp tục/i })) {
        fireEvent.click(screen.getByRole('button', { name: /Tiếp tục/i }));
      }
      fireEvent.click(screen.getByRole('button', { name: /Đưa ra lựa chọn/i }));

      // Pick optimal choice -> resolution
      fireEvent.click(screen.getByRole('button', { name: optimalChoicePattern }));
      fireEvent.click(screen.getByRole('button', { name: /Xem diễn biến xử lý an toàn/i }));
    };

    // Complete Scenario 5 -> advance to Scenario 6 -> complete Scenario 6
    completeCurrentScenario(/hô to thu hút sự chú ý/i);
    fireEvent.click(screen.getByRole('button', { name: /Sang Tình huống 6/i }));
    completeCurrentScenario(/Ghi lại đầy đủ bằng chứng/i);

    // Return to day selection from end of Day 3
    fireEvent.click(screen.getByRole('button', { name: /Chọn ngày khác \(Đã xong Ngày 3\)/i }));

    // Day 3 card now shows the "Đã xong" tick tag, while Day 1 does not
    const updatedDay3Btn = screen.getByRole('button', { name: /^Ngày 3:/i });
    const day1Btn = screen.getByRole('button', { name: /^Ngày 1:/i });
    expect(updatedDay3Btn).toHaveTextContent(/Đã xong/i);
    expect(day1Btn).not.toHaveTextContent(/Đã xong/i);
  });

  it('displays community feedback reviews and allows submitting a new review', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Đánh giá từ người trải nghiệm/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Minh Châu/i)).toBeInTheDocument();
    expect(screen.getByText(/Cô Thanh Hương/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Tên của bạn/i), {
      target: { value: 'Ngọc Lan' },
    });
    fireEvent.change(screen.getByLabelText(/Nội dung đánh giá/i), {
      target: { value: 'Trò chơi rất trực quan, mình thích phần cẩm nang đọc ngay trên web.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Gửi đánh giá/i }));

    expect(screen.getByText('Ngọc Lan')).toBeInTheDocument();
    expect(
      screen.getByText(/Trò chơi rất trực quan, mình thích phần cẩm nang đọc ngay trên web\./i)
    ).toBeInTheDocument();
  });

  it('allows registering for project activities with validation and confirmation ticket', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Đăng ký tham gia hoạt động/i })
    ).toBeInTheDocument();

    // Trigger validation error when submitting empty form
    fireEvent.click(screen.getByRole('button', { name: /Gửi đăng ký tham gia/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Vui lòng nhập họ và tên/i);

    // Fill valid registration data
    fireEvent.change(screen.getByLabelText(/Họ và tên/i), {
      target: { value: 'Trần Minh Khôi' },
    });
    fireEvent.change(screen.getByLabelText(/Hộp thư điện tử/i), {
      target: { value: 'minhkhoi@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Số điện thoại/i), {
      target: { value: '0912345678' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Gửi đăng ký tham gia/i }));

    expect(screen.getByText(/Đăng ký tham gia thành công/i)).toBeInTheDocument();
    expect(screen.getByText(/Trần Minh Khôi/i)).toBeInTheDocument();
  });
});
