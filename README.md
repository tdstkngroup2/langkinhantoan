# Lăng Kính An Toàn — 7 Ngày Trong Thân Phận Mới

Web game giáo dục nhập vai góc nhìn thứ nhất dành cho học sinh THCS & THPT (Dự án Nhóm 2 — Tư duy Sáng tạo & Khởi nghiệp).

## Cấu trúc thư mục

```
Langkinhantoan/
├── .github/workflows/deploy.yml   # GitHub Actions tự động test, build và deploy GitHub Pages
├── public/
│   ├── assets/
│   │   ├── characters/
│   │   │   ├── hero_cover.png     # Ảnh bìa nhân vật
│   │   │   └── sprites/           # 21 sprite nhân vật & cảm xúc nền trong suốt (tạo qua ChatGPT)
│   │   ├── events/                # 14 tranh cảnh sự kiện chi tiết có nhân vật diễn trực tiếp (tạo qua ChatGPT)
│   │   └── scenes/                # 9 bối cảnh minh họa 2D cho giai đoạn khám phá góc nhìn thứ nhất (tạo qua ChatGPT)
│   └── favicon.svg
├── src/
│   ├── components/                # UI & màn hình chơi (TitleScreen, GameStage, NotebookModal, EndScreen, CharacterAvatar)
│   ├── data/scenarios.ts          # Nội dung 7 Ngày – 12 Tình huống, 4 lựa chọn & thẻ kiến thức
│   ├── styles/                    # 3-layer Design Tokens (tokens.css) & styles toàn cục (global.css)
│   ├── types/game.ts              # Định nghĩa TypeScript
│   ├── utils/                     # Tính điểm (scoring.ts), đường dẫn asset (assets.ts), âm thanh Web Audio (sound.ts)
│   ├── App.tsx
│   └── main.tsx
├── tài liệu/                      # Tài liệu gốc của Nhóm 2 (.docx)
├── tests/game.test.tsx            # Unit test & UI integration test (Vitest)
├── PLAN.md
├── TASK.md
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts                 # Cấu hình base: './' tương thích hoàn toàn với GitHub Pages
└── vitest.config.ts
```

## Chạy cục bộ (Local Development)

```bash
npm install
npm run dev
```

Chạy kiểm thử & build bản production:

```bash
npm test
npm run build
npm run preview
```

## Hướng dẫn Host miễn phí trên GitHub Pages

Dự án đã cấu hình sẵn `base: './'` trong `vite.config.ts` và workflow tự động tại `.github/workflows/deploy.yml`:

1. Tạo một repository mới trên GitHub và đẩy nhánh `main` lên:
   ```bash
   git remote add origin https://github.com/<ten-cua-ban>/<ten-repo>.git
   git branch -M main
   git push -u origin main
   ```
2. Trên GitHub, vào **Settings → Pages → Build and deployment**, chọn **Source: GitHub Actions**.
3. Workflow `Deploy Web Game to GitHub Pages` sẽ tự động chạy `npm test`, `npm run build` và xuất bản thư mục `dist/` miễn phí tại `https://<ten-cua-ban>.github.io/<ten-repo>/`.
