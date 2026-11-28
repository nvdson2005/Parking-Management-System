# F3-04 · So sánh kế hoạch và thực tế (A-90, A-92; M4 §4.2)

| Trường | Nội dung |
|---|---|
| Task | F3-04 trong `docs/m3-m4-final-work-division.md` |
| Người lập | Nguyễn Phạm Mạnh Dũng (RES-03) |
| Mục báo cáo | M4 §4.2: so sánh kế hoạch và thực tế về effort, thời gian, lịch, chi phí, phạm vi, chất lượng và rủi ro; các sai lệch ước lượng lớn và quyết định đã đưa ra |
| Trạng thái kiểm tra | `origin/main` tại `a77eb17`, ngày 28/11/2026 |
| Kế hoạch so sánh | **Baseline V1.0**: `docs/reports/m2-report/generated/` (tag `baseline-v1.0`). **Baseline V2.0**: `docs/reports/m2-report/generated-v2/` và `docs/m3/baseline-v2.0.md`. RES-01 duyệt V2.0 làm bản kiểm soát thay đổi ngày 27/11 (`docs/final/res01/baseline-v2-approval.md`) |
| Nguồn thực tế (chỉ đọc) | `docs/m3/actuals.md` (A-101, A-103), `docs/m3/a-90-planned-vs-actual.md`, giờ tự khai trong `docs/final/res0{2,4,5}/a114-reflection.md`, `docs/final/res01/weekly-log-final.md`, `docs/final/res02/checkpoint-log.md`, `docs/m3-m4-closeout-decisions.md`, `docs/final/res05/scope-status.md`, `docs/final/res03/risk-register-final.md` |
| Nhãn | **Mọi số giờ đều là ước tính, chưa đo.** Không thành viên nào ghi giờ hằng ngày (A-100, ISS-M3-05). Báo cáo và buổi bảo vệ phải dùng đúng nhãn này (R-M3-09) |

## 1. Hai mốc kế hoạch và số thực tế

V1.0 và V2.0 có phạm vi và cửa sổ thời gian khác nhau, nên không dùng số của bản này thay cho bản kia. So với V1.0 để đo **sai lệch so với cam kết ban đầu**. So với V2.0 để đo **sai lệch so với kế hoạch đã sửa sau CR-01 và CR-04**.

**Giờ thực tế theo thành viên, tính đến 28/11.** Số lấy từ `docs/m3/actuals.md` mục 4, bản cập nhật 28/11.

| Thành viên | W12 | W13 | W14 | Tổng | Nguồn |
|---|---:|---:|---:|---:|---|
| RES-01 | 8,0 | 10,0 | 11,5 (đến 26/11) | 29,5 | W12-W13: RES-01 tự ước tính. W14: RES-03 dựng lại từ commit |
| RES-02 | 8,0 | 8,0 | 8,0 | 24,0 | Tự khai (`res02/a114-reflection.md`) |
| RES-03 | 8,0 | 10,0 | 21,25 | 39,25 | W12: lấy theo năng lực. W13-W14: dựng lại từ bằng chứng, cộng phần tự khai 27/11 (1 h) và 28/11 (4 h) |
| RES-04 | 8,0 | 8,0 | 8,0 | 24,0 | Tự khai (`res04/a114-reflection.md`) |
| RES-05 | 7,5 | 8,0 | 13,0 | 28,5 | Tự khai (`res05/a114-reflection.md`) |
| **Nhóm** | **39,5** | **44,0** | **61,75** | **145,25** | Năng lực V2.0: 40 / 50 / 60 = 150 h |

**Phần chưa tính.** Bảng trên chưa có các phần sau:
- giờ của RES-01 từ 27/11 trở đi;
- 2 h RES-03 dự kiến làm ngày 29/11;
- phần việc còn lại đến lúc nộp. Ước tính phần này nằm ở `docs/final/res03/recovery-forecast.md`.

## 2. So sánh theo 7 chiều

| Chiều | Baseline V1.0 | Baseline V2.0 (sau CR-01, CR-04) | Thực tế (ước tính, đến 28/11) | Sai lệch và giải thích |
|---|---|---|---|---|
| **Effort** | 139,6 h (cơ sở 131,15 h, dự phòng 8,45 h). Năng lực 190 h, dùng 73,47% | 183,89 h (cơ sở 171,32 h, dự phòng 12,58 h). Năng lực 150 h, dùng 122,59% | 145,25 h, bằng 96,8% năng lực 150 h | So với V1.0 lệch **+4,0%**; so với V2.0 lệch **−21,0%**. Con số gần V1.0 không có nghĩa là kế hoạch đúng, vì phạm vi thay đổi theo hai hướng ngược nhau rồi bù trừ cho nhau. Phần tăng: CR-02, CR-03, CR-04 (+17,5 h M) và làm lại sau review (A-24, A-45, A-68). Phần giảm: bỏ W15, các cắt giảm của phương án C, và sửa code nhanh hơn nhờ AI (A-28, A-63, A-65). V2.0 cao vì PERT của CR-04 giả định làm thủ công (mục 3, E3) |
| **Thời gian thực hiện** | 09/11 → 07/12: 29 ngày lịch, 20 ngày làm việc (W12-W15) | 09/11 → 29/11: 21 ngày lịch, 15 ngày làm việc (bỏ W15) | 09/11 → 29/11 (mục tiêu), có làm cuối tuần 28-29/11 | Ngắn hơn V1.0 **8 ngày lịch** (−28%) do CR-01. Hai ngày cuối tuần được dùng làm thời gian bù (lựa chọn 2 trong `baseline-v2.0.md`) |
| **Lịch** | Đường găng 10,63 ngày. Lịch đã cân bằng xong 01/12 (ngày 16,69 / 20) | Đường găng 16,18 ngày (A-65 thành đường găng). Lịch đã cân bằng kết thúc ở ngày **24,63 / 15**, tức vượt khoảng 9,6 ngày làm việc | Các mốc cố định giữ đúng: A-87 26/11, A-88 26/11 (nội bộ). Hoạt động trễ: A-22 +7 ngày, A-23 +8, A-24 +11, A-27 +10, A-28 +4, A-70 +4, A-45 +4, A-63 +1, A-68 +1 | Mô hình V2.0 bi quan hơn thực tế vì dùng effort kế hoạch cho cả việc đã xong (`baseline-v2.0.md`, mục "Lưu ý về A-28, A-65"). Việc trễ tập trung ở nhánh thiết kế và review (M-02), không nằm ở nhánh kiểm thử trước A-87 (mục 4) |
| **Chi phí** (quy đổi 50.000 VNĐ/h) | 6.980.000 VNĐ | 9.194.583 VNĐ | 7.262.500 VNĐ | So với V1.0: **+282.500 VNĐ (+4,0%)**. So với V2.0: **−1.932.083 VNĐ (−21,0%)**. Chi phí bằng giờ nhân đơn giá, nên mọi giới hạn của số giờ cũng áp dụng cho chi phí. Không có chi phí ngoài nhân công: không mua phần cứng, không dùng dịch vụ trả phí |
| **Phạm vi** | P01-P24 theo `generated/products.md`. Phần mềm P04-P11 và dữ liệu P22 | Giữ phạm vi sản phẩm V1.0. Thêm CR-04 (9 mục làm, 3 mục hoãn có xác nhận) và hoạt động A-100..A-116. Cắt bớt độ sâu kiểm thử theo phương án C | Đã giao P04-P11, P22, CR-02 và CR-03. **3 mục làm một phần**: P10 (test đủ 6 tổ hợp phí chưa lên `main`), P13 (chưa có người ngoài nhóm chạy thử, dù trình duyệt đã chạy đủ 14 bước ngày 28/11), nghiệm thu của khách hàng. **1 mục hoãn**: P12, thay bằng P13. **7 yêu cầu bị loại** theo Q36-Q42 (`res05/scope-status.md`; D-05 đã sửa ngày 28/11, `9066114`) | Phạm vi sản phẩm **tăng** so với V1.0: thêm CR-02, CR-04 và nhóm D của CR-03, tất cả đã có code. Phạm vi kiểm thử và tài liệu **giảm** theo phương án C: A-95 gộp vào A-87; A-108, A-110, A-112, A-113 viết thành mục của A-92. Không bỏ kiểm thử nào theo Q22. Không có mục nào bị bỏ mà không ghi lại |
| **Chất lượng** | Mỗi sản phẩm Must qua checkpoint CP-01..CP-08. Ngưỡng O1/O2: 100/100 bản ghi, 6/6 số chỗ trống, 3 s và 5 s | Như V1.0, ưu tiên giữ kiểm thử Must và bằng chứng O1/O2 | Test tự động tăng dần: 181/181 (19/11), 310/310 (24/11), 382/382 (26/11), **400/400 (28/11, `21ac6ea`)**. A-87: **13/13 AT đạt**. A-68 tìm ra 6 lỗi (0 S1, 4 S2, 2 S3), đã xử lý hết (D-02 đóng không cần sửa), lỗi cuối là D-05 sửa ngày 28/11 (`9066114`, sau lượt 400/400). Cổng: CP-03, CP-04 đạt; **CP-05, CP-07 đạt ngày 28/11 nhờ quyết định miễn trừ** (`m3-m4-closeout-decisions.md`); CP-02 được duyệt phía dự án ngày 28/11; CP-01 chưa đạt (đã sửa SRS, chưa kiểm lại); CP-06 dùng phương án dự phòng; **CP-08 chưa có** | Sản phẩm đạt các ngưỡng nhóm đặt ra, trừ phí: test tự động trên `main` mới phủ 4/6 tổ hợp. Sai lệch còn nằm ở **cách đạt cổng**: CP-05 và CP-07 đạt nhờ chấp nhận bằng chứng mới và miễn bước xác minh độc lập của RES-02, RES-04; C2 (video, Q23) được miễn. Chưa có xác nhận của khách hàng, nên O5 chưa đạt (`res02/objectives-o3-o5.md`). AT-06: test tự động trên `main` mới phủ 4/6 tổ hợp phí |
| **Rủi ro** | 9 rủi ro, dự phòng 8,45 h | 14 rủi ro, dự phòng 12,58 h. R-G4-02 và R-G5-04 là rủi ro năng lực nên không tính vào dự phòng | **Đã xảy ra**: R-G1-01 (hai lần), R-G4-02, R-G5-04, R-G5-03 (không có khách hàng xác nhận), R-M3-06 (khách hàng không trả lời ngưỡng), R-M3-01 (một phần), R-G5-02 (một phần). **Đã đóng**: R-G2-01, R-G4-03, R-M3-03, R-M3-07, R-M3-08 | Các rủi ro đã xảy ra tốn khoảng **23,25 h ngoài kế hoạch**: CR-02 4,25 h, CR-04 17,5 h, sửa D-01 và D-06 khoảng 1,5 h. RES-03 vượt năng lực W14 thêm 9,25 h, phần lớn do CR-04. Dự phòng 8,45 h của V1.0 không đủ, vì khoản lớn nhất là thay đổi yêu cầu sau baseline (R-M3-01), một rủi ro V1.0 chưa có. Không rủi ro nào làm trễ A-87 hoặc A-88 |

## 3. Các sai lệch ước lượng lớn

| # | Sai lệch | Kế hoạch | Thực tế | Nguyên nhân | Bài học (chuyển cho A-113) |
|---|---|---|---|---|---|
| E1 | **Xây MVP** (trước baseline) | Kế hoạch tự xây dựng v0.2: 178,7 h cho cả dự án | MVP chạy được sau **1 ngày** (08/11, RES-01, có công cụ AI); tương đương 123,3 h làm thủ công (`actuals.md` mục 2) | PERT giả định làm thủ công. Công cụ AI rút phần viết code xuống còn vài giờ | Khi có AI, ước lượng theo **thời gian đọc, review và kiểm tra**, không theo khối lượng code. V1.0 đã chuyển trọng tâm sang kiểm chứng và sửa lỗi (131,15 h) |
| E2 | **CR-01**: hạn nộp dời lên | Nộp 07/12, năng lực 190 h | Nộp 29/11, năng lực 140 h rồi 150 h | Thay đổi do giảng viên đưa ra tuần 16/11. V1.0 không có rủi ro hạn nộp bị dời sớm | Baseline nên có dự phòng lịch, hoặc kế hoạch cắt giảm đã thống nhất từ trước. Q22 có vai trò này nhưng chỉ áp dụng cho kiểm thử |
| E3 | **CR-04** (A-28, A-65 của RES-03) | PERT V2.0: A-28 7,75 h + A-65 15,83 h = 23,58 h | 3,0 h + 5,5 h = **8,5 h (−64%)** | Lặp lại E1: PERT của CR-04 vẫn giả định làm thủ công. Nhiều thay đổi chỉ nằm trong một service. So với V1.0, A-65 (4,33 h) vẫn +27% và cả A-28, A-65 (7,5 h) +13%, vì phạm vi tăng | E1 lặp lại ngay trong V2.0, nên đây là sai lệch có hệ thống, không phải ngẫu nhiên. Đây cũng là một nguyên nhân khiến mô hình V2.0 dự báo vượt 9,6 ngày |
| E4 | **CR-03** (giao diện, RES-04) | Nhóm A + B + C: 2,6 h | 3,0 h (+15%) | Thêm spec, plan và test hiển thị | Trong ngưỡng ±20%. Người làm tự ước lượng thì sát hơn PERT do người khác lập |
| E5 | **Thiết kế CSDL A-24** | 2,25 h | 4,75 h (+111%) | SRS đánh số lại FR; vòng 3 và vòng 5 thêm quy tắc; phải làm 4 bản (v0.3 đến v0.6) | Tài liệu thiết kế phụ thuộc yêu cầu còn đang thay đổi cần dự phòng cho các vòng sửa |
| E6 | **Sửa code và kiểm thử lệch ngược chiều** | A-63 6,33 h; A-44 5,33 h; A-45 2,0 h; A-68 2,5 h | A-63 2,0 h (−68%); A-44 1,5 h (−72%); A-45 3,5 h (+75%); A-68 4,0 h (+60%) | Sửa code bị ước lượng cao: MVP đã có sẵn phần lớn, KB-02 và KB-03 được chấp nhận không cần sửa. Kiểm thử bị ước lượng thấp: phải làm lại sau review và sinh lại bằng chứng | Chuyển bớt giờ từ sửa code sang kiểm thử và review ngay khi lập baseline |
| E7 | **Ghi giờ (A-100)** | 1 h mỗi người mỗi tuần | Không ai ghi trong cả 3 tuần | Không có cơ chế nhắc; việc gấp được ưu tiên trước | Mọi số trong tài liệu này là ước tính tái dựng. Đây là giới hạn lớn nhất của M4 §4.2 (R-M3-09) |

## 4. Mốc so với kế hoạch

| Mốc | V1.0 | Thực tế | Lệch |
|---|---|---|---|
| M-01 Baseline V1.0 | 09/11 | 09/11 (nộp M2). Tag `baseline-v1.0` chưa có trên remote (`submission-package.md` B2) | Đúng hạn |
| M-02 Review thiết kế xong (CP-01..CP-03) | 16/11 | CP-03 đạt 23/11. CP-02: RES-03 ghi 23/11, RES-02 đồng ý 26/11, duyệt phía dự án 28/11. CP-01 chưa đạt | **+7 ngày**; CP-01 vẫn chưa đóng |
| M-03 Sửa và kiểm thử mô-đun xong | 24/11 | Có họp cổng tối 24/11 nhưng không ghi quyết định. A-68 xong 24/11; A-49 retest lên `main` 26/11 (PR #24); giữ A-72, A-76 | Đạt có điều kiện; A-49 trễ khoảng 2 ngày |
| M-04 Nghiệm thu | 27/11 | A-88 chạy nội bộ 26/11 trên `2c5a587`, khách hàng không tham dự. CP-08 chưa có | **Chưa đạt** theo định nghĩa (video và email xác nhận của khách hàng, Q23 và Q11) |
| M-05 Nộp báo cáo | 07/12 (V2.0: 29/11) | Mục tiêu 29/11 | Sớm hơn V1.0 8 ngày; chưa có biên nhận LMS |

## 5. Các quyết định đã đưa ra

| Ngày | Quyết định | Người quyết định | Tác động lên so sánh này | Nguồn |
|---|---|---|---|---|
| 19/11 | **Phương án C** cho CR-01: giữ phạm vi, gộp tài liệu, giảm độ sâu kiểm thử, giữ Q22 làm dự phòng | RES-01 | Năng lực 190 h → 140 h; sau khi cắt còn hở khoảng 11,5 h | `docs/m3/decision-record.md` |
| 20/11 | Workshop A-105 | Cả nhóm (theo RES-01) | Chưa có biên bản xác nhận các lựa chọn cụ thể | `res01/m03-decision-and-workshop.md` |
| 22-24/11 | **Chốt phạm vi CR-04** (P03 §11.1): làm 9 mục, hoãn 3 mục có xác nhận | RES-03 đề xuất; người duyệt và ngày duyệt còn trống (chờ RES-01) | +17,5 h, dồn vào RES-03 | `risk-register-final.md` ISS-M3-04 |
| 24/11 | W14 tăng lên 12 h mỗi người, làm thêm 28-29/11 | Cả nhóm cam kết (theo RES-01) | Năng lực 140 h → 150 h | `res01/weekly-log-final.md` |
| 24/11 | **CR-03 phương án 2** (làm nhóm A + B trước) | RES-01 | +3,0 h cho RES-04 | `res01/m03-decision-and-workshop.md` §4 |
| 24/11 | **Q22 kích hoạt nhưng giữ A-72, A-76** | RES-01 | Không lấy 2,6 h tiết kiệm của phương án dự phòng; giữ đủ bằng chứng cho O3, O4 | như trên, §3 |
| 24/11 | Chỉ RES-03 sửa workbook, dán một lần | Phân công cuối | Giảm R-M3-05 | `m3-m4-final-work-division.md` §2 |
| 26/11 | Chạy A-88 nội bộ, dùng CP-08 dự phòng | RES-01 | M-04 chưa đạt; O5 chưa đạt | `res05/objectives-o1-o2.md` |
| 27/11 | **Duyệt V2.0** làm bản kiểm soát thay đổi; duyệt phương án C cho giai đoạn đóng dự án | RES-01 | Lịch phục hồi còn chờ RES-03 dự báo lại | `res01/baseline-v2-approval.md` |
| 28/11 | **CP-05, CP-07 đạt**: chấp nhận bằng chứng mới cho B1-B9, miễn xác minh độc lập của RES-02 (C1, C4) và kiểm lại của RES-04; C2 vẫn là miễn trừ, Q23 chưa đáp ứng. Duyệt CP-02 phía dự án | RES-01 | Đóng hai cổng chất lượng trước khi nộp; ghi rõ là đạt nhờ miễn trừ, không phải nhờ xác minh độc lập | `docs/m3-m4-closeout-decisions.md` |

## 6. Giới hạn của so sánh

1. **Số giờ là ước tính tái dựng, không phải số đo** (E7). Độ tin cậy từ cao xuống thấp: số tự khai (RES-02, RES-04, RES-05, RES-03 từ 27/11), số tự ước tính (RES-01 W12-W13), số dựng lại từ commit (RES-01 W14, RES-03 W13-W14), số lấy theo năng lực (RES-03 W12).
2. **Có công cụ AI hỗ trợ.** Giờ ghi là thời gian người đọc, review và kiểm tra, không phải khối lượng code AI viết. Khoảng cách giữa các commit không dùng để tính giờ (`actuals.md` mục 1.1).
3. **Hai baseline có phạm vi khác nhau.** Mức lệch +4,0% so với V1.0 gộp cả phần tăng lẫn phần giảm phạm vi. Muốn so sánh cùng phạm vi thì đọc từng hoạt động trong `actuals.md` mục 3.
4. **Số chưa chốt.** Giờ của RES-01 từ 27/11, RES-03 ngày 29/11 và phần việc còn lại chưa có trong bảng. Cần cập nhật mục 1 sau khi nộp.

## 7. Đoạn tóm tắt cho báo cáo (M4 §4.2)

So với Baseline V1.0 (139,6 h, 6.980.000 VNĐ), nhóm đã dùng khoảng 145,25 h (7.262.500 VNĐ) tính đến 28/11. Đây là số ước tính tái dựng, vì không ai ghi giờ hằng ngày. Tổng gần khớp V1.0 là do bù trừ: phạm vi sản phẩm tăng (CR-02; CR-04 +17,5 h; CR-03), còn W15 bị bỏ và độ sâu kiểm thử giảm theo phương án C. So với Baseline V2.0 (183,89 h), thực tế thấp hơn 21,0%. Lý do chính: PERT của CR-04 giả định làm thủ công trong khi AI viết phần lớn code. Đây cũng là lỗi đã gặp khi lập kế hoạch MVP.

Thời gian thực hiện ngắn hơn 8 ngày lịch do CR-01. Mô hình V2.0 dự báo vượt khoảng 9,6 ngày làm việc, nhưng các mốc cố định A-87 và A-88 vẫn giữ được. Trễ chỉ xảy ra ở nhánh thiết kế và review: M-02 trễ 7 ngày.

Sản phẩm đạt các ngưỡng nhóm đặt ra (13/13 AT trong A-87, 400/400 test), trừ test phí trên `main` mới phủ 4/6 tổ hợp. CP-05 và CP-07 đạt ngày 28/11 nhờ quyết định miễn trừ. Chưa có xác nhận của khách hàng, nên M-04 và O5 chưa đạt. Bảy rủi ro đã xảy ra, tốn khoảng 23,25 h ngoài kế hoạch, gần gấp ba dự phòng 8,45 h của V1.0, nhưng không rủi ro nào làm trễ buổi demo.

## 8. Việc tiếp theo

- [ ] Sau ngày 29/11: cộng giờ từ 27/11 của RES-01 và phần việc còn lại, rồi cập nhật mục 1 và mục 2.
- [ ] Workbook (F3-05): chờ RES-01 quyết định cập nhật hay bỏ khỏi hồ sơ nộp. Đề bài không bắt buộc workbook; nhật ký tuần, kế hoạch và thực tế, rủi ro và chất lượng đã có trong báo cáo.
