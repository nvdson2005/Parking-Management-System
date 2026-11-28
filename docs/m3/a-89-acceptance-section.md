# A-89 Kết quả nghiệm thu (mục của A-92, sản phẩm P14)

| Trường | Nội dung |
|---|---|
| Người viết | Nguyễn Phạm Mạnh Dũng (RES-03). Kết quả từng phần do RES-02 (A-87), RES-04 (A-49, A-70, D-04), RES-05 (A-67, A-68, A-31, A-88) và RES-01 (A-61, A-87 chạy kỹ thuật, quyết định cổng) cung cấp |
| Cập nhật | 28/11/2026 |
| Trạng thái | **Đủ kết quả nội bộ.** Gồm A-87 (26-27/11), A-88 demo nội bộ (26/11) và quyết định cổng ngày 28/11 (`docs/m3-m4-closeout-decisions.md`). **Chưa có xác nhận của khách hàng** (CP-08) |
| Hình thức nghiệm thu | **Nội bộ.** A-88 dự kiến là buổi demo cho khách hàng. Khách hàng không tham dự được, nên RES-05 chạy demo nội bộ ngày 26/11 (`docs/final/res05/objectives-o1-o2.md`). Mục này ghi kết quả nghiệm thu nội bộ theo bộ kịch bản AT |
| Nguồn số liệu | `docs/m3/a-68-cp05-test.md` (CP-05), `a-67-integration-check.md`, `a-31-auth-test.md`, `quality-evidence-A-61.md`, `quality-evidence-A-49.md`, `docs/final/res04/a49-retest.md`, `docs/final/res04/d04-retest.md`, `docs/m3/A-77/`, `docs/m3/evidence/a87-res01-technical-2026-11-24.md`, `docs/final/res02/a87-dry-run.md`, `docs/final/res02/checkpoint-log.md`, `docs/m3-m4-closeout-decisions.md` |

## 1. Các lần nghiệm thu

| Lần | Ngày | Người làm | Phiên bản | Hình thức | Kết quả |
|---|---|---|---|---|---|
| A-67 tích hợp bộ mô phỏng | 20/11, 23/11 | RES-01 (HTTP), RES-05 (giao diện) | `5182b97`, `4c8fde2` | Kịch bản SC-01..SC-07 qua API và giao diện | Đạt: 25 kiểm tra HTTP, 120 sự kiện, 0 bị từ chối |
| A-68 kiểm thử vào/ra (CP-05) | 24/11; điều kiện C1-C6 xử lý 25/11 | RES-05 làm; RES-02 quyết định cổng | `8472986`; đếm tay trên `0be7ccf` (bản build production) | 100 lượt trên bộ mô phỏng, T05-T13 | Đạt có điều kiện C1-C6 (RES-02, 24/11). **Đạt ngày 28/11** theo quyết định của RES-01: chấp nhận C1, C4 mà không cần RES-02 xác minh độc lập; C2 (gửi video, Q23) được miễn |
| A-31 xác thực, phân quyền | 24/11 | RES-05 | `36b1c91`; bộ test chạy lại trên `4f2089f` | Ma trận 3 vai trò × 5 nhóm chức năng | Đạt |
| A-87 chạy kỹ thuật | 24/11 | RES-01 | `main` `26a623c` (sau PR #21), bản build production, CSDL mới | 100 lượt, 200 sự kiện; Chrome ở 360, 768, 1920 px | Đạt các ngưỡng (mục 3); chưa kiểm Edge, Firefox |
| A-49 retest sau CR-03 | 24-26/11 | RES-04 | PR #24 | Kịch bản 100 lượt, đo thời gian | Đạt (A-49 Verified) |
| A-87 chạy thử (CP-07) | 26/11 (AT-01..AT-07, AT-100); 27/11 (AT-EX01..AT-EX05) | RES-02 | `ac57507c`; AT-EX chạy trên bản đã sửa D-04 | Toàn bộ 13 kịch bản | **13/13 Đạt**; 382/382 test, 25/25 kiểm tra HTTP. Đạt có điều kiện, còn 9 khoảng trống bằng chứng |
| A-88 demo nội bộ | 26/11 | RES-05; không có khách hàng | `2c5a587`, bản build production, CSDL mới | Kịch bản demo F5-02, đoạn AT-100 | 100 lượt vào, 69 lượt ra, 0 bị từ chối; 100/100 lượt đủ bản ghi (`docs/final/res05/evidence/f5-03/a-check.txt`) |
| Bằng chứng bổ sung cho CP-07 (B1-B9) và chạy lại P13 trên trình duyệt | 28/11 | Codex chạy theo yêu cầu của RES-01; RES-01 chấp nhận | `21ac6ea` (mã chạy giống `f9f9b71`), bản build production, CSDL riêng | Playwright, Chrome; đủ 14 bước của P13 | Đạt; 400/400 test, lint, build. **CP-07 Đạt ngày 28/11** (miễn bước kiểm lại của RES-04) |

## 2. Kết quả theo kịch bản nghiệm thu

| AT | Nội dung | Mục tiêu | Kết quả đến 26/11 | Bằng chứng | Kết quả cuối (A-87 và bằng chứng 28/11) |
|---|---|---|---|---|---|
| AT-100 | Kịch bản 100 lượt | O1, O2 | **Đạt.** 100 lượt vào, 69 lượt ra, 0 bị từ chối. Chỗ trống A 143, B 138, C 18 khớp số đếm tay (7 / 12 / 12 xe đang gửi) và CSDL | A-68 T05, T11, ISS-06; A-87 chạy kỹ thuật | **Đạt.** A-88 ngày 26/11: 100/69/0. Ngày 28/11: 100 lượt trong 570 ms (B6) |
| AT-01 | Xe máy: đặt chỗ, vào bằng QR, ra, thanh toán | O1, O2 | **Đạt một phần.** Vào bằng QR và ra được kiểm ở hai lượt khác nhau | A-68 T13, T08; A-79 | **Đạt** (A-87). Ngày 28/11 có thêm QR vào và QR ra trên cùng một lượt (B1) |
| AT-02 | Ô tô khách vãng lai theo biển số | O2 | **Đạt** | A-68, A-87 chạy kỹ thuật | **Đạt.** Ô tô vào 18 ms, xác nhận ra 7 ms, thu 10.000 ₫ (B6) |
| AT-03 | Quản lý bãi, khu vực, sức chứa, bảng giá | O5 | **Đạt.** Staff nhận 403 ở cả 7 yêu cầu quản lý bãi; giờ hoạt động (Q37) chỉ để hiển thị | A-61 (`0faa6cb`); test Q37 | **Đạt.** Mở lại bãi và đổi giá được áp dụng khi xe ra (B2) |
| AT-04 | RBAC, che biển số, nhật ký truy cập | O5 | **Đạt** | A-31, T12; test Q46, FR-44 | **Đạt.** Staff thấy `***-**001` ở lượt đã đóng (B3); nhật ký ghi lần xóa tự động |
| AT-05 | Đặt chỗ: hủy, không đến, đến sớm, khác khu; 1 đặt chỗ mỗi tài khoản | O3 | **Đạt ở mức test tự động.** Chưa chạy thủ công đủ các bước | Test Q31, KB-11, KB-20, KB-21; A-70 | **Đạt.** Hủy thủ công và không đến (hẹn giờ có kiểm soát) đều cập nhật chỗ trống ngay (B4); giới hạn 1 đặt chỗ trả 409 |
| AT-06 | Thanh toán mô phỏng, 6 tổ hợp phí | O4 | **Đạt một phần.** Test trên `main` kiểm 4/6 tổ hợp; 6/6 ở `26677dc` (nhánh `test/A-76-payment`, chưa có PR) | `tests/fees.test.ts`, `26677dc` | **Đạt một phần.** Thu đúng phí xe máy 2.000 ₫ và ô tô 10.000 ₫; test trên `main` vẫn chỉ 4/6 |
| AT-07 | Báo cáo 4 chỉ số | O3 | **Đạt trên dữ liệu mẫu** | A-77 | **Đạt** (B5) |
| AT-EX01 | Khu đầy, từ chối xe vào | O4 | **Đạt** | A-67 SC-02, A-68 T06 | **Đạt.** Chạy lại 28/11 với cách dựng dữ liệu có ghi lại (B9) |
| AT-EX02 | Biển số không khớp, cần xác nhận thủ công | O4 | **Đạt một phần** do D-04 | A-68 T07 | **Đạt** trên bản đã sửa D-04 (PR #38; `docs/final/res04/d04-retest.md`) |
| AT-EX03 | Mất thẻ, tra theo biển số | O4 | **Đạt** | A-68 T08 | **Đạt.** Có đúng một `LOST_CARD` và một `MANUAL_CONFIRM` cho cùng lượt (B8) |
| AT-EX04 | Không cho mở lượt thứ hai cùng xe | O4 | **Đạt** | A-67 SC-05, A-68 T09 | **Đạt** |
| AT-EX05 | Bãi tạm ngưng: từ chối xe vào, vẫn cho ra | O4 | **Đạt** | A-68 T10 | **Đạt** (B7) |

## 3. Số đo so với mục tiêu

| Mục tiêu | Thước đo (P21, Q28) | Ngưỡng | Kết quả | Đạt |
|---|---|---|---|---|
| O1 | Chỗ trống khớp số đếm tay sau 100 lượt | 100% | 3/3 khu khớp (A-68 C1; RES-01 chấp nhận ngày 28/11, RES-02 không xác minh độc lập); 6/6 số chỗ trống khớp (A-87 chạy kỹ thuật) | Đạt |
| O2 | Lượt có bản ghi đầy đủ | 100% | `incomplete: 0` trên 100 lượt (A-68 T11, A-88 ngày 26/11) và 100/100 (A-87 chạy kỹ thuật) | Đạt |
| O2 | Thời gian ghi nhận mỗi lượt | ≤ 3 s | Chậm nhất 153 ms (A-49); 14-31 ms (A-68 C3); 18 ms và 7 ms (B6) | Đạt |
| O1 | Thời gian hiển thị chỗ trống | ≤ 5 s | Chậm nhất 155 ms (A-49) | Đạt |
| O3 | 4 chỉ số khớp số tính tay | Khớp | Khớp trên dữ liệu mẫu (A-77) | Đạt |
| O4 | Ngoại lệ xử lý đúng; phí đúng | 5/5; 6/6 | 5/5 ngoại lệ đạt. Phí: 4/6 tổ hợp có test trên `main`, 6/6 trên nhánh chưa merge | Ngoại lệ **Đạt**; phí **Đạt một phần** |
| O5 | P20 mục 4: 100% yêu cầu Must có ít nhất 1 test đạt; CP-07: 100% AT Must đạt | 100% | 13/13 AT đạt trong A-87, riêng AT-06 test tự động trên `main` mới phủ 4/6 tổ hợp phí; ma trận P24 đã merge (PR #37); CP-07 Đạt ngày 28/11 | Đạt theo ngưỡng của nhóm |
| O5 | SRS v2.1: đạt tiêu chí nghiệm thu của khách hàng | Khách hàng xác nhận | Không có: A-88 là buổi nội bộ; video CP-05 chưa gửi khách hàng (ISS-07, Q23) | **Chưa đạt** |

Các ngưỡng trên do nhóm đề xuất kèm Q28. Khách hàng không trả lời phần này (R-M3-06), nên "Đạt" ở đây là đạt theo ngưỡng của nhóm, chưa phải ngưỡng khách hàng đã chấp nhận.

## 4. Lỗi và vấn đề

| # | Mô tả | Mức | Người phụ trách | Trạng thái 28/11 |
|---|---|---|---|---|
| D-03 | Form vào của Staff hiện mã nội bộ thay cho tên | S2 | RES-04 | **Đã sửa** (PR #24) |
| D-04 | Màn hình ra ghi nhãn "Biển số quan sát" cho biển số lúc vào | S2 | RES-04 | **Đã sửa** (PR #38); retest 26-27/11 (`d04-retest.md`); RES-01 chấp nhận ngày 28/11 |
| D-05 | Chi tiết lượt gửi không hiện phương thức nhận diện và Staff lúc vào | S3 | RES-01 sửa | **Đã sửa** ngày 28/11 (`9066114`) |
| CP-05 | Điều kiện C1-C6 | — | RES-02, RES-01 | **Đạt** ngày 28/11. C1, C4 được chấp nhận mà không có xác minh độc lập của RES-02; C2 được miễn, Q23 chưa đáp ứng |
| AT-06 | Test đủ 6 tổ hợp phí chưa lên `main` | — | RES-04 | Mở; ghi là làm một phần trong A-110 |
| Trình duyệt | Mới kiểm Chrome; Q43 yêu cầu cả Edge và Firefox | — | RES-02 | **Mở** |

Đã xử lý trước đó: D-01 sửa (PR #26), D-02 đóng (A-28), D-06 sửa (PR #27). Các vấn đề đã biết lúc bàn giao nằm trong `a-112-closure-plan.md` mục 2.

## 5. Kết luận

**Nghiệm thu nội bộ: đạt.** Cả 13 kịch bản AT đều đạt trong A-87 (riêng AT-06 test tự động trên `main` mới phủ 4/6 tổ hợp phí), và các thước đo O1-O3 đạt ngưỡng nhóm đề xuất. O4 đạt về ngoại lệ, còn phí chỉ đạt một phần vì test trên `main` mới phủ 4/6 tổ hợp. CP-05 và CP-07 đạt ngày 28/11, nhưng là nhờ quyết định miễn trừ của RES-01, không phải nhờ xác minh độc lập. A-92 phải ghi đúng như vậy. Chưa kiểm Edge và Firefox.

**Nghiệm thu của khách hàng: chưa có.** A-88 là buổi demo nội bộ, và chưa có email nào gửi khách hàng (Q23). Vì vậy M-04 và O5 theo SRS ghi là chưa đạt. Đây là điểm khác so với Baseline V1.0, nơi M-04 cần "video demo và email xác nhận của khách hàng (Q23, Q11)". Nếu giảng viên xác nhận trước khi nộp hoặc tại buổi viva, thì ghi ngày và nội dung xác nhận vào đây.

## 6. Ghi chú

Biên bản ở mục 6 của `docs/final/res05/demo-script-and-viva.md` vẫn để trống. File đó thuộc RES-05 nên RES-03 không sửa. Kết quả A-88 ở mục 1 lấy từ `docs/final/res05/objectives-o1-o2.md` (F5-03).
