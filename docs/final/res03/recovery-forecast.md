# Dự báo phần việc còn lại và đề xuất lịch phục hồi (đầu vào F1-03; A-106)

| Trường | Nội dung |
|---|---|
| Người lập | Nguyễn Phạm Mạnh Dũng (RES-03) |
| Thời điểm | 28/11/2026, tối. `origin/main` `a77eb17` |
| Ai cần dùng | RES-01, để duyệt lịch phục hồi. Lịch này đang chờ theo `docs/final/res01/baseline-v2-approval.md`, `closeout-handoff.md` (F1-03) và báo cáo A-92 v1.4 (§3.7, §4.4) |
| Mục tiêu | Nộp LMS ngày 29/11 (M-05, CR-01) |
| Nhãn | Số giờ dưới đây là **ước tính của RES-03**. Mỗi người cần xác nhận lại phần của mình |

## 1. Vì sao không dùng dự báo của mô hình V2.0

Mô hình V2.0 kết thúc ở ngày 24,63 trên cửa sổ 15 ngày, vì nó dùng effort kế hoạch cho mọi hoạt động, kể cả những việc đã xong. Đến ngày 28/11, mọi sản phẩm phần mềm, A-87, A-88 (nội bộ), CP-05 và CP-07 đều đã xong (`docs/m3-m4-closeout-decisions.md`). Phần còn lại chỉ là hồ sơ và nộp bài, nên dự báo dưới đây tính lại từ khối lượng còn lại, không tính từ mô hình.

## 2. Việc còn lại

| # | Việc | Phụ thuộc | Người làm (hiện tại) | Ước tính (giờ) | Hạn đề xuất |
|---|---|---|---|---:|---|
| R1 | Chọn SHA nộp bài. Chỉ `21ac6ea` đã chạy đủ 400/400 test, lint và build. `9066114` (sửa D-05) và `a77eb17` (Wayfind) đều sau đó và chưa chạy lại đủ. Có hai cách: nộp `21ac6ea` (không có bản sửa D-05), hoặc chạy lại `npm test`, `lint`, `build` và AT-01/AT-02 trên SHA được chọn | — | RES-01 quyết định | 0,25 (chọn SHA cũ) hoặc 1,0 (kiểm lại) | 28/11 |
| R2 | Sửa A-92 theo các góp ý ngày 28/11: Wayfind, §3.2 số giờ ví dụ, §3.3, §3.4, §4.2 dùng F3-04 | R1, F3-04 | RES-01 | 2,0 | 29/11 sáng |
| R3 | Review A-92 bản cuối | R2 | RES-02 | 0,5 | 29/11 trưa |
| R4 | Merge PR của RES-03 (F3-04, actuals, A-89, A-112, A-114, dự báo này) | review | RES-01 | 0,25 | 28/11 |
| R5 | Workbook F3-05: cập nhật, hoặc bỏ khỏi hồ sơ nộp (đề bài không bắt buộc) | R4 | RES-03 nếu cập nhật | 1,0 hoặc 0 | 29/11 |
| R6 | Thành viên xác nhận reflection A-114 và bài học A-91 (bản viết tay) | — | Cả 5, mỗi người 0,25 | 1,25 | 29/11 |
| R7 | Gắn tag `baseline-v1.0` lên remote (B2) | — | RES-01 | 0,1 | 29/11 |
| R8 | Xuất PDF, duyệt bản cuối, kiểm gói nộp theo `submission-package.md` | R2, R3 | RES-01 | 0,75 | 29/11 chiều |
| R9 | Nộp LMS và ghi biên nhận (A-116) | R8 | RES-01 (theo F5-06) | 0,5 | 29/11 |
| R10 | Chuẩn bị viva (A-115): mỗi người đọc phần mình phải giải thích | — | Cả 5, mỗi người 0,5 | 2,5 | trước buổi viva |
| — | CP-08 (xác nhận của giảng viên) | bên ngoài | — | 0 | Không chặn việc nộp; ghi là chưa có |

**Tổng:** khoảng **8,1 giờ** (9,85 giờ nếu R1 kiểm lại và R5 cập nhật workbook). Chia theo người: RES-01 khoảng 4,6 đến 5,35 h; RES-02 khoảng 1,25 h; RES-03 khoảng 0,75 đến 1,75 h; RES-04 và RES-05 mỗi người khoảng 0,75 h.

## 3. So với năng lực còn lại

| Thành viên | Đã dùng ở W14 (ước tính) | Năng lực W14 | Còn lại | Việc còn lại | Kết luận |
|---|---:|---:|---:|---:|---|
| RES-01 | 11,5 (đến 26/11) cộng 27-28/11 chưa ghi | 12 | khoảng 0 | 4,6-5,35 | **Thiếu**: phụ thuộc cam kết làm 28-29/11 |
| RES-02 | 8 | 12 | 4 | 1,25 (2,25 theo đề xuất mục 4) | Đủ |
| RES-03 | 21,25 | 12 | âm 9,25 | 0,75-1,75 | Vượt, nhưng phần còn lại nhỏ |
| RES-04 | 8 | 12 | 4 | 0,75 (1,5 theo đề xuất mục 4) | Đủ |
| RES-05 | 13 | 12 | âm 1 | 0,75 | Vượt nhẹ |

Cả nhóm còn khoảng 8 giờ năng lực trên giấy (RES-02 và RES-04). Tổng việc còn lại xấp xỉ bằng con số này. Rủi ro nằm ở chỗ việc dồn vào **RES-01**: R2, R8, R9 nối tiếp nhau trên đường găng R1 → R2 → R3 → R8 → R9.

## 4. Đề xuất phục hồi (RES-01 quyết định)

1. **R1: giao RES-02 chạy lại test, lint, build và AT-01/AT-02** trên SHA định nộp, khoảng 1 h (RES-02 còn 4 h). Đề xuất chọn `9066114` (đã có bản sửa D-05, chưa có Wayfind). Chỉ nộp `21ac6ea` nếu không kịp chạy lại, và khi đó ghi D-05 là lỗi còn mở.
2. **Chuyển R8 (kiểm gói nộp) cho RES-04.** V2.0 cũng giao A-116 cho RES-04, và RES-04 còn 4 h. RES-01 chỉ duyệt PDF và bấm nộp (R9).
3. **R5 workbook:** đề xuất **bỏ workbook khỏi hồ sơ nộp**. Báo cáo đã có nhật ký tuần, kế hoạch và thực tế, rủi ro và chất lượng, đúng yêu cầu của đề bài. Một workbook cũ nộp kèm sẽ mâu thuẫn với báo cáo (R-M3-05). Nếu RES-01 muốn giữ workbook thì RES-03 cập nhật trong 1 h ngày 29/11.
4. **Mốc:** R2 xong 29/11 trước 11:00, R3 trước 14:00, R8 trước 17:00, R9 trước 20:00, để vẫn còn thời gian nếu LMS có sự cố.

Theo đề xuất này, phần của RES-01 còn khoảng 3,85 giờ (R1, R2, R4, R6, R7, R9, R10), nằm trong cam kết làm ngày 29/11. **Dự báo nộp: 29/11, đúng mục tiêu.** Dự báo này đúng với điều kiện RES-01 làm được khoảng 3,85 giờ ngày 29/11.

**Tổng theo đề xuất mục 4:** khoảng **9,1 giờ** (10,1 giờ nếu cập nhật workbook). RES-01 3,85; RES-02 2,25 (thêm 1 giờ chạy lại R1); RES-03 0,75 đến 1,75; RES-04 1,5 (nhận R8); RES-05 0,75. RES-02 và RES-04 vẫn nằm trong 4 giờ còn lại của mỗi người.

## 5. Cần RES-01 quyết định

| # | Quyết định | Đề xuất của RES-03 |
|---|---|---|
| D1 | SHA nộp bài (R1) | Giao RES-02 kiểm lại `9066114`; chỉ nộp `21ac6ea` nếu không kịp |
| D2 | Chuyển R8 cho RES-04 | Đồng ý |
| D3 | Workbook: cập nhật hay bỏ khỏi hồ sơ nộp | Bỏ |
| D4 | Duyệt lịch phục hồi này (F1-03), ghi ngày duyệt | — |
