# PLAN — Lăng Kính An Toàn (7 Ngày Trong Thân Phận Mới)

## 1. Mục tiêu & Tài liệu gốc
- **Sản phẩm**: Web game giáo dục nhập vai góc nhìn thứ nhất, chạy tĩnh hoàn toàn (Static SPA) để host miễn phí trên **GitHub Pages**.
- **Tên đề xuất**: *Lăng Kính An Toàn — 7 Ngày Trong Thân Phận Mới* (bám sát `[TDSTKN - NHÓM 2] FINAL PITCH (3).docx`).
- **Đối tượng**: Học sinh THCS & THPT (~20 phút trải nghiệm).
- **Nội dung cốt lõi**: **7 ngày, 14 tình huống** (2 tình huống/ngày) về nhận diện và ứng phó với quấy rối, miệt thị ngoại hình (body shaming), xâm phạm quyền riêng tư và bắt nạt (học đường, đường phố/xe công nghệ, nơi công cộng, mạng xã hội, ở nhà một mình, gia đình, không gian kín).
- **Hệ thống điểm**:
  - Tính điểm ở **lần chọn đầu tiên** cho mỗi tình huống (+10, +5, +3, +2, hoặc 0 điểm An toàn; tối đa **140 điểm** cho 14 tình huống).
  - Quy đổi thang 100: `round((Tổng điểm đạt được / 140) * 100)`.
  - 4 mức xếp hạng: 90–100 (*Chuyên gia bảo vệ*), 80–89 (*Người chơi an toàn*), 60–79 (*Đang học cách tự bảo vệ*), Dưới 60 (*Cần trang bị thêm kiến thức*).
  - Nếu chọn phương án chưa tối ưu, hiển thị kết quả + cảnh báo rủi ro, cho phép **thử lại** để xem đoạn hội thoại xử lý đúng và mở khóa **Thẻ Kiến Thức An Toàn** (giữ nguyên điểm lần chọn đầu tiên).

## 2. Định hướng Nghệ thuật & UI/UX (`/uiuxweb`)
- **Art Direction**: Giữ vững đồng bộ phong cách *Pawtastic Diner* chibi cartoon (viền nâu đậm `#3B2820`, mắt chấm, má hồng pastel dịu, hoàn toàn không anime), tạo bổ sung 9 asset mới qua ChatGPT cho các tình huống mới/cập nhật:
  - **TH 4 (Mới — Tài xế xe công nghệ)**: `bg_rideshare_night.png`, `cg_s4_rideshare_detour.png`, `cg_s4_convenience_safe.png`, sprite `driver_suspicious.png`.
  - **TH 8 (Cập nhật — Bêu rếu hình ảnh trên mạng)**: `cg_s8_cyber_defame.png`, `cg_s8_evidence_mom.png`.
  - **TH 10 (Mới — Người lạ giả danh sửa chữa gõ cửa)**: `bg_home_gate.png`, `cg_s10_stranger_gate.png`, `cg_s10_locked_safe.png`, sprite `repairman_stranger.png`.
- **Nâng cấp Sổ Tay & Cẩm Nang Kiến Thức (`NotebookModal`)**:
  - Thiết kế 2 tab rõ ràng:
    1. **Thẻ Tình Huống (0/14)**: Theo dõi toàn bộ 14 thẻ bài học mở khóa theo tiến trình, kèm nhãn UNESCO SDGs cụ thể từng tình huống.
    2. **Cẩm Nang & Tổng Đài 111**: Chuyển thể đầy đủ 7 phần **Cẩm nang Kiến thức** trong `FINAL PITCH (3).docx` (Lời ngỏ, Nhận diện & Bảng so sánh Quấy rối vs Bắt nạt + 3 đặc điểm UNICEF + 5 dấu hiệu cảnh báo, Ranh giới cá nhân & Quyền nói KHÔNG + Sự đồng thuận + Điều 21 Luật Trẻ em 2016, Kỹ năng tự bảo vệ & An toàn mạng, Hỗ trợ đồng đẳng & Thẻ khẩn cấp Tổng đài **111** 24/24 miễn phí, 10 Nguyên tắc vàng, Tài liệu tham khảo).

## 3. Kiểm thử & Nghiệm thu
- **TDD**: Cập nhật unit/integration tests trong `tests/game.test.tsx` cho 14 tình huống (`140 -> 100`), kiểm tra toàn bộ file ảnh/sprite mới, và tab Cẩm nang/Tổng đài 111 trong Sổ tay.
- **Browser QA**: Dùng `browser` subagent kiểm thử Desktop (`1440x900`) & Mobile (`390x844`), xác nhận ảnh mới load HTTP `200`, không lỗi console, không vỡ layout, Sổ tay 2 tab hoạt động mượt mà.
